import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/our-reach', label: 'Our Reach' },
  { to: '/projects', label: 'Projects' },
  { to: '/team', label: 'Our Team' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full wcr-glass border-b transition-all duration-300 ${
        scrolled
          ? 'border-[#DCE6EE]/90 py-2.5 shadow-[0_8px_30px_-14px_rgba(16,43,73,0.16)]'
          : 'border-transparent py-3.5'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link
          to="/"
          aria-label="World-Class Research home"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#247EAD] rounded-lg transition-transform duration-200 hover:scale-[1.02]"
        >
          <img
            src="/images/brand/wcr-logo-color.png"
            alt="World-Class Research — Insights That Drive Results"
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? 'h-8 sm:h-9' : 'h-10 sm:h-11'
            }`}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-[#F2F7FA]/80 border border-[#DCE6EE]/80 px-1.5 py-1"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `relative px-3.5 py-1.5 rounded-full text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247EAD] ${
                  isActive
                    ? 'bg-white text-[#102B49] font-semibold shadow-[0_2px_10px_-4px_rgba(16,43,73,0.2)]'
                    : 'text-[#445669] hover:text-[#102B49]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex wcr-btn-primary px-4 py-2 text-[13px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B49]"
          >
            Request a Consultation
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#102B49] bg-[#F2F7FA] border border-[#DCE6EE] rounded-full hover:bg-white transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-[#DCE6EE] shadow-[0_24px_48px_-16px_rgba(16,43,73,0.2)]"
          >
            <nav
              aria-label="Mobile navigation"
              className="max-w-[1320px] mx-auto px-5 py-4 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-[15px] font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#F2F7FA] text-[#102B49] font-semibold'
                        : 'text-[#445669] hover:bg-[#F7FAFC] hover:text-[#102B49]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="text-xs font-semibold text-[#567919]">
                          Active
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-[#EEF3F7]">
                <Link
                  to="/contact"
                  className="w-full wcr-btn-primary px-5 py-3 text-sm"
                >
                  Request a Consultation
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
