// Utils

// Next
import type { Metadata } from "next";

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
      <PageHeader title="Contact" />
      <ContactFallback />
      {/* <ContactForm /> */}
    </>
  );
};

export default Contact;
