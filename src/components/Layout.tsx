import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { COMPANY_INFO, SOLUTION_INDUSTRY_META } from '../data/brainbenchData';
import { useSiteData } from '../context/SiteDataContext';

type DropdownKey =
  | 'solutions'
  | 'products'
  | 'services'
  | 'industries'
  | 'company'
  | 'resources'
  | null;

function slugifySection(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { products, services } = useSiteData();
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isActivePrefix = (prefix: string) =>
    pathname === prefix || pathname.startsWith(`${prefix}/`);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#091A3B]">
      {/* Clean White Enterprise Navigation Bar Matching Reference */}
      <header
        ref={navRef}
        className="sticky top-0 z-40 bg-white/98 backdrop-blur-md border-b border-[#E5EAF2]"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-[74px] flex items-center justify-between gap-4 xl:gap-8">
          {/* Left: Existing Brainbench Logo */}
          <Link to="/" aria-label="Brainbench Technology Home" className="shrink-0">
            <BrandMark />
          </Link>

          {/* Center: Clean Horizontal Desktop Navigation Matching Reference */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13.5px] font-medium text-[#1E2E4A]"
          >
            <Link
              to="/"
              className={`relative inline-flex items-center h-[74px] transition-colors whitespace-nowrap shrink-0 ${
                pathname === '/'
                  ? 'text-[#D61F2C] font-semibold'
                  : 'hover:text-[#0B4FD8]'
              }`}
            >
              Home
              {pathname === '/' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D61F2C]" />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
              aria-expanded={openMenu === 'solutions'}
              className={`relative inline-flex items-center gap-1 h-[74px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActivePrefix('/solutions') || openMenu === 'solutions'
                  ? 'text-[#D61F2C] font-semibold'
                  : 'hover:text-[#0B4FD8]'
              }`}
            >
              Solutions
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'solutions' ? 'rotate-180 text-[#D61F2C]' : 'text-slate-400'
                }`}
              />
              {isActivePrefix('/solutions') && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D61F2C]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'products' ? null : 'products')}
              aria-expanded={openMenu === 'products'}
              className={`relative inline-flex items-center gap-1 h-[74px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActivePrefix('/products') || openMenu === 'products'
                  ? 'text-[#D61F2C] font-semibold'
                  : 'hover:text-[#0B4FD8]'
              }`}
            >
              Products
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'products' ? 'rotate-180 text-[#D61F2C]' : 'text-slate-400'
                }`}
              />
              {isActivePrefix('/products') && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D61F2C]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              aria-expanded={openMenu === 'services'}
              className={`relative inline-flex items-center gap-1 h-[74px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActivePrefix('/services') || openMenu === 'services'
                  ? 'text-[#D61F2C] font-semibold'
                  : 'hover:text-[#0B4FD8]'
              }`}
            >
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'services' ? 'rotate-180 text-[#D61F2C]' : 'text-slate-400'
                }`}
              />
              {isActivePrefix('/services') && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D61F2C]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'industries' ? null : 'industries')}
              aria-expanded={openMenu === 'industries'}
              className={`relative inline-flex items-center gap-1 h-[74px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                openMenu === 'industries'
                  ? 'text-[#D61F2C] font-semibold'
                  : 'hover:text-[#0B4FD8]'
              }`}
            >
              Industries
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'industries' ? 'rotate-180 text-[#D61F2C]' : 'text-slate-400'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'company' ? null : 'company')}
              aria-expanded={openMenu === 'company'}
              className={`relative inline-flex items-center gap-1 h-[74px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActivePrefix('/about') ||
                isActivePrefix('/team') ||
                isActivePrefix('/academy') ||
                isActivePrefix('/hub') ||
                isActivePrefix('/projects') ||
                openMenu === 'company'
                  ? 'text-[#D61F2C] font-semibold'
                  : 'hover:text-[#0B4FD8]'
              }`}
            >
              Company
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'company' ? 'rotate-180 text-[#D61F2C]' : 'text-slate-400'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              aria-expanded={openMenu === 'resources'}
              className={`relative inline-flex items-center gap-1 h-[74px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActivePrefix('/insights') ||
                isActivePrefix('/help') ||
                isActivePrefix('/faq') ||
                openMenu === 'resources'
                  ? 'text-[#D61F2C] font-semibold'
                  : 'hover:text-[#0B4FD8]'
              }`}
            >
              Resources
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'resources' ? 'rotate-180 text-[#D61F2C]' : 'text-slate-400'
                }`}
              />
            </button>

            <Link
              to="/contact"
              className={`relative inline-flex items-center h-[74px] transition-colors whitespace-nowrap shrink-0 ${
                isActivePrefix('/contact')
                  ? 'text-[#D61F2C] font-semibold'
                  : 'hover:text-[#0B4FD8]'
              }`}
            >
              Contact
              {isActivePrefix('/contact') && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D61F2C]" />
              )}
            </Link>
          </nav>

          {/* Right: Prominent Deep Navy Request a Demo Button + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white bg-[#0B224B] hover:bg-[#071836] rounded-[6px] transition-colors whitespace-nowrap shrink-0 shadow-[0_2px_8px_rgba(11,34,75,0.16)]"
            >
              Request a Demo
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#E5EAF2] text-[#091A3B] hover:bg-[#F7F9FC] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Organised Desktop Dropdown Menus */}
        {openMenu && (
          <div className="hidden lg:block absolute left-0 right-0 top-[74px] bg-white border-b border-[#E5EAF2] shadow-[0_14px_34px_rgba(9,26,59,0.08)]">
            <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
              {openMenu === 'solutions' && (
                <div className="grid grid-cols-12 divide-x divide-[#E5EAF2]">
                  <div className="col-span-4 py-8 pr-8 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#D61F2C] tracking-wide mb-2.5">
                        ENTERPRISE SOLUTIONS
                      </p>
                      <h3 className="text-xl font-bold text-[#091A3B] leading-snug">
                        Sector-ready digital platforms across five core industries.
                      </h3>
                      <p className="text-sm text-[#4B5B73] mt-2.5 leading-relaxed">
                        Explore industry solution architectures and verified institutional client deployments.
                      </p>
                    </div>
                    <div className="mt-6 space-y-2 pt-4 border-t border-[#E5EAF2]">
                      <Link
                        to="/solutions"
                        className="flex items-center justify-between text-sm font-semibold text-[#0B4FD8] hover:text-[#0738A1]"
                      >
                        <span>Solutions Overview</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to="/solutions#client-showcase"
                        className="flex items-center justify-between text-sm font-semibold text-[#091A3B] hover:text-[#D61F2C]"
                      >
                        <span>Client Showcase</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                  <div className="col-span-8 grid grid-cols-2 divide-y divide-[#E5EAF2]">
                    {SOLUTION_INDUSTRY_META.map((sec, idx) => (
                      <Link
                        key={sec.category}
                        to={`/solutions#${slugifySection(sec.category)}`}
                        className={`group p-5 hover:bg-[#F7F9FC] transition-colors ${
                          idx % 2 === 1 ? 'border-l border-[#E5EAF2]' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-[#0B4FD8]">
                            SECTOR {sec.index}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B4FD8]" />
                        </div>
                        <p className="text-sm font-bold text-[#091A3B] group-hover:text-[#0B4FD8] mt-1">
                          {sec.category}
                        </p>
                        <p className="text-xs text-[#4B5B73] mt-1 line-clamp-2">{sec.headline}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {openMenu === 'products' && (
                <div className="grid grid-cols-12 divide-x divide-[#E5EAF2]">
                  <div className="col-span-4 py-8 pr-8 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#D61F2C] tracking-wide mb-2.5">
                        COMPLETE PRODUCT CATALOGUE
                      </p>
                      <h3 className="text-xl font-bold text-[#091A3B] leading-snug">
                        {products.length} proprietary software systems built for daily institutional reliability.
                      </h3>
                      <p className="text-sm text-[#4B5B73] mt-2.5 leading-relaxed">
                        Deploy locally on campus/facility LAN servers or in the cloud, with hands-on onboarding.
                      </p>
                    </div>
                    <Link
                      to="/products"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B4FD8] hover:text-[#0738A1]"
                    >
                      Open full Product Catalogue ({products.length}) <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="col-span-8 grid grid-cols-2 divide-y divide-[#E5EAF2]">
                    {products.slice(0, 10).map((product, idx) => (
                      <Link
                        key={product.slug}
                        to={`/products/${product.slug}`}
                        className={`group px-5 py-3.5 hover:bg-[#F7F9FC] transition-colors ${
                          idx % 2 === 1 ? 'border-l border-[#E5EAF2]' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-slate-400 truncate">
                            {String(idx + 1).padStart(2, '0')} · {product.industryCategory}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B4FD8] shrink-0" />
                        </div>
                        <p className="text-sm font-bold text-[#091A3B] group-hover:text-[#0B4FD8] mt-0.5">
                          {product.name}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {openMenu === 'services' && (
                <div className="grid grid-cols-12 divide-x divide-[#E5EAF2]">
                  <div className="col-span-4 py-8 pr-8 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#D61F2C] tracking-wide mb-2.5">
                        SIX INTEGRATED PRACTICES
                      </p>
                      <h3 className="text-xl font-bold text-[#091A3B] leading-snug">
                        Software, web platforms, networks, solar power, and training under one roof.
                      </h3>
                    </div>
                    <Link
                      to="/services"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B4FD8] hover:text-[#0738A1]"
                    >
                      Explore all service specifications <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="col-span-8 grid grid-cols-2 divide-y divide-[#E5EAF2]">
                    {services.map((service, idx) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className={`group p-5 hover:bg-[#F7F9FC] transition-colors ${
                          idx % 2 === 1 ? 'border-l border-[#E5EAF2]' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-[#0B4FD8]">{service.index}.</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B4FD8]" />
                        </div>
                        <p className="text-sm font-bold text-[#091A3B] group-hover:text-[#0B4FD8] mt-1">
                          {service.title}
                        </p>
                        <p className="text-xs text-[#4B5B73] mt-1 line-clamp-2 leading-relaxed">
                          {service.summary}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {openMenu === 'industries' && (
                <div className="py-8 grid grid-cols-5 divide-x divide-[#E5EAF2]">
                  {SOLUTION_INDUSTRY_META.map((sec) => (
                    <Link
                      key={sec.category}
                      to={`/solutions#${slugifySection(sec.category)}`}
                      className="group px-5 first:pl-0 last:pr-0 hover:text-[#0B4FD8]"
                    >
                      <p className="font-mono text-[10px] text-[#D61F2C]">SECTOR {sec.index}</p>
                      <p className="text-sm font-bold text-[#091A3B] group-hover:text-[#0B4FD8] mt-1.5">
                        {sec.category}
                      </p>
                      <p className="text-xs text-[#4B5B73] mt-2 leading-relaxed line-clamp-3">
                        {sec.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              )}

              {openMenu === 'company' && (
                <div className="grid grid-cols-12 divide-x divide-[#E5EAF2]">
                  <div className="col-span-4 py-8 pr-8">
                    <p className="font-mono text-[11px] text-[#D61F2C] font-semibold mb-2">
                      HEADQUARTERS
                    </p>
                    <h3 className="text-lg font-bold text-[#091A3B] leading-snug">
                      {COMPANY_INFO.legalName}
                    </h3>
                    <p className="text-sm text-[#4B5B73] mt-2 leading-relaxed">
                      {COMPANY_INFO.address}
                    </p>
                    <p className="text-xs font-mono text-slate-500 mt-3 tabular-nums">
                      {COMPANY_INFO.phone} · {COMPANY_INFO.email}
                    </p>
                  </div>
                  <div className="col-span-8 py-8 pl-8 grid grid-cols-3 gap-8">
                    <div>
                      <p className="font-mono text-[10px] text-slate-400 mb-3">ORGANISATION</p>
                      <ul className="space-y-2.5 text-sm">
                        <li>
                          <Link to="/about" className="font-medium text-[#091A3B] hover:text-[#0B4FD8]">
                            About Brainbench
                          </Link>
                        </li>
                        <li>
                          <Link to="/team" className="font-medium text-[#091A3B] hover:text-[#0B4FD8]">
                            Our Team &amp; Leadership
                          </Link>
                        </li>
                        <li>
                          <Link to="/projects" className="font-medium text-[#091A3B] hover:text-[#0B4FD8]">
                            Projects &amp; Case Studies
                          </Link>
                        </li>
                        <li>
                          <Link to="/solutions#client-showcase" className="font-medium text-[#091A3B] hover:text-[#0B4FD8]">
                            Client Showcase
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] text-slate-400 mb-3">THE 3 SIDES OF BRAINBENCH</p>
                      <ul className="space-y-2.5 text-sm">
                        <li>
                          <Link to="/solutions" className="font-medium text-[#091A3B] hover:text-[#0B4FD8]">
                            01. Brainbench Technology
                          </Link>
                        </li>
                        <li>
                          <a
                            href={COMPANY_INFO.academyDomain}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-[#091A3B] hover:text-[#0B4FD8]"
                          >
                            02. Brainbench Academy
                            <ExternalLink className="w-3 h-3 text-slate-400" />
                          </a>
                        </li>
                        <li>
                          <Link to="/hub" className="font-medium text-[#091A3B] hover:text-[#0B4FD8]">
                            03. Brainbench Hub
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] text-slate-400 mb-3">GOVERNANCE</p>
                      <ul className="space-y-2.5 text-sm">
                        <li>
                          <Link to="/privacy-policy" className="font-medium text-[#091A3B] hover:text-[#0B4FD8]">
                            Privacy Policy
                          </Link>
                        </li>
                        <li>
                          <Link to="/terms" className="font-medium text-[#091A3B] hover:text-[#0B4FD8]">
                            Terms &amp; Conditions
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {openMenu === 'resources' && (
                <div className="py-8 grid grid-cols-3 divide-x divide-[#E5EAF2]">
                  <Link to="/insights" className="group pr-8">
                    <p className="font-mono text-[10px] text-[#0B4FD8]">PUBLICATIONS</p>
                    <p className="text-base font-bold text-[#091A3B] group-hover:text-[#0B4FD8] mt-1">
                      News &amp; Engineering Insights
                    </p>
                    <p className="text-xs text-[#4B5B73] mt-1.5 leading-relaxed">
                      Technical briefings from Brainbench department leads on CBT labs, portals, solar power, and digital skills.
                    </p>
                  </Link>
                  <Link to="/help" className="group px-8">
                    <p className="font-mono text-[10px] text-[#0B4FD8]">DOCUMENTATION</p>
                    <p className="text-base font-bold text-[#091A3B] group-hover:text-[#0B4FD8] mt-1">
                      Help Centre &amp; Guides
                    </p>
                    <p className="text-xs text-[#4B5B73] mt-1.5 leading-relaxed">
                      Deployment preparation checklists, site survey procedures, and escalation contacts.
                    </p>
                  </Link>
                  <Link to="/faq" className="group pl-8">
                    <p className="font-mono text-[10px] text-[#0B4FD8]">SUPPORT</p>
                    <p className="text-base font-bold text-[#091A3B] group-hover:text-[#0B4FD8] mt-1">
                      Frequently Asked Questions
                    </p>
                    <p className="text-xs text-[#4B5B73] mt-1.5 leading-relaxed">
                      Direct answers covering offline LAN hosting, staff training, Academy enrolment, and Hub bookings.
                    </p>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Deliberate Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E5EAF2] bg-white max-h-[calc(100vh-74px)] overflow-y-auto">
            <div className="px-5 py-5 divide-y divide-[#E5EAF2]">
              <Link to="/" className="block py-3.5 text-base font-bold text-[#091A3B]">
                Home
              </Link>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection(mobileSection === 'solutions' ? null : 'solutions')
                  }
                  className="w-full flex items-center justify-between py-3.5 text-base font-bold text-[#091A3B] cursor-pointer"
                >
                  <span>Solutions &amp; Products</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileSection === 'solutions' ? 'rotate-180 text-[#D61F2C]' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'solutions' && (
                  <div className="pl-3 pb-3 space-y-1">
                    <Link to="/solutions" className="block py-2 text-sm font-semibold text-[#0B4FD8]">
                      Solutions &amp; Client Showcase
                    </Link>
                    <Link to="/products" className="block py-2 text-sm font-semibold text-[#091A3B]">
                      All {products.length} Software Products
                    </Link>
                    {products.map((p) => (
                      <Link key={p.slug} to={`/products/${p.slug}`} className="block py-1.5 text-sm text-[#4B5B73]">
                        {p.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="py-1">
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection(mobileSection === 'services' ? null : 'services')
                  }
                  className="w-full flex items-center justify-between py-3.5 text-base font-bold text-[#091A3B] cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileSection === 'services' ? 'rotate-180 text-[#D61F2C]' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'services' && (
                  <div className="pl-3 pb-3 space-y-1">
                    <Link to="/services" className="block py-2 text-sm font-semibold text-[#0B4FD8]">
                      Services Overview
                    </Link>
                    {services.map((s) => (
                      <Link key={s.slug} to={`/services/${s.slug}`} className="block py-1.5 text-sm text-[#4B5B73]">
                        {s.index}. {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <a
                href={COMPANY_INFO.academyDomain}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 text-base font-bold text-[#091A3B]"
              >
                <span>Brainbench Academy</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
              <Link to="/hub" className="block py-3.5 text-base font-bold text-[#091A3B]">
                Brainbench Hub
              </Link>
              <Link to="/projects" className="block py-3.5 text-base font-bold text-[#091A3B]">
                Case Studies
              </Link>
              <Link to="/insights" className="block py-3.5 text-base font-bold text-[#091A3B]">
                News &amp; Insights
              </Link>
              <Link to="/about" className="block py-3.5 text-base font-bold text-[#091A3B]">
                About Brainbench
              </Link>
              <Link to="/team" className="block py-3.5 text-base font-bold text-[#091A3B]">
                Our Team &amp; Staff
              </Link>

              <div className="py-4 grid grid-cols-2 gap-3 text-sm text-[#4B5B73]">
                <Link to="/help" className="py-1.5">Help Centre</Link>
                <Link to="/faq" className="py-1.5">FAQs</Link>
                <Link to="/privacy-policy" className="py-1.5">Privacy Policy</Link>
                <Link to="/terms" className="py-1.5">Terms &amp; Conditions</Link>
              </div>

              <div className="pt-5">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0B224B] hover:bg-[#071836] rounded-[6px]"
                >
                  Request a Demo <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Architectural Dark Navy Corporate Footer */}
      <footer className="bg-[#051432] text-slate-300 border-t border-[#162C54]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:divide-x divide-[#162C54] border-b border-[#162C54]">
            <div className="lg:col-span-4 py-14 lg:pr-10 space-y-5">
              <Link to="/" aria-label="Brainbench Technology">
                <BrandMark inverted />
              </Link>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                {COMPANY_INFO.mission}
              </p>
              <dl className="pt-2 space-y-2 text-xs text-slate-300">
                <div>
                  <dt className="text-slate-500">Headquarters</dt>
                  <dd className="mt-0.5">{COMPANY_INFO.address}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Direct Desk</dt>
                  <dd className="mt-0.5 font-mono tabular-nums">
                    <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                      {COMPANY_INFO.email}
                    </a>
                    {' · '}
                    <a href={COMPANY_INFO.phoneHref} className="hover:text-white">
                      {COMPANY_INFO.phone}
                    </a>
                  </dd>
                </div>
                <div className="text-slate-500">{COMPANY_INFO.hours}</div>
              </dl>
            </div>

            <div className="lg:col-span-2 py-10 lg:py-14 lg:px-8 border-t lg:border-t-0 border-[#162C54]">
              <p className="font-mono text-[11px] text-slate-400 mb-5">SOLUTIONS</p>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <Link to="/solutions" className="text-white font-semibold hover:text-[#93C5FD] transition-colors">
                    Solutions &amp; Clients
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="text-slate-300 hover:text-white transition-colors">
                    Product Catalogue ({products.length})
                  </Link>
                </li>
                {products.slice(0, 11).map((p) => (
                  <li key={p.slug}>
                    <Link to={`/products/${p.slug}`} className="text-slate-400 hover:text-white transition-colors">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 py-10 lg:py-14 lg:px-8 border-t lg:border-t-0 border-[#162C54]">
              <p className="font-mono text-[11px] text-slate-400 mb-5">SERVICES</p>
              <ul className="space-y-3 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="text-slate-400 hover:text-white transition-colors">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 py-10 lg:py-14 lg:pl-8 border-t lg:border-t-0 border-[#162C54]">
              <p className="font-mono text-[11px] text-slate-400 mb-5">3 DIVISIONS &amp; INSTITUTION</p>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/solutions" className="text-slate-300 font-medium hover:text-white transition-colors">
                    Brainbench Technology
                  </Link>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.academyDomain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 font-medium hover:text-white transition-colors"
                  >
                    Brainbench Academy
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
                <li>
                  <Link to="/hub" className="text-slate-300 font-medium hover:text-white transition-colors">
                    Brainbench Hub
                  </Link>
                </li>
                <li className="pt-1 border-t border-white/10">
                  <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="text-slate-400 hover:text-white transition-colors">
                    Our Team &amp; Staff
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="text-slate-400 hover:text-white transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link to="/insights" className="text-slate-400 hover:text-white transition-colors">
                    News &amp; Insights
                  </Link>
                </li>
                <li>
                  <Link to="/help" className="text-slate-400 hover:text-white transition-colors">
                    Help Centre &amp; Docs
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-slate-400 hover:text-white transition-colors">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.legalName} All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp Desk
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
