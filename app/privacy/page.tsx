import type { Metadata } from "next";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Privacy policy | Mel Medicated Confectionery PLC",
  description: "How Mel Medicated Confectionery PLC handles the details you send through this website.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    title: "Who is responsible",
    text: "Mel Medicated Confectionery PLC decides how the details you send through this website are used.",
  },
  {
    title: "What we collect",
    text: "When you use the contact form, we collect your full name, email address, subject and message. We also use your IP address for a short time to limit repeated messages. Please do not send health information.",
  },
  {
    title: "Why we use it",
    text: "We use your details only to read and respond to your enquiry. We do not sell them or use them for advertising.",
  },
  {
    title: "Where it is stored",
    text: "Messages are emailed to us through Resend and stored in our Gmail inbox. They may also be saved to a Google Sheet. Vercel hosts this website and processes your request when you visit or send a message. These companies may process data outside your country.",
  },
  {
    title: "How long we keep it",
    text: "We keep your message for as long as we need it to handle your enquiry and any discussion that follows. Then we delete it.",
  },
  {
    title: "Your choices",
    text: "You can ask to see, correct or delete your details. Send a message through the contact form with the subject “Privacy request”, using the same email address as before.",
  },
];

export default function Privacy() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main className="section">
        <div className="wrap">
          <h1 className="h2">Privacy policy</h1>
          <p className="mt-4 text-body">Last updated: 24 December 2026</p>
          {SECTIONS.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-xl font-bold">{section.title}</h2>
              <p className="lead mt-3">{section.text}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
