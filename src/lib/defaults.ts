import type { CmsContent } from "./types";

export const BRAND_LOGO_TEXT =
  process.env.NEXT_PUBLIC_LOGO_TEXT?.trim() || "ThemeStacker College";

export const FOOTER_CREDITS =
  process.env.NEXT_PUBLIC_FOOTER_CREDITS?.trim() || "Copyright ThemeStacker";

export const APP_CONFIG = {
  slug: "college",
  brand: BRAND_LOGO_TEXT,
  footerCredits: FOOTER_CREDITS,
  defaultApiUrl: "http://127.0.0.1:8003",
  frontendPort: 3003,
  navShowcaseLabel: "Academics & Campus",
  theme: {
  "heroBg": "from-[#450A0A] via-[#7F1D1D] to-[#991B1B]",
  "accentBg": "bg-amber-600 hover:bg-amber-700 text-white",
  "accentText": "text-amber-700",
  "accentSoft": "bg-amber-50 text-amber-900 border-amber-200",
  "badgeDark": "bg-amber-400/15 text-amber-200 border-amber-400/30",
  "surfaceTint": "bg-stone-50",
  "primaryHex": "#7F1D1D",
  "accentHex": "#B45309"
},
  inquiryTypes: [
  {
    "value": "ug_admission",
    "label": "Undergraduate (B.S. / B.A.) Admissions Inquiry"
  },
  {
    "value": "pg_admission",
    "label": "Graduate (M.S. / MBA) Admissions Inquiry"
  },
  {
    "value": "scholarship",
    "label": "Merit Scholarships & FAFSA Financial Aid"
  },
  {
    "value": "placement_partner",
    "label": "Employer Recruiting / Career Fair Partner"
  },
  {
    "value": "general",
    "label": "General Registrar / Campus Inquiry"
  }
],
  extraFields: [
  {
    "key": "program_interest",
    "label": "Preferred Degree Program",
    "placeholder": "e.g., B.S. Computer Science / B.A. Economics / MBA"
  },
  {
    "key": "qualifying_score",
    "label": "High School / College GPA & Test Score",
    "placeholder": "e.g., 3.85 GPA / 1490 SAT"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Submit Admissions Inquiry",
    "desc": "Explore our NECHE & ABET accredited degree programs and connect directly with Admissions."
  },
  {
    "step": "02",
    "title": "Merit & Financial Aid Review",
    "desc": "Holistic application review, FAFSA evaluation, and merit or need-based scholarship awards."
  },
  {
    "step": "03",
    "title": "Course Registration & Campus Life",
    "desc": "Select interdisciplinary electives, residence halls, meal plans, and digital library credentials."
  },
  {
    "step": "04",
    "title": "Research & Career Outcomes",
    "desc": "Conduct faculty-mentored research and interview with 150+ Fortune 500 & tech employers."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": BRAND_LOGO_TEXT,
  "tagline": "US Research University & Higher-Education Campus ERP",
  "logo_text": BRAND_LOGO_TEXT,
  "announcement_bar": "Fall 2026 Undergraduate & Graduate Applications Open \u2022 NECHE & ABET Accredited \u2022 $98,500 Avg Starting Salary",
  "announcement_active": true,
  "hero_badge": "NECHE & ABET Accredited University \u2022 Live Higher-Ed ERP",
  "hero_title": "Shaping Future Scholars, Engineers & Leaders Across Campuses",
  "hero_subtitle": `Discover interdisciplinary B.S., B.A., M.S., and MBA degree programs, academic schools, merit scholarships, on-campus recruiting, and research excellence \u2014 served live from ${BRAND_LOGO_TEXT} ERP.`,
  "hero_cta_text": "Request Admissions Info",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Explore Academic Programs",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "Enrolled Students",
      "value": "6,400",
      "suffix": "+"
    },
    {
      "label": "Avg Starting Salary",
      "value": "$98.5K",
      "suffix": ""
    },
    {
      "label": "Career Placement Rate",
      "value": "94",
      "suffix": "%"
    },
    {
      "label": "Faculty Research Papers",
      "value": "840",
      "suffix": "+"
    }
  ],
  "features_section_title": "A Connected Campus Ecosystem Built for Academic Excellence",
  "features_section_subtitle": "Unifying academics, registrar records, libraries, residence halls, research labs, and career services on a single ERP backbone.",
  "features_json": [
    {
      "title": "Interdisciplinary Credit Curricula",
      "description": "Flexible credit-hour degree pathways across B.S., B.A., M.S., and MBA tracks with ABET & NECHE standards.",
      "icon": "book-marked",
      "badge": "Academics"
    },
    {
      "title": "Scholarships & Financial Aid",
      "description": "Merit endowments, STEM grants, and FAFSA need-based aid seamlessly tracked from award to disbursement.",
      "icon": "award",
      "badge": "Financial Aid"
    },
    {
      "title": "Career Services & Recruiting",
      "description": "Active Fortune 500 on-campus recruiting, co-op pipelines, and career advising for graduating classes.",
      "icon": "briefcase",
      "badge": "Careers"
    },
    {
      "title": "Residence Halls & Campus Transit",
      "description": "Modern residential colleges, dining commons management, and GPS-tracked campus shuttle routes.",
      "icon": "building-2",
      "badge": "Campus Life"
    },
    {
      "title": "Research Library & LMS",
      "description": "Extensive physical and digital journals integrated with course syllabi, assignments, and exam schedules.",
      "icon": "library",
      "badge": "Resources"
    },
    {
      "title": "NECHE / ABET Governance",
      "description": "Structured regional accreditation metrics, IPEDS reporting, FERPA compliance, and QR-verified diplomas.",
      "icon": "shield-check",
      "badge": "Accreditation"
    }
  ],
  "showcase_title": "Live Academic Programs, Schools & Campus Opportunities",
  "showcase_subtitle": `Connected in real time to our ${BRAND_LOGO_TEXT} Laravel ERP \u2014 browse accredited degrees, academic schools, USD scholarships, recruiting drives, and campus events.`,
  "testimonials_json": [
    {
      "name": "Ethan Foster",
      "role": "B.S. Senior, Class of 2026",
      "organization": "Computer Science & AI",
      "quote": "From course registration to on-campus recruiting alerts and instant digital transcripts, campus life feels truly modern.",
      "rating": 5
    },
    {
      "name": "Dr. Margaret Sullivan",
      "role": "Department Chair",
      "organization": "School of Business & Finance",
      "quote": "Our faculty spend more time mentoring undergraduate researchers because advising, grading, and NECHE metrics are unified.",
      "rating": 5
    },
    {
      "name": "David & Laura Nguyen",
      "role": "Parents",
      "organization": "B.S. Honors Biological Sciences",
      "quote": "The family portal keeps us informed about semester progress, merit scholarship renewals, and campus announcements effortlessly.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the degree programs and enrollment capacities synced with university records?",
      "answer": `Yes. All academic schools, accredited B.S./B.A./M.S./MBA programs, USD scholarships, campus events, and recruiting drives load directly from ${BRAND_LOGO_TEXT} ERP.`
    },
    {
      "question": "How can prospective students submit an admissions inquiry?",
      "answer": "Complete the Admissions Inquiry form on our Contact page; your submission appears instantly in our Office of Admissions Admin Panel."
    },
    {
      "question": "Do you offer on-campus residence halls and merit scholarships?",
      "answer": "Yes, guaranteed undergraduate residence halls and generous merit/need-based scholarships up to $18,500 per year are available \u2014 explore live awards on our homepage."
    },
    {
      "question": "Are diplomas and official transcripts digitally verifiable?",
      "answer": `All official transcripts and diplomas issued through ${BRAND_LOGO_TEXT} feature tamper-proof QR verification codes.`
    }
  ],
  "cta_banner_title": "Begin Your Higher-Education Journey With Us",
  "cta_banner_subtitle": "Connect with our Office of Admissions for program requirements, Cambridge campus tours, and financial aid guidance.",
  "cta_banner_button_text": "Contact Admissions Office",
  "cta_banner_button_link": "/contact",
  "about_title": `About ${BRAND_LOGO_TEXT}`,
  "about_subtitle": "A premier US private research university committed to interdisciplinary scholarship, discovery, and holistic student growth.",
  "about_story": `Established with a mission to unite liberal arts inquiry with STEM and business leadership, ${BRAND_LOGO_TEXT} operates vibrant interdisciplinary schools accredited by NECHE and ABET. Supported by our comprehensive institutional ERP, we deliver seamless admissions, undergraduate research fellowships, vibrant campus traditions, $98,500 average starting salaries, and transparent governance for students, faculty, families, and alumni.`,
  "mission": "To nurture critical thinkers, ethical leaders, and innovators through accessible, research-driven American higher education.",
  "vision": "To stand among the nation's most respected private research universities recognized for academic rigor, inclusivity, and global alumni impact.",
  "values_json": [
    {
      "title": "Academic Rigor",
      "description": "Outcome-based curricula, seminar mentorship, and funded undergraduate research fellowships."
    },
    {
      "title": "Inclusive Opportunity",
      "description": "Generous merit and need-based USD scholarships, transparent admissions, and supportive advising."
    },
    {
      "title": "Institutional Integrity",
      "description": "Full alignment with NECHE regional accreditation, ABET engineering standards, IPEDS, and FERPA."
    }
  ],
  "team_json": [
    {
      "name": "Dr. Robert Hawthorne",
      "role": "President & Provost",
      "bio": "25+ years in US higher-education leadership, curriculum innovation, and NECHE regional accreditation."
    },
    {
      "name": "Prof. Evelyn Castillo",
      "role": "Dean of Academics & Research",
      "bio": "Leads interdisciplinary degree frameworks and federally funded NSF & NIH faculty research grants."
    },
    {
      "name": "Prof. Thomas Bradley",
      "role": "Executive Director \u2014 Career Services",
      "bio": "Cultivates 150+ US corporate partnerships for summer internships, co-ops, and full-time campus recruiting."
    }
  ],
  "contact_email": "admissions@thrumble-college.edu",
  "contact_phone": "+1 (617) 555-0160",
  "contact_address": "1200 Memorial Drive, Harvard Square, Cambridge, MA 02138",
  "business_hours": "Mon \u2013 Fri: 8:30 AM \u2013 5:00 PM EST",
  "map_embed_url": "",
  "privacy_policy_content": `## 1. Information We Collect\n${BRAND_LOGO_TEXT} collects personal and academic information submitted via admissions inquiries, contact forms, scholarship applications, and campus event registrations, including applicant name, contact details, parent/guardian details, and academic transcripts.\n\n## 2. Institutional Use of Data\nCollected information is used strictly for admissions advising, eligibility verification, FAFSA and merit scholarship assessment, federal IPEDS reporting, and official campus communication.\n\n## 3. FERPA & Student Data Governance\nAcademic records, attendance logs, tuition ledgers, and advising records are safeguarded within our role-based ERP in full compliance with the Family Educational Rights and Privacy Act (FERPA).\n\n## 4. Third-Party Disclosures\nStudent data is never sold. Disclosures occur only to regional accreditors, federal financial aid agencies, or verified campus recruiting employers with student consent.\n\n## 5. Privacy Inquiries\nFor corrections or FERPA privacy inquiries, write to the Office of the Registrar at admissions@thrumble-college.edu.`,
  "terms_of_service_content": "## 1. Admissions & Program Information\nDegree curricula, credit requirements, enrollment capacities, and academic profiles published on this portal are fetched from our institutional ERP and remain subject to University Senate and NECHE/ABET accreditation standards.\n\n## 2. Scholarship Eligibility\nMerit and need-based USD scholarship awards listed online are subject to official transcript verification, satisfactory academic progress (SAP), and annual renewal policies.\n\n## 3. Campus Portal Usage\nUsers accessing public inquiry forms agree to submit accurate information and refrain from automated abuse or unauthorized scraping.\n\n## 4. Academic Policies\nFormal enrollment is governed by the University Catalog, Academic Integrity Code, and Student Handbook.\n\n## 5. Jurisdiction\nAll disputes are subject to the exclusive jurisdiction of state and federal courts in Middlesex County, Massachusetts, under US law.",
  "footer_description": `NECHE & ABET accredited US Research University powered by ${BRAND_LOGO_TEXT} Campus ERP.`,
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/college-erp",
    "twitter": "https://x.com/college_erp",
    "instagram": "https://instagram.com/college.erp"
  },
  "primary_color": "#7F1D1D",
  "accent_color": "#B45309"
};

export const FALLBACK_ERP: Record<string, any> = {
  "domain": "college",
  "stats": {
    "departments_count": 14,
    "courses_count": 32,
    "students_count": 6420,
    "campuses_count": 3,
    "scholarships_count": 11,
    "placement_drives_count": 48
  },
  "departments": [
    {
      "id": 1,
      "code": "CS",
      "name": "School of Computer Science & AI",
      "hod_name": "Dr. Benjamin Foster",
      "is_active": true
    },
    {
      "id": 2,
      "code": "BUS",
      "name": "School of Business & Finance",
      "hod_name": "Dr. Margaret Sullivan",
      "is_active": true
    },
    {
      "id": 3,
      "code": "BIO",
      "name": "Department of Bioengineering & Life Sciences",
      "hod_name": "Prof. Caroline Hayes",
      "is_active": true
    },
    {
      "id": 4,
      "code": "ECON",
      "name": "Economics, Accounting & Public Policy",
      "hod_name": "Dr. Samuel Patel",
      "is_active": true
    }
  ],
  "courses": [
    {
      "id": 1,
      "department_id": 1,
      "code": "BS-CS",
      "name": "B.S. in Computer Science & Artificial Intelligence",
      "level": "UG",
      "duration_years": 4,
      "total_semesters": 8,
      "total_credits": 128,
      "intake_capacity": 180,
      "cutoff_percentage": 3.85,
      "nep_2020_enabled": true,
      "cbcs_enabled": true
    },
    {
      "id": 2,
      "department_id": 2,
      "code": "MBA-FIN",
      "name": "MBA in Finance & Business Analytics",
      "level": "PG",
      "duration_years": 2,
      "total_semesters": 4,
      "total_credits": 60,
      "intake_capacity": 120,
      "cutoff_percentage": 3.60,
      "nep_2020_enabled": true,
      "cbcs_enabled": true
    },
    {
      "id": 3,
      "department_id": 3,
      "code": "BS-BIO",
      "name": "B.S. in Bioengineering & Genetics",
      "level": "UG",
      "duration_years": 4,
      "total_semesters": 8,
      "total_credits": 128,
      "intake_capacity": 90,
      "cutoff_percentage": 3.75,
      "nep_2020_enabled": true,
      "cbcs_enabled": true
    },
    {
      "id": 4,
      "department_id": 4,
      "code": "BA-ECON",
      "name": "B.A. in Economics & Quantitative FinTech",
      "level": "UG",
      "duration_years": 4,
      "total_semesters": 8,
      "total_credits": 120,
      "intake_capacity": 150,
      "cutoff_percentage": 3.65,
      "nep_2020_enabled": true,
      "cbcs_enabled": true
    }
  ],
  "scholarships": [
    {
      "id": 1,
      "name": "Presidential Academic Excellence Fellowship",
      "scheme_type": "Merit",
      "amount": 18500,
      "eligibility_criteria": "3.9+ Unweighted GPA or 1500+ SAT / 34+ ACT"
    },
    {
      "id": 2,
      "name": "Women in STEM Innovation Award",
      "scheme_type": "Merit & Leadership",
      "amount": 12000,
      "eligibility_criteria": "Incoming B.S. or M.S. scholars in Computer Science & Bioengineering"
    },
    {
      "id": 3,
      "name": "University Opportunity Need-Based Grant",
      "scheme_type": "Need-Based",
      "amount": 15000,
      "eligibility_criteria": "Demonstrated FAFSA financial need with 3.2+ GPA standing"
    }
  ],
  "campus_events": [
    {
      "id": 1,
      "title": "New England Collegiate AI & Civic-Tech Hackathon",
      "category": "Technical",
      "event_date": "2027-01-24",
      "venue": "Founder's Hall Auditorium, Cambridge",
      "description": "36-hour intercollegiate AI, climate, and civic-tech engineering sprint.",
      "status": "scheduled"
    },
    {
      "id": 2,
      "title": "Annual Commencement & Undergraduate Research Symposium",
      "category": "Academic",
      "event_date": "2027-02-14",
      "venue": "Charles River Quad",
      "description": "Honoring graduating scholars and NSF-funded research fellows.",
      "status": "scheduled"
    }
  ],
  "placement_drives": [
    {
      "id": 1,
      "job_title": "Software Development Engineer (New Grad)",
      "package_lpa": 112000,
      "eligibility_cgpa": 3.5,
      "drive_date": "2027-01-18",
      "location": "Boston, MA / Seattle, WA",
      "drive_type": "On-Campus",
      "status": "open"
    },
    {
      "id": 2,
      "job_title": "Investment Banking & FinTech Analyst",
      "package_lpa": 98500,
      "eligibility_cgpa": 3.4,
      "drive_date": "2027-01-27",
      "location": "New York, NY",
      "drive_type": "On-Campus",
      "status": "open"
    }
  ],
  "accreditations": [
    {
      "id": 1,
      "framework": "NECHE",
      "cycle_year": "2025-2035",
      "title": "Regional Institutional Accreditation",
      "score_or_value": "Full Accreditation",
      "status": "verified"
    },
    {
      "id": 2,
      "framework": "ABET",
      "cycle_year": "2026",
      "title": "Engineering & Computing Accreditation",
      "score_or_value": "Top 40 US Research",
      "status": "verified"
    }
  ]
};
