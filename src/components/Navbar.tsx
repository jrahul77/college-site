"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ExternalLink, Radio } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const monogram = (cms.logo_text || cms.site_name).slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#D8D0C1]">
      {/* Tier 1: Deep Oxford Crimson Institutional Utility Strip */}
      <div className="bg-[#6B1420] text-[#F8F5EE] border-b border-[#A67C37]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
            {cms.announcement_active && cms.announcement_bar ? (
              <>
                <span className="inline-block w-1.5 h-1.5 bg-[#A67C37] shrink-0" />
                <span className="text-[#F8F5EE]/90 tracking-wide">
                  {cms.announcement_bar}
                </span>
                <Link
                  href="/contact"
                  className="text-[#E3C78A] hover:text-white underline underline-offset-4 font-semibold tracking-wider uppercase text-[10px] shrink-0 transition"
                >
                  Inquire Now &rarr;
                </Link>
              </>
            ) : (
              <span className="text-[#F8F5EE]/85 tracking-[0.14em] uppercase text-[10px] font-semibold">
                {cms.tagline}
              </span>
            )}
          </div>

          <div className="hidden md:flex items-center gap-4 shrink-0">
            <span
              title={
                connected
                  ? `Connected live to Laravel ERP (${apiBaseUrl})`
                  : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
              }
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F8F5EE]/90"
            >
              <Radio
                className={`w-3 h-3 ${
                  connected ? "text-[#E3C78A] animate-pulse" : "text-[#F8F5EE]/50"
                }`}
              />
              {connected ? "ERP Live" : "ERP Preview"}
            </span>

            <span className="h-3 w-px bg-[#F8F5EE]/25" aria-hidden="true" />

            <a
              href="https://college.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E3C78A] hover:text-white transition"
            >
              ERP Admin <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Ivory Classic Editorial Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3.5 group min-w-0">
          <span className="w-11 h-11 rounded-[2px] bg-[#6B1420] p-[3px] shrink-0 transition group-hover:bg-[#520F18]">
            <span className="w-full h-full border border-[#A67C37]/75 flex items-center justify-center font-serif font-bold text-[#F8F5EE] text-sm tracking-widest">
              {monogram}
            </span>
          </span>
          <div className="leading-tight min-w-0">
            <div className="font-serif font-bold text-[#1F1C18] tracking-tight text-lg sm:text-xl truncate">
              {cms.logo_text || cms.site_name}
            </div>
            <div className="text-[11px] text-[#5A534A] hidden sm:block max-w-[260px] truncate tracking-wide">
              {cms.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  active
                    ? "text-[#6B1420] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#A67C37]"
                    : "text-[#5A534A] hover:text-[#1F1C18]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link
            href={cms.hero_cta_link || "/contact"}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-[2px] bg-[#6B1420] hover:bg-[#520F18] text-[#F8F5EE] text-xs font-semibold uppercase tracking-[0.12em] border border-[#6B1420] transition"
          >
            {cms.hero_cta_text || "Contact Us"}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-[2px] border border-[#D8D0C1] text-[#1F1C18] hover:bg-[#EFEAE0] transition"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden border-t border-[#D8D0C1] bg-[#F8F5EE] px-4 py-5 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-[#D8D0C1] text-[11px] uppercase tracking-[0.12em]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#5A534A]">
              <Radio
                className={`w-3 h-3 ${
                  connected ? "text-[#6B1420] animate-pulse" : "text-[#5A534A]/60"
                }`}
              />
              {connected ? "ERP Live" : "ERP Preview"}
            </span>
            <a
              href="https://college.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#6B1420]"
            >
              ERP Admin <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="divide-y divide-[#D8D0C1]/70">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-xs font-semibold uppercase tracking-[0.14em] ${
                    active ? "text-[#6B1420]" : "text-[#1F1C18]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#D8D0C1] flex flex-col gap-2.5">
            <a
              href="https://college.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-2.5 rounded-[2px] text-xs font-semibold uppercase tracking-[0.12em] border border-[#D8D0C1] bg-white text-[#1F1C18]"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href={cms.hero_cta_link || "/contact"}
              onClick={() => setOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-[2px] text-xs font-semibold uppercase tracking-[0.12em] bg-[#6B1420] hover:bg-[#520F18] text-[#F8F5EE]"
            >
              {cms.hero_cta_text || "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
