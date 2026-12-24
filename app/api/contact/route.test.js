import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { POST } from "./route.js";

const VALID = { "Full Name": "Test", "Email Address": "a@example.com", Subject: "Hi", Message: "Hello" };
let sent;

function post(fields, ip) {
  return POST(new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "x-real-ip": ip },
    body: new URLSearchParams(fields),
  }));
}

beforeEach(() => {
  sent = [];
  process.env.CONTACT_SCRIPT_URL = "http://script.test";
  globalThis.fetch = async (url, options) => {
    sent.push(options.body);
    return new Response('{"result":"success"}');
  };
  console.error = () => {};
});

test("forwards a valid message", async () => {
  assert.equal((await post(VALID, "valid")).status, 200);
  assert.equal(sent[0].get("Email Address"), "a@example.com");
});

test("rejects missing fields and bad emails", async () => {
  for (const email of ["", "notanemail", "a@b", "a b@example.com"]) {
    assert.equal((await post({ ...VALID, "Email Address": email }, "bad")).status, 400);
  }
  assert.equal(sent.length, 0);
});

test("drops spam trap messages", async () => {
  assert.equal((await post({ ...VALID, website: "x" }, "trap")).status, 200);
  assert.equal(sent.length, 0);
});

test("escapes spreadsheet formulas", async () => {
  await post({ ...VALID, "Full Name": "=1+1" }, "formula");
  assert.equal(sent[0].get("Full Name"), "'=1+1");
});

test("limits each IP, then allows it again after the window", async (t) => {
  for (let i = 0; i < 5; i++) assert.equal((await post(VALID, "busy")).status, 200);
  assert.equal((await post(VALID, "busy")).status, 429);
  assert.equal((await post(VALID, "other")).status, 200);
  assert.equal(sent.length, 6);

  t.mock.timers.enable({ apis: ["Date"], now: Date.now() + 11 * 60 * 1000 });
  assert.equal((await post(VALID, "busy")).status, 200);
});

test("fails when the script URL is missing or the script reports an error", async () => {
  delete process.env.CONTACT_SCRIPT_URL;
  assert.equal((await post(VALID, "unset")).status, 502);
  assert.equal(sent.length, 0);

  process.env.CONTACT_SCRIPT_URL = "http://script.test";
  globalThis.fetch = async () => new Response('{"result":"error"}');
  assert.equal((await post(VALID, "unset")).status, 502);
});
