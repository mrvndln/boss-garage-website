import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

import ContactForm from "@/components/ui/ContactForm";
import ContactInfoCard from "@/components/ui/ContactInfoCard";

export default function ContactSection() {
  return (
    <section id="contact" className="py-32">
      <Container>
        <SectionTitle
          badge="CONTACT US"
          title="Let's Upgrade Your Vehicle"
          description="Have questions or planning an upgrade? Send us an inquiry and our team will get back to you as soon as possible."
          align="center"
        />

        <div className="mt-20 grid gap-10 lg:grid-cols-[420px_1fr]">
          <ContactInfoCard />

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
