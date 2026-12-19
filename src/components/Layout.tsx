import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';
import { BackToTop } from './BackToTop';

interface LayoutProps {
  children: ReactNode;
}

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'World-Class Research (WCR) | Insights That Drive Results',
    description:
      'Turning data into decisions that drive Africa forward. Full-service research, MERL, and consulting firm founded in 2017 in Nairobi, Kenya.',
  },
  '/about': {
    title: 'About Us | World-Class Research (WCR)',
    description:
      'Corporate profile, mission, vision, core values, institutional compliance, and strategic differentiators of World-Class Research Limited.',
  },
  '/services': {
    title: 'Our Services | World-Class Research (WCR)',
    description:
      'Large-scale surveys, MERL, experimental studies, data analytics, digital data collection, and research capacity building across Africa.',
  },
  '/our-reach': {
    title: 'Our Reach | World-Class Research (WCR)',
    description:
      'Nationwide field presence across all 47 counties in Kenya and research operations across 15+ African countries.',
  },
  '/projects': {
    title: 'Our Projects | World-Class Research (WCR)',
    description:
      'Selected research case studies delivered for IOM, UNODC, IFC, Safaricom Foundation, and MTN across Africa.',
  },
  '/team': {
    title: 'Our Team | World-Class Research (WCR)',
    description:
      'Meet the core research, quality control, M&E, field operations, and data science professionals leading World-Class Research.',
  },
  '/contact': {
    title: 'Contact Us | World-Class Research (WCR)',
    description:
      'Get in touch with World-Class Research Limited at Castan Centre, Wambiri Road, off Ngong Road, Nairobi, Kenya.',
  },
};

export function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? ROUTE_META['/'];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172638]">
      <ScrollProgress />
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
