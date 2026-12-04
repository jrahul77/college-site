import Link from "next/link";
import { Target, Eye, HeartHandshake, Users, ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI"];

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1F1C18]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Editorial Prospectus Header */}
        <section className="bg-[#F8F5EE] border-b border-[#D8D0C1] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[2px] w-8 bg-[#A67C37]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37]">
                  About {cms.site_name}
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#1F1C18] leading-tight">
                {cms.about_title}
              </h1>
              <p className="text-base sm:text-lg text-[#5A534A] mt-5 leading-relaxed max-w-3xl border-l-2 border-[#A67C37] pl-5">
                {cms.about_subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Story, Ledger Stats, Mission & Vision */}
        <section className="py-16 lg:py-20 bg-[#FFFFFF] border-b border-[#D8D0C1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37] mb-2">
                  Institutional Heritage
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1C18]">
                  Our Story
                </h2>
              </div>
              <p className="text-[#5A534A] leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#D8D0C1] pt-0 mt-6">
                {(cms.stats_json || []).map((s, idx) => (
                  <div
                    key={idx}
                    className="border-r border-b border-[#D8D0C1] p-4 bg-[#F8F5EE]/70"
                  >
                    <div className="font-serif text-2xl font-bold text-[#6B1420]">
                      {s.value}
                      <span className="text-[#A67C37]">{s.suffix || ""}</span>
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.1em] text-[#5A534A] mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[2px] border border-[#D8D0C1] border-t-2 border-t-[#A67C37] p-6 sm:p-7 bg-[#F8F5EE]">
                <div className="flex items-center gap-2.5 font-serif font-bold text-[#1F1C18] text-lg mb-2.5">
                  <Target className="w-5 h-5 text-[#6B1420]" />
                  <span>Our Mission</span>
                </div>
                <p className="text-sm text-[#5A534A] leading-relaxed">{cms.mission}</p>
              </div>
              <div className="rounded-[2px] border border-[#D8D0C1] border-t-2 border-t-[#6B1420] p-6 sm:p-7 bg-[#F8F5EE]">
                <div className="flex items-center gap-2.5 font-serif font-bold text-[#1F1C18] text-lg mb-2.5">
                  <Eye className="w-5 h-5 text-[#A67C37]" />
                  <span>Our Vision</span>
                </div>
                <p className="text-sm text-[#5A534A] leading-relaxed">{cms.vision}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        {(cms.values_json || []).length > 0 && (
          <section className="py-16 lg:py-20 bg-[#EFEAE0] border-b border-[#D8D0C1]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37] mb-2">
                <HeartHandshake className="w-4 h-4" /> Guiding Principles
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1C18] mb-10">
                Core Values We Live By
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#D8D0C1]">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="bg-[#FFFFFF] border-r border-b border-[#D8D0C1] p-7 sm:p-8"
                  >
                    <div className="font-serif italic text-2xl font-bold text-[#6B1420] mb-3">
                      {ROMAN_NUMERALS[i] || i + 1}
                    </div>
                    <h3 className="font-serif font-bold text-[#1F1C18] text-xl">{v.title}</h3>
                    <p className="text-sm text-[#5A534A] mt-2.5 leading-relaxed">{v.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-16 lg:py-20 bg-[#F8F5EE]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A67C37] mb-2">
                <Users className="w-4 h-4" /> Academic Senate &amp; Administration
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1C18] mb-10">
                Meet Our Leadership Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.team_json.map((member, idx) => (
                  <div
                    key={idx}
                    className="rounded-[2px] border border-[#D8D0C1] border-t-2 border-t-[#A67C37] p-7 bg-[#FFFFFF]"
                  >
                    <div className="w-12 h-12 rounded-[2px] bg-[#6B1420] p-[3px] mb-5">
                      <div className="w-full h-full border border-[#A67C37]/70 flex items-center justify-center font-serif text-[#F8F5EE] font-bold text-sm tracking-widest">
                        {member.name
                          .split(" ")
                          .map((w) => w[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                    </div>
                    <h3 className="font-serif font-bold text-[#1F1C18] text-xl">
                      {member.name}
                    </h3>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A67C37] mt-1">
                      {member.role}
                    </div>
                    <p className="text-sm text-[#5A534A] mt-3.5 leading-relaxed pt-3.5 border-t border-[#D8D0C1]/70">
                      {member.bio}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-14 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[2px] bg-[#6B1420] hover:bg-[#520F18] text-[#F8F5EE] text-xs font-semibold uppercase tracking-[0.14em] transition"
                >
                  Connect With Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
