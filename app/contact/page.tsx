import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactForm } from "@/components/contact/contact-form";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navigation />
      <ContactHero />
      <ContactForm />
      <Footer />
    </main>
  );
}