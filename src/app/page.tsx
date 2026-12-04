import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Layers,
  ShieldCheck,
  Database,
} from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

function toRoman(index: number): string {
  return ROMAN_NUMERALS[index] || String(index + 1);
}

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1F1C18]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Hero Section: Editorial Split Prospectus on Warm Parchment */}
        <section className="relative bg-[#F8F5EE] border-b border-[#D8D0C1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Classical Editorial Prospectus Copy */}
            <div className="lg:col-span-7 space-y-7">
              {cms.hero_badge && (
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#A67C37] shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37]">
                    {cms.hero_badge}
                  </span>
                </div>
              )}

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-[#1F1C18]">
                {cms.hero_title}
              </h1>

              <p className="text-base sm:text-lg text-[#5A534A] max-w-2xl leading-relaxed border-l-2 border-[#A67C37] pl-5">
                {cms.hero_subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={cms.hero_cta_link || "/contact"}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[2px] bg-[#6B1420] hover:bg-[#520F18] text-[#F8F5EE] text-xs font-semibold uppercase tracking-[0.14em] border border-[#6B1420] transition"
                >
                  {cms.hero_cta_text || "Get Started"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {cms.hero_secondary_cta_text && (
                  <Link
                    href={cms.hero_secondary_cta_link || "#erp-showcase"}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[2px] bg-[#FFFFFF] hover:bg-[#EFEAE0] text-[#1F1C18] text-xs font-semibold uppercase tracking-[0.14em] border border-[#1F1C18]/30 hover:border-[#6B1420] transition"
                  >
                    {cms.hero_secondary_cta_text}
                  </Link>
                )}
              </div>

              <div className="pt-6 border-t border-[#D8D0C1] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5A534A]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A67C37]" /> Powered by Laravel ERP Backend
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A67C37]" /> Admin-Editable CMS
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A67C37]" /> Real-Time Contact Inbox Sync
                </span>
              </div>
            </div>

            {/* Right Column: Framed Deep-Crimson Institutional Ledger */}
            <div className="lg:col-span-5">
              <div className="bg-[#6B1420] p-2.5 rounded-[2px] border border-[#4A0D16] shadow-sm">
                <div className="border border-[#A67C37]/60 p-6 sm:p-8 text-[#F8F5EE] space-y-6">
                  <div className="flex items-start justify-between gap-3 border-b border-[#A67C37]/40 pb-4">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E3C78A]">
                        Institutional Ledger
                      </div>
                      <div className="font-serif text-xl font-bold text-[#F8F5EE] mt-1">
                        {cms.site_name}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-[2px] border border-[#A67C37]/60 bg-[#4A0D16]/70 text-[#E3C78A] shrink-0">
                      <Database className="w-3 h-3" />
                      {connected ? "Live API" : "Ready"}
                    </span>
                  </div>

                  {cms.hero_image_url ? (
                    <img
                      src={cms.hero_image_url}
                      alt={cms.site_name}
                      className="w-full h-44 object-cover rounded-[2px] border border-[#A67C37]/40"
                    />
                  ) : null}

                  <div className="grid grid-cols-2 border-t border-l border-[#A67C37]/35">
                    {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                      <div
                        key={idx}
                        className="p-4 sm:p-5 border-r border-b border-[#A67C37]/35 bg-[#520F18]/40"
                      >
                        <div className="font-serif text-2xl sm:text-3xl font-bold text-[#F8F5EE] tracking-tight">
                          {st.value}
                          <span className="text-[#E3C78A]">{st.suffix || ""}</span>
                        </div>
                        <div className="text-[11px] uppercase tracking-[0.1em] text-[#EFEAE0]/75 mt-1.5 leading-snug">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#A67C37]/35 flex items-center justify-between gap-4 text-xs">
                    <div className="text-[#EFEAE0]/80 leading-relaxed">
                      Update prospectus copy directly in Laravel Admin &rarr; Website CMS.
                    </div>
                    <a
                      href={`${apiBaseUrl}/website-cms`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 font-semibold uppercase tracking-[0.14em] text-[11px] text-[#E3C78A] hover:text-white border-b border-[#E3C78A]/60 pb-0.5 transition"
                    >
                      Edit CMS
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Modules Grid: Classical 3-Column Academic Prospectus Table */}
        <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D8D0C1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37] mb-3">
                <Layers className="w-3.5 h-3.5" />
                <span>Integrated Institutional Pillars</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C18] tracking-tight leading-tight">
                {cms.features_section_title}
              </h2>
              <p className="text-base text-[#5A534A] mt-3.5 leading-relaxed">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D8D0C1]">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className="group bg-[#FFFFFF] hover:bg-[#F8F5EE]/60 transition border-r border-b border-[#D8D0C1] p-7 sm:p-8 flex flex-col justify-between gap-5 relative"
                >
                  <div className="border-t-2 border-[#A67C37] pt-5">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-serif italic text-2xl font-bold text-[#6B1420]">
                        {toRoman(idx)}
                      </span>
                      {feat.badge && (
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-[2px] border border-[#D8D0C1] bg-[#F8F5EE] text-[#5A534A]">
                          {feat.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1F1C18] leading-snug">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#5A534A] mt-2.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Showcase Section */}
        <section id="erp-showcase" className="py-20 lg:py-24 bg-[#F8F5EE] border-b border-[#D8D0C1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#D8D0C1]">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37] mb-3">
                  <Database className="w-3.5 h-3.5" />
                  <span>Connected Laravel ERP Registry</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C18] tracking-tight leading-tight">
                  {cms.showcase_title}
                </h2>
                <p className="text-base text-[#5A534A] mt-3 leading-relaxed">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="text-xs text-[#5A534A] shrink-0">
                <span className="uppercase tracking-[0.14em] text-[10px] font-semibold block mb-1">
                  Live Endpoint
                </span>
                <code className="bg-[#FFFFFF] border border-[#D8D0C1] px-2.5 py-1 rounded-[2px] font-mono text-[#1F1C18]">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* Admissions & Academic Pathway: Editorial 4-Column Roman Numeral Index on Warm Linen */}
        <section className="py-20 lg:py-24 bg-[#EFEAE0] border-b border-[#D8D0C1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[2px] w-7 bg-[#A67C37]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37]">
                  Admissions &amp; Academic Pathway
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C18] tracking-tight">
                How We Deliver Seamless Results
              </h2>
              <p className="text-[#5A534A] mt-3 leading-relaxed">
                Every stage connects cleanly between this storefront and our {cms.site_name} backend operations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#D8D0C1] divide-y sm:divide-y-0 lg:divide-x divide-[#D8D0C1]">
              {APP_CONFIG.workflowSteps.map((ws, idx) => (
                <div key={ws.step} className="py-8 lg:py-10 lg:px-7 first:lg:pl-0 last:lg:pr-0">
                  <div className="font-serif italic text-4xl sm:text-5xl font-bold text-[#6B1420] leading-none">
                    {toRoman(idx)}
                  </div>
                  <div className="h-[2px] w-8 bg-[#A67C37] mt-5 mb-4" />
                  <h3 className="font-serif font-bold text-[#1F1C18] text-lg leading-snug">
                    {ws.title}
                  </h3>
                  <p className="text-sm text-[#5A534A] mt-2.5 leading-relaxed">{ws.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials: Warm Parchment Pull-Quote Section */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-20 lg:py-24 bg-[#F8F5EE] border-b border-[#D8D0C1]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-14">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37] mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Voices of the Academy</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C18] tracking-tight">
                  Trusted by Scholars, Faculty &amp; Families
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {cms.testimonials_json.map((t, idx) => (
                  <figure
                    key={idx}
                    className="bg-[#FFFFFF] rounded-[2px] border border-[#D8D0C1] border-t-2 border-t-[#A67C37] p-7 sm:p-8 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span
                          className="font-serif text-5xl leading-none text-[#A67C37] select-none"
                          aria-hidden="true"
                        >
                          &ldquo;
                        </span>
                        <div className="flex gap-1 text-[#A67C37]">
                          {Array.from({ length: t.rating || 5 }).map((_, s) => (
                            <Star key={s} className="w-3.5 h-3.5 fill-[#A67C37]" />
                          ))}
                        </div>
                      </div>
                      <blockquote className="font-serif italic text-base text-[#1F1C18] leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                    </div>
                    <figcaption className="pt-5 border-t border-[#D8D0C1]">
                      <div className="font-serif font-bold text-[#1F1C18] text-base">
                        {t.name}
                      </div>
                      <div className="text-xs uppercase tracking-[0.12em] text-[#5A534A] mt-1">
                        {t.role} &middot; {t.organization}
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion: Classic Editorial Lined Index */}
        <section className="py-20 lg:py-24 bg-[#EFEAE0] border-b border-[#D8D0C1]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37] mb-2">
                Prospectus Reference
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1C18]">
                Frequently Asked Questions
              </h2>
              <p className="text-[#5A534A] mt-2.5 text-sm sm:text-base">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom CTA Banner: Stately Deep Crimson Architectural Frame */}
        <section className="py-20 bg-[#F8F5EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#6B1420] p-2.5 rounded-[2px] border border-[#4A0D16]">
              <div className="border border-[#A67C37]/60 px-7 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-[#F8F5EE]">
                <div className="max-w-2xl space-y-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E3C78A]">
                    Admissions Office &middot; {cms.site_name}
                  </div>
                  <h2 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                    {cms.cta_banner_title}
                  </h2>
                  <p className="text-[#EFEAE0]/80 text-sm sm:text-base leading-relaxed">
                    {cms.cta_banner_subtitle}
                  </p>
                </div>
                <Link
                  href={cms.cta_banner_button_link || "/contact"}
                  className="shrink-0 inline-flex items-center gap-2.5 px-7 py-4 rounded-[2px] bg-[#F8F5EE] hover:bg-[#FFFFFF] text-[#6B1420] text-xs font-semibold uppercase tracking-[0.14em] border border-[#A67C37] transition"
                >
                  {cms.cta_banner_button_text || "Contact Us"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
