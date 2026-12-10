// Utils

// Next
import type { Metadata } from "next";
import { Suspense } from "react";

// Components
import PageHeader from "@/app/components/general/PageHeader";
import ContactForm from "@/app/components/contact/ContactForm";
import Header from "@/app/components/general/Header";
import ContactFallback from "@/app/components/contact/ContactFallback";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Questions about bookings, events or anything else? Send us a message.",
};

const Contact = () => {
  return (
    <>
      <Header />
      <Suspense fallback={<ContactFallback />}>
        <PageHeader title="Contact" />
      </Suspense>
      <ContactForm />
    </>
  );
};

export default Contact;
