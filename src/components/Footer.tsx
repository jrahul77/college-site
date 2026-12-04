import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  const monogram = (cms.logo_text || cms.site_name).slice(0, 2).toUpperCase();

  return (
    <footer className="bg-[#4A0D16] text-[#EFEAE0]/85 border-t-2 border-[#A67C37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Institutional Identity */}
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-[2px] bg-[#6B1420] p-[3px] shrink-0 border border-[#A67C37]/70">
              <span className="w-full h-full border border-[#A67C37]/50 flex items-center justify-center font-serif font-bold text-[#F8F5EE] text-xs tracking-widest">
                {monogram}
              </span>
            </span>
            <span className="font-serif font-bold text-[#F8F5EE] text-xl tracking-tight">
              {cms.site_name}
            </span>
          </div>
          <p className="text-sm text-[#EFEAE0]/75 leading-relaxed">
            {cms.footer_description || cms.tagline}
          </p>
          <div className="pt-1">
            <a
              href={`${apiBaseUrl}/website-cms`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#E3C78A] hover:text-white transition border-b border-[#A67C37]/50 pb-1"
            >
              Manage Content in Laravel CMS <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Academic Directory */}
        <div>
          <h4 className="font-serif text-[#E3C78A] font-semibold text-sm uppercase tracking-[0.16em] pb-3 mb-4 border-b border-[#A67C37]/30">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#erp-showcase" className="hover:text-white transition">
                {APP_CONFIG.navShowcaseLabel}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Contact &amp; Inquiries
              </Link>
            </li>
            <li>
              <a
                href={apiBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition text-[#E3C78A]"
              >
                ERP Admin Portal &nearr;
              </a>
            </li>
          </ul>
        </div>

        {/* Governance & Statutes */}
        <div>
          <h4 className="font-serif text-[#E3C78A] font-semibold text-sm uppercase tracking-[0.16em] pb-3 mb-4 border-b border-[#A67C37]/30">
            Legal &amp; Governance
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/privacy-policy" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-white transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">
                Data &amp; Compliance Desk
              </Link>
            </li>
          </ul>
        </div>

        {/* Registrar & Contact */}
        <div>
          <h4 className="font-serif text-[#E3C78A] font-semibold text-sm uppercase tracking-[0.16em] pb-3 mb-4 border-b border-[#A67C37]/30">
            Contact Details
          </h4>
          <ul className="space-y-3 text-sm text-[#EFEAE0]/80">
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 mt-0.5 text-[#A67C37] shrink-0" />
              <a
                href={`mailto:${cms.contact_email}`}
                className="hover:text-white transition break-all"
              >
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 text-[#A67C37] shrink-0" />
              <span>{cms.contact_phone}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-[#A67C37] shrink-0" />
              <span>{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 mt-0.5 text-[#A67C37] shrink-0" />
              <span>{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Institutional Colophon */}
      <div className="border-t border-[#A67C37]/30 bg-[#3B0911]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EFEAE0]/65">
          <div>
            &copy; {new Date().getFullYear()} {cms.site_name}. Connected to Laravel ERP Backend.
          </div>
          <div className="flex items-center gap-6 uppercase tracking-[0.12em] text-[11px]">
            <Link href="/privacy-policy" className="hover:text-[#F8F5EE] transition">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#F8F5EE] transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
