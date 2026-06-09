import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/layout/PageHeader';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { apiGet } from '@/lib/api';
import type { Service } from '@/lib/types';

export const metadata = { title: 'Services — Citrine Growth' };

export default async function ServicesPage() {
  const services = await apiGet<Service[]>('/services', []);
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          crumb="Services"
          title="End-to-end services for ambitious brands"
          subtitle="One senior team covering design, development, ecommerce and marketing — everything you need to grow, under one roof."
        />
        <Services services={services} />
        <Process />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
