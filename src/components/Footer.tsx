import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Globe } from 'lucide-react';
import { COMPANY_INFO, SERVICES_DETAILED } from '@/src/data/wcrData';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/our-reach', label: 'Our Reach' },
  { to: '/projects', label: 'Our Projects' },
  { to: '/team', label: 'Our Team' },
  { to: '/contact', label: 'Contact Us' },
];

export function Footer() {
  return (
    <footer className="bg-[#102B49] text-slate-200 border-t border-[#9CCB45]/40">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="World-Class Research home" className="inline-block">
              <img
                src="/images/brand/wcr-logo-white.png"
                alt="World-Class Research"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm font-medium text-[#9CCB45]">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              A full-service research and consulting firm founded in 2017 in
              Nairobi, Kenya, specializing in social, market, and developmental
              research across Africa.
            </p>
            <p className="text-xs text-slate-400">
              Company Reg. No. {COMPANY_INFO.registrationNumber}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-[#9CCB45] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Research Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_DETAILED.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-slate-300 hover:text-[#9CCB45] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Nairobi Office
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9CCB45] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#9CCB45] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col space-y-1 tabular-nums">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="hover:text-white transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#9CCB45] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-[#9CCB45] shrink-0" aria-hidden="true" />
                <a
                  href={`https://${COMPANY_INFO.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            Registered in Kenya · NACOSTI Authorized · ODPC Registered · MSRA Member
          </p>
        </div>
      </div>
    </footer>
  );
}
