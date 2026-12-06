"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, Award, Briefcase, Calendar, Building2, ArrowRight } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const [tab, setTab] = useState<"courses" | "scholarships" | "placements" | "events">("courses");
  const [level, setLevel] = useState<string>("ALL");

  const courses: any[] = erp.courses || [];
  const departments: any[] = erp.departments || [];
  const scholarships: any[] = erp.scholarships || [];
  const placements: any[] = erp.placement_drives || [];
  const events: any[] = erp.campus_events || [];
  const accreditations: any[] = erp.accreditations || [];

  const deptMap = Object.fromEntries(departments.map((d) => [d.id, d.name]));
  const levels = ["ALL", ...Array.from(new Set(courses.map((c) => String(c.level || "UG"))))];
  const filteredCourses = level === "ALL" ? courses : courses.filter((c) => String(c.level) === level);

  return (
    <div className="space-y-10">
      {/* Statutory Accreditations Ledger */}
      {accreditations.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {accreditations.map((acc) => (
            <div
              key={acc.id}
              className="rounded-[2px] bg-[#FFFFFF] border border-[#D8D0C1] border-t-2 border-t-[#A67C37] p-5 flex items-center justify-between gap-4"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A67C37]">
                  {acc.framework} &middot; {acc.cycle_year}
                </div>
                <div className="font-serif font-bold text-[#1F1C18] text-lg mt-1">
                  {acc.title}
                </div>
              </div>
              <div className="text-right font-serif font-bold text-[#6B1420] text-lg sm:text-xl shrink-0">
                {acc.score_or_value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Classical Tabbed Index Bar & Level Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#D8D0C1]">
        <div className="flex flex-wrap items-center -mb-px">
          {[
            { id: "courses", label: "Degree Programs", icon: GraduationCap },
            { id: "scholarships", label: "Scholarships", icon: Award },
            { id: "placements", label: "Placement Drives", icon: Briefcase },
            { id: "events", label: "Campus Events", icon: Calendar },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as any)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-3.5 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] border-b-2 transition ${
                  active
                    ? "border-[#6B1420] text-[#6B1420] bg-[#FFFFFF]"
                    : "border-transparent text-[#5A534A] hover:text-[#1F1C18] hover:border-[#D8D0C1]"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-[#A67C37]" : "text-[#5A534A]/70"}`} />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "courses" && (
          <div className="flex flex-wrap items-center gap-1.5 pb-3 lg:pb-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5A534A] mr-1">
              Level:
            </span>
            {levels.map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`px-3 py-1 rounded-[2px] text-[11px] font-semibold uppercase tracking-[0.12em] border transition ${
                  level === lv
                    ? "bg-[#6B1420] text-[#F8F5EE] border-[#6B1420]"
                    : "bg-[#FFFFFF] text-[#5A534A] border-[#D8D0C1] hover:border-[#6B1420] hover:text-[#1F1C18]"
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tab 1: Degree Programs */}
      {tab === "courses" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((c) => (
            <div
              key={c.id}
              className="bg-[#FFFFFF] rounded-[2px] border border-[#D8D0C1] hover:border-[#A67C37] transition p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D8D0C1]/70">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold tracking-wider px-2.5 py-0.5 rounded-[2px] bg-[#6B1420] text-[#F8F5EE]">
                      {c.code}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-[2px] bg-[#EFEAE0] text-[#1F1C18] border border-[#D8D0C1]">
                      {c.level} &middot; {c.duration_years} Years ({c.total_credits} Credits)
                    </span>
                  </div>
                  {c.nep_2020_enabled && (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A67C37] border border-[#A67C37]/50 px-2 py-0.5 rounded-[2px]">
                      NECHE / ABET
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1F1C18] mt-4 leading-snug">
                  {c.name}
                </h3>

                {deptMap[c.department_id] && (
                  <p className="text-xs text-[#5A534A] mt-1.5 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#A67C37] shrink-0" />
                    <span>{deptMap[c.department_id]}</span>
                  </p>
                )}

                <div className="grid grid-cols-3 divide-x divide-[#D8D0C1] mt-5 py-3 border-y border-[#D8D0C1]/70 bg-[#F8F5EE]/70 text-xs">
                  <div className="px-3 first:pl-3">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#5A534A] block">
                      Intake
                    </span>
                    <strong className="font-serif text-sm text-[#1F1C18]">
                      {c.intake_capacity} Seats
                    </strong>
                  </div>
                  <div className="px-3">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#5A534A] block">
                      Semesters
                    </span>
                    <strong className="font-serif text-sm text-[#1F1C18]">
                      {c.total_semesters}
                    </strong>
                  </div>
                  <div className="px-3">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#5A534A] block">
                      Avg GPA
                    </span>
                    <strong className="font-serif text-sm text-[#6B1420]">
                      {Number(c.cutoff_percentage) <= 5
                        ? Number(c.cutoff_percentage).toFixed(2)
                        : `${c.cutoff_percentage}%`}
                    </strong>
                  </div>
                </div>
              </div>

              <Link
                href={`/contact?type=ug_admission&subject=${encodeURIComponent(`Admissions Inquiry: ${c.name}`)}`}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#6B1420] hover:text-[#520F18] group"
              >
                <span className="border-b border-[#6B1420]/40 group-hover:border-[#6B1420] pb-0.5 transition">
                  Inquire for {c.code} Admissions
                </span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Scholarships */}
      {tab === "scholarships" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {scholarships.map((s) => (
            <div
              key={s.id}
              className="bg-[#FFFFFF] rounded-[2px] border border-[#D8D0C1] border-t-2 border-t-[#A67C37] p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A67C37]">
                  {s.scheme_type} Endowment
                </span>
                <h3 className="font-serif font-bold text-[#1F1C18] text-lg mt-2 leading-snug">
                  {s.name}
                </h3>
                <div className="font-serif text-3xl font-bold text-[#6B1420] mt-3 pb-3 border-b border-[#D8D0C1]/70">
                  ${Number(s.amount || 0).toLocaleString("en-US")}
                </div>
                <p className="text-sm text-[#5A534A] mt-3 leading-relaxed">
                  {s.eligibility_criteria}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Placement Drives */}
      {tab === "placements" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {placements.map((p) => (
            <div
              key={p.id}
              className="bg-[#FFFFFF] rounded-[2px] border border-[#D8D0C1] border-l-4 border-l-[#6B1420] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="text-[11px] font-semibold text-[#A67C37] uppercase tracking-[0.14em]">
                  {p.drive_type} &middot; {p.location}
                </div>
                <h3 className="font-serif font-bold text-[#1F1C18] text-xl mt-1">
                  {p.job_title}
                </h3>
                <p className="text-xs text-[#5A534A] mt-2">
                  Min GPA: <strong className="text-[#1F1C18]">{p.eligibility_cgpa}</strong>{" "}
                  &middot; Recruiting Date:{" "}
                  <strong className="text-[#1F1C18]">{p.drive_date}</strong>
                </p>
              </div>
              <div className="sm:text-right shrink-0 sm:pl-5 sm:border-l sm:border-[#D8D0C1]">
                <div className="text-[10px] uppercase tracking-[0.14em] text-[#5A534A]">
                  Starting Salary
                </div>
                <div className="font-serif text-2xl font-bold text-[#6B1420] mt-0.5">
                  {Number(p.package_lpa) >= 1000
                    ? `$${Number(p.package_lpa).toLocaleString("en-US")}`
                    : `$${p.package_lpa}K`}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Campus Events */}
      {tab === "events" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="bg-[#FFFFFF] rounded-[2px] border border-[#D8D0C1] p-6 space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] pb-3 border-b border-[#D8D0C1]/70">
                <span className="text-[#6B1420]">{ev.category}</span>
                <span className="font-mono text-[#5A534A]">{ev.event_date}</span>
              </div>
              <h3 className="font-serif font-bold text-[#1F1C18] text-xl leading-snug">
                {ev.title}
              </h3>
              <p className="text-xs uppercase tracking-[0.1em] text-[#A67C37] font-semibold">
                Venue: {ev.venue}
              </p>
              <p className="text-sm text-[#5A534A] leading-relaxed">{ev.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
