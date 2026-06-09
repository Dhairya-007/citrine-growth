import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/layout/PageHeader';
import { About } from '@/components/sections/About';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Process } from '@/components/sections/Process';
import { Counter } from '@/components/sections/Counter';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { apiGet } from '@/lib/api';
import type { Stat } from '@/lib/types';

export const metadata = { title: 'About Us — Citrine Growth' };

export default async function AboutPage() {
  const stats = await apiGet<Stat[]>('/stats', []);
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          crumb="About Us"
          title="A growth partner, not just an agency"
          subtitle="We blend strategy, design, engineering and marketing under one roof so ambitious brands get one accountable partner obsessed with results."
        />
        <About />
        <Counter stats={stats} />
        <WhyChooseUs />
        <Process />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
