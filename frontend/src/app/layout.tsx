import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
});

// Applied before hydration to avoid a flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('citrine-theme');if(t==='dark'||(t==null&&false)){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export const metadata: Metadata = {
  title: 'Citrine Growth — We Turn Your Business Into a Growth Engine',
  description:
    'A premium digital agency helping ambitious brands design, build and scale unforgettable digital experiences.',
  keywords: [
    'digital agency',
    'Shopify development',
    'Magento',
    'WordPress',
    'SEO',
    'web design',
    'digital marketing',
  ],
  openGraph: {
    title: 'Citrine Growth',
    description: 'We turn your business into a growth engine.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
