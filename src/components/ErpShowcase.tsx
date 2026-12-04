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
    <div className="space-y-8">
      {accreditations.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {accreditations.map((acc) => (
            <div key={acc.id} className="rounded-xl bg-white border border-amber-200 p-4 flex items-center justify-between gap-4 shadow-xs">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-red-800 bg-red-50 px-2.5 py-0.5 rounded-full">
                  {acc.framework} · {acc.cycle_year}
                </span>
                <div className="font-bold text-slate-900 mt-1.5">{acc.title}</div>
              </div>
              <div className="text-right font-extrabold text-amber-700 text-base">{acc.score_or_value}</div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap rounded-xl bg-stone-200/70 p-1">
          {[
            { id: "courses", label: "Degree Programs", icon: GraduationCap },
            { id: "scholarships", label: "Scholarships", icon: Award },
            { id: "placements", label: "Placement Drives", icon: Briefcase },
            { id: "events", label: "Campus Events", icon: Calendar },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                  tab === t.id ? "bg-white text-red-950 shadow-xs" : "text-stone-700 hover:text-stone-950"
                }`}
              >
                <Icon className="w-4 h-4 text-amber-700" />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "courses" && (
          <div className="flex gap-1.5">
            {levels.map((lv) => (
              <button
                key={lv}
                onClick={() => setLevel(lv)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                  level === lv ? "bg-[#7F1D1D] text-white border-[#7F1D1D]" : "bg-white text-slate-700 border-slate-200"
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === "courses" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((c) => (
            <div key={c.id} className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-red-50 text-red-900">{c.code}</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                    {c.level} · {c.duration_years} Years ({c.total_credits} Credits)
                  </span>
                  {c.nep_2020_enabled && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800">
                      NEP 2020
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{c.name}</h3>
                {deptMap[c.department_id] && (
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" /> {deptMap[c.department_id]}
                  </p>
                )}
                <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-stone-100 text-xs">
                  <div><span className="text-slate-400 block">Intake</span><strong>{c.intake_capacity} Seats</strong></div>
                  <div><span className="text-slate-400 block">Semesters</span><strong>{c.total_semesters}</strong></div>
                  <div><span className="text-slate-400 block">Cutoff</span><strong>{c.cutoff_percentage}%</strong></div>
                </div>
              </div>
              <Link
                href={`/contact?type=ug_admission&subject=${encodeURIComponent(`Admission Enquiry: ${c.name}`)}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7F1D1D] hover:underline"
              >
                Enquire for {c.code} Admissions <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}

      {tab === "scholarships" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {scholarships.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs">
              <span className="text-xs font-bold uppercase text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full">{s.scheme_type}</span>
              <h3 className="font-bold text-slate-900 text-base mt-3">{s.name}</h3>
              <div className="text-2xl font-extrabold text-[#7F1D1D] mt-2">
                ₹{Number(s.amount || 0).toLocaleString("en-IN")}
              </div>
              <p className="text-xs text-slate-600 mt-2">{s.eligibility_criteria}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "placements" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {placements.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-stone-200 p-6 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-emerald-700 uppercase">{p.drive_type} · {p.location}</div>
                <h3 className="font-bold text-slate-900 text-lg mt-1">{p.job_title}</h3>
                <p className="text-xs text-slate-500 mt-1">Min CGPA: {p.eligibility_cgpa} · Drive Date: {p.drive_date}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-2xl font-extrabold text-[#7F1D1D]">₹{p.package_lpa} LPA</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "events" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {events.map((ev) => (
            <div key={ev.id} className="bg-white rounded-2xl border border-stone-200 p-6">
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full">{ev.category}</span>
                <span className="text-slate-500">{ev.event_date}</span>
              </div>
              <h3 className="font-bold text-slate-900 text-lg">{ev.title}</h3>
              <p className="text-xs text-slate-500 mt-1">Venue: {ev.venue}</p>
              <p className="text-sm text-slate-600 mt-2">{ev.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
