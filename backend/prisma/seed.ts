import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

async function main() {
  console.log('🌱  Seeding Citrine Growth database...');

  // ---- Admin user ----
  const email = process.env.ADMIN_EMAIL || 'admin@citrinegrowth.com';
  const password = process.env.ADMIN_PASSWORD || 'Admin@123';
  const passwordHash = await bcrypt.hash(password, 10);
  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: {
      email,
      passwordHash,
      name: process.env.ADMIN_NAME || 'Citrine Admin',
    },
  });
  console.log(`   ✓ Admin: ${email} / ${password}`);

  // ---- Services ----
  const services = [
    ['Shopify Development', 'Custom Shopify stores, themes and apps that convert browsers into buyers.', 'ShoppingBag'],
    ['Magento Development', 'Scalable Magento 2 builds for high-volume ecommerce brands.', 'Store'],
    ['WordPress Development', 'Fast, secure, SEO-ready WordPress sites and custom plugins.', 'Globe'],
    ['UI/UX Design', 'Research-driven interfaces that are beautiful and effortless to use.', 'PenTool'],
    ['Website Design & Development', 'End-to-end web design and development tailored to your brand.', 'Layout'],
    ['Digital Marketing', 'Full-funnel campaigns that drive qualified traffic and revenue.', 'Megaphone'],
    ['Graphics Services', 'Brand identity, social creatives and print-ready design assets.', 'Palette'],
    ['MERN Stack Development', 'Modern full-stack web apps with MongoDB, Express, React & Node.', 'Code'],
    ['Social Media Marketing', 'Strategy, content and ads that grow engaged communities.', 'Share2'],
    ['Content Writing', 'SEO copy, blogs and brand storytelling that ranks and resonates.', 'FileText'],
    ['Ecommerce Management', 'We run your store end-to-end so you can focus on growth.', 'Boxes'],
    ['Performance Marketing', 'ROI-obsessed paid media across Google, Meta and beyond.', 'TrendingUp'],
  ];
  await prisma.service.deleteMany();
  for (let i = 0; i < services.length; i++) {
    const [title, description, icon] = services[i];
    await prisma.service.create({
      data: { title, slug: slugify(title), description, icon, order: i },
    });
  }
  console.log(`   ✓ ${services.length} services`);

  // ---- Categories (blog) ----
  const categoryNames = [
    'Shopify',
    'Magento',
    'WordPress',
    'SEO',
    'Digital Marketing',
    'UI/UX Design',
    'MERN Stack',
    'Ecommerce',
  ];
  await prisma.category.deleteMany();
  const categories: Record<string, string> = {};
  for (const name of categoryNames) {
    const cat = await prisma.category.create({
      data: { name, slug: slugify(name) },
    });
    categories[name] = cat.id;
  }
  console.log(`   ✓ ${categoryNames.length} categories`);

  // ---- Blog posts ----
  await prisma.blogPost.deleteMany();
  const posts: Array<{ title: string; cat: string; excerpt: string; read: number }> = [
    { title: '10 Shopify Apps That Actually Boost Conversions in 2026', cat: 'Shopify', excerpt: 'We tested dozens of Shopify apps so you don’t have to. Here are the ones that moved the needle on revenue.', read: 6 },
    { title: 'Headless Shopify: When Is It Worth the Investment?', cat: 'Shopify', excerpt: 'Headless commerce is powerful — but not for everyone. A practical framework for deciding.', read: 7 },
    { title: 'Migrating from Magento 1 to Magento 2 Without Losing Sales', cat: 'Magento', excerpt: 'A step-by-step migration playbook that protects your SEO and revenue during the switch.', read: 9 },
    { title: 'Speeding Up Magento: Our Core Web Vitals Checklist', cat: 'Magento', excerpt: 'The exact optimisations we ship to get Magento stores into the green on Core Web Vitals.', read: 8 },
    { title: 'Building Lightning-Fast WordPress Sites in 2026', cat: 'WordPress', excerpt: 'Caching, image strategy and hosting choices that take WordPress from sluggish to instant.', read: 5 },
    { title: 'Custom WordPress Plugins vs Off-the-Shelf: How to Decide', cat: 'WordPress', excerpt: 'When a custom plugin pays for itself — and when you should just buy one.', read: 6 },
    { title: 'The 2026 SEO Playbook for Growing Brands', cat: 'SEO', excerpt: 'Search has changed. Here is how we win organic traffic in an AI-first results page.', read: 10 },
    { title: 'Technical SEO Audit: 20 Issues We Find on Almost Every Site', cat: 'SEO', excerpt: 'The recurring technical problems quietly capping your rankings — and how to fix them.', read: 8 },
    { title: 'How We 3x’d a Client’s ROAS With Better Creative', cat: 'Digital Marketing', excerpt: 'Targeting matters, but creative is king. A breakdown of the ad framework that worked.', read: 6 },
    { title: 'Email Marketing Flows Every Ecommerce Brand Needs', cat: 'Digital Marketing', excerpt: 'The five automated flows that quietly drive 30%+ of ecommerce revenue.', read: 7 },
    { title: 'Designing for Conversion: UX Patterns That Sell', cat: 'UI/UX Design', excerpt: 'Beautiful design is table stakes. These UX patterns actually move the conversion needle.', read: 6 },
    { title: 'From Figma to Production: Our Design Handoff Process', cat: 'UI/UX Design', excerpt: 'How we keep pixel-perfect fidelity from design files to shipped code.', read: 5 },
    { title: 'Why We Build Full-Stack Apps With the MERN Stack', cat: 'MERN Stack', excerpt: 'The trade-offs behind our go-to stack for custom web applications.', read: 7 },
    { title: 'Scaling a Node.js API to Millions of Requests', cat: 'MERN Stack', excerpt: 'Architecture decisions that let our Node backends scale without falling over.', read: 9 },
    { title: 'Ecommerce Conversion Rate Optimisation: A Field Guide', cat: 'Ecommerce', excerpt: 'Real CRO experiments, real numbers, and what we learned running them.', read: 8 },
  ];

  const sampleBody = (title: string) =>
    `## ${title}\n\nAt Citrine Growth we believe great results come from a blend of strategy, craft and relentless optimisation. This article walks through the practical lessons we've learned working with ambitious brands.\n\n### The challenge\n\nMost teams know *what* they want to achieve but struggle with the *how*. We break every engagement into a clear, measurable plan so progress is always visible.\n\n### Our approach\n\n1. **Discovery** — understand the goals, audience and constraints.\n2. **Planning** — map the roadmap and define success metrics.\n3. **Design** — craft experiences that are both beautiful and usable.\n4. **Development** — build on a scalable, future-proof foundation.\n5. **Launch & optimise** — ship, measure and iterate.\n\n### Key takeaways\n\n- Start with the customer, not the technology.\n- Measure everything that matters and ignore vanity metrics.\n- Small, compounding improvements beat big risky bets.\n\n> Want results like these for your brand? [Start your project today](/contact) and let's build your growth engine together.`;

  for (let i = 0; i < posts.length; i++) {
    const p = posts[i];
    await prisma.blogPost.create({
      data: {
        title: p.title,
        slug: slugify(p.title),
        excerpt: p.excerpt,
        content: sampleBody(p.title),
        coverImage: `https://picsum.photos/seed/citrine-blog-${i + 1}/1200/630`,
        readTime: p.read,
        published: true,
        authorId: admin.id,
        categoryId: categories[p.cat],
        createdAt: new Date(Date.now() - i * 86400000 * 3),
      },
    });
  }
  console.log(`   ✓ ${posts.length} blog posts`);

  // ---- Testimonials ----
  await prisma.testimonial.deleteMany();
  const testimonials = [
    ['Sarah Mitchell', 'CEO', 'Bloom & Co', 'Citrine rebuilt our Shopify store and our conversion rate jumped 184% in three months. Best agency decision we have made.', 5],
    ['James Carter', 'Founder', 'NorthPeak', 'They treat our growth like their own. Transparent, fast and genuinely senior people on every call.', 5],
    ['Priya Nair', 'Marketing Director', 'Lumen Health', 'Our organic traffic went from a trickle to 3.2M monthly visits. The SEO team is world-class.', 5],
    ['David Okafor', 'COO', 'Vantage Retail', 'From design to development to marketing, Citrine handles it all. One partner, zero headaches.', 5],
    ['Elena Rossi', 'Product Lead', 'Atlas SaaS', 'The UI/UX work was exceptional. Our users finally love using the product.', 5],
  ];
  for (let i = 0; i < testimonials.length; i++) {
    const [name, role, company, content, rating] = testimonials[i];
    await prisma.testimonial.create({
      data: {
        name: name as string,
        role: role as string,
        company: company as string,
        content: content as string,
        rating: rating as number,
        avatar: `https://i.pravatar.cc/150?img=${i + 11}`,
        order: i,
      },
    });
  }
  console.log(`   ✓ ${testimonials.length} testimonials`);

  // ---- Projects ----
  await prisma.project.deleteMany();
  const projects = [
    ['Bloom & Co Storefront', 'Shopify', 'A premium DTC beauty store with a 184% lift in conversion rate.'],
    ['NorthPeak Outdoors', 'Magento', 'High-volume Magento 2 build handling 50k+ SKUs effortlessly.'],
    ['Lumen Health', 'WordPress', 'Content-driven WordPress site powering 3.2M monthly visitors.'],
    ['Atlas SaaS Dashboard', 'UI/UX Design', 'A complete product redesign that users actually love.'],
    ['Vantage Retail App', 'MERN Stack', 'Custom inventory and ordering web app built on the MERN stack.'],
    ['Aurora Skincare', 'Digital Marketing', 'Full-funnel campaign that tripled return on ad spend.'],
  ];
  for (let i = 0; i < projects.length; i++) {
    const [title, category, description] = projects[i];
    await prisma.project.create({
      data: {
        title,
        category,
        description,
        image: `https://picsum.photos/seed/citrine-project-${i + 1}/800/600`,
        order: i,
      },
    });
  }
  console.log(`   ✓ ${projects.length} projects`);

  // ---- FAQs ----
  await prisma.faq.deleteMany();
  const faqs = [
    ['How long does a typical project take?', 'Most websites take 4–8 weeks from kickoff to launch, depending on scope. We share a detailed timeline after the discovery call.'],
    ['Do you work with brands outside the US?', 'Absolutely. We work with ambitious brands worldwide and run async-friendly processes across time zones.'],
    ['What does a project cost?', 'Every engagement is scoped to your goals. After a free discovery call we send a fixed-price proposal — no surprises.'],
    ['Do you offer ongoing support after launch?', 'Yes. We offer retainers for ongoing optimisation, maintenance and marketing so your growth never stalls.'],
    ['Which platforms do you specialise in?', 'Shopify, Magento, WordPress and custom MERN-stack apps, plus full-service design and marketing.'],
    ['Who will I be working with?', 'Senior in-house experts — no juniors, no outsourcing. You talk directly to the people doing the work.'],
  ];
  for (let i = 0; i < faqs.length; i++) {
    const [question, answer] = faqs[i];
    await prisma.faq.create({ data: { question, answer, order: i } });
  }
  console.log(`   ✓ ${faqs.length} FAQs`);

  // ---- Stats ----
  await prisma.stat.deleteMany();
  const stats = [
    ['Projects Completed', 500, '+'],
    ['Happy Clients', 250, '+'],
    ['Satisfaction Rate', 98, '%'],
    ['Years of Experience', 10, '+'],
  ];
  for (let i = 0; i < stats.length; i++) {
    const [label, value, suffix] = stats[i];
    await prisma.stat.create({
      data: { label: label as string, value: value as number, suffix: suffix as string, order: i },
    });
  }
  console.log(`   ✓ ${stats.length} stats`);

  console.log('✅  Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
