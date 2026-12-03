"use client";

import { useState } from "react";
import Contact from "@/components/contact";
import Partners from "@/components/partners";

// Shares the chosen enquiry subject between the partner list and the form.
// Sections passed as children stay server components.
export default function Enquiry({ children }: { children: React.ReactNode }) {
  const [subject, setSubject] = useState("");

  return (
    <>
      <Partners onSelect={setSubject} />
      {children}
      <Contact subject={subject} onSubjectChange={setSubject} />
    </>
  );
}
