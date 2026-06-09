import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Brands } from '@/components/sections/Brands';
import { Services } from '@/components/sections/Services';
import { About } from '@/components/sections/About';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Portfolio } from '@/components/sections/Portfolio';
import { Process } from '@/components/sections/Process';
import { Counter } from '@/components/sections/Counter';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { ContactSection } from '@/components/sections/ContactSection';
import { apiGet } from '@/lib/api';
import type { Service, Project, Stat, Testimonial, Faq as FaqType, BlogPost } from '@/lib/types';

export default async function HomePage() {
  const [services, projects, stats, testimonials, faqs, posts] = await Promise.all([
    apiGet<Service[]>('/services', []),
    apiGet<Project[]>('/projects', []),
    apiGet<Stat[]>('/stats', []),
    apiGet<Testimonial[]>('/testimonials', []),
    apiGet<FaqType[]>('/faqs', []),
    apiGet<BlogPost[]>('/blog', []),
  ]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Brands />
        <Services services={services} limit={6} />
        <About />
        <WhyChooseUs />
        <Portfolio projects={projects} />
        <Process />
        <Counter stats={stats} />
        <Testimonials testimonials={testimonials} />
        <Faq faqs={faqs} />
        <BlogPreview posts={posts} />
        <CtaBanner />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
