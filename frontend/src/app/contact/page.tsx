import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactSection } from '@/components/sections/ContactSection';

export const metadata = { title: 'Contact Us — Citrine Growth' };

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          crumb="Contact Us"
          title="Let's start something great"
          subtitle="Book a free discovery call or drop us a message — we reply within one business day."
        />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
