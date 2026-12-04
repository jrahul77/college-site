import type { CmsContent } from "./types";

export const APP_CONFIG = {
  slug: "college",
  brand: "thrumble.college",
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
    "label": "Undergraduate (UG) Admission Enquiry"
  },
  {
    "value": "pg_admission",
    "label": "Postgraduate (PG) Admission Enquiry"
  },
  {
    "value": "scholarship",
    "label": "Scholarship & Financial Aid"
  },
  {
    "value": "placement_partner",
    "label": "Corporate Recruiter / Placement Drive"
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
    "placeholder": "e.g., B.Tech CSE / BBA Honors / MBA"
  },
  {
    "key": "qualifying_score",
    "label": "12th / Graduation Score (%)",
    "placeholder": "e.g., 88.5% CBSE"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Submit Admission Enquiry",
    "desc": "Choose your NEP 2020 program and connect with our Admissions Cell directly."
  },
  {
    "step": "02",
    "title": "Merit & Scholarship Evaluation",
    "desc": "Eligibility verification, cutoff matching, and merit or need-based scholarship allocation."
  },
  {
    "step": "03",
    "title": "CBCS Enrollment & Campus Life",
    "desc": "Select multidisciplinary electives, hostel rooms, transport routes, and digital library cards."
  },
  {
    "step": "04",
    "title": "Research & Campus Placements",
    "desc": "Engage in faculty-guided research and interview with 150+ corporate placement recruiters."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": "thrumble.college",
  "tagline": "NEP 2020 Compliant Higher-Education & Campus ERP",
  "logo_text": "thrumble.college",
  "announcement_bar": "UG & PG Admissions 2026-27 Open \u2022 NAAC Accredited \u2022 NEP 2020 Multidisciplinary Credit System",
  "announcement_active": true,
  "hero_badge": "NAAC & NIRF Ready Campus \u2022 Live Higher-Ed ERP",
  "hero_title": "Shaping Future Scholars, Engineers & Leaders Across Campuses",
  "hero_subtitle": "Discover NEP 2020 multidisciplinary degree programs, academic departments, merit scholarships, campus placement drives, and research excellence \u2014 served live from thrumble.college ERP.",
  "hero_cta_text": "Apply for Admission Enquiry",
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
      "label": "NAAC Accreditation Grade",
      "value": "A+",
      "suffix": ""
    },
    {
      "label": "Campus Placement Offers",
      "value": "92",
      "suffix": "%"
    },
    {
      "label": "Research Publications",
      "value": "840",
      "suffix": "+"
    }
  ],
  "features_section_title": "A Connected Campus Ecosystem Built for Academic Excellence",
  "features_section_subtitle": "Unifying academics, examinations, library, hostels, research, and career placements on a single ERP backbone.",
  "features_json": [
    {
      "title": "NEP 2020 & CBCS Curricula",
      "description": "Choice-based credit programs across UG, PG, and diploma streams with transparent intake and cutoffs.",
      "icon": "book-marked",
      "badge": "Academics"
    },
    {
      "title": "Scholarships & Financial Aid",
      "description": "Merit, government, and need-based scholarship schemes seamlessly tracked from application to disbursal.",
      "icon": "award",
      "badge": "Aid"
    },
    {
      "title": "Training & Placement Cell",
      "description": "Active corporate recruitment drives, eligibility tracking, and career mentorship for graduating batches.",
      "icon": "briefcase",
      "badge": "Placements"
    },
    {
      "title": "Modern Hostels & Transport",
      "description": "Safe residential hostels, dining mess management, and GPS-monitored campus bus routes.",
      "icon": "building-2",
      "badge": "Campus Life"
    },
    {
      "title": "Digital Library & LMS",
      "description": "Extensive physical and digital volumes integrated with faculty notes, assignments, and exam schedules.",
      "icon": "library",
      "badge": "Resources"
    },
    {
      "title": "NAAC / NIRF Governance",
      "description": "Structured accreditation metrics, research tracking, grievance redressal, and verified QR certificates.",
      "icon": "shield-check",
      "badge": "Compliance"
    }
  ],
  "showcase_title": "Live Academic Programs, Departments & Campus Opportunities",
  "showcase_subtitle": "Connected in real time to our thrumble.college Laravel ERP \u2014 browse accredited courses, departments, scholarships, placement drives, and campus events.",
  "testimonials_json": [
    {
      "name": "Aarav Deshpande",
      "role": "B.Tech Final Year",
      "organization": "Computer Science & AI",
      "quote": "From CBCS elective registration to placement drive alerts and digital transcripts, campus life feels truly modern.",
      "rating": 5
    },
    {
      "name": "Dr. Sunita Krishnan",
      "role": "Head of Department",
      "organization": "School of Management",
      "quote": "Our faculty spend more time mentoring research scholars because attendance, grading, and NAAC data are unified.",
      "rating": 5
    },
    {
      "name": "Nikhil & Kavya Rao",
      "role": "Parents",
      "organization": "B.Sc Honors Batch",
      "quote": "The parent portal keeps us informed about semester progress, scholarships, and campus announcements effortlessly.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the degree programs and intake seats synced with college records?",
      "answer": "Yes. All departments, NEP 2020 / CBCS courses, scholarships, campus events, and placement drives load directly from thrumble.college ERP."
    },
    {
      "question": "How can prospective students submit an admission enquiry?",
      "answer": "Complete the Contact & Admission Enquiry form on our Contact page; your submission appears instantly in our Admissions Admin Panel."
    },
    {
      "question": "Do you offer hostel accommodation and merit scholarships?",
      "answer": "Yes, separate residential hostels and multiple merit/category scholarships are available \u2014 explore live scholarship schemes on our homepage."
    },
    {
      "question": "Are certificates and mark sheets digitally verifiable?",
      "answer": "All institutional certificates issued through thrumble.college feature tamper-proof QR verification codes."
    }
  ],
  "cta_banner_title": "Begin Your Higher-Education Journey With Us",
  "cta_banner_subtitle": "Connect with our Admissions Office for program eligibility, campus tours, and scholarship guidance.",
  "cta_banner_button_text": "Contact Admissions Office",
  "cta_banner_button_link": "/contact",
  "about_title": "About thrumble.college",
  "about_subtitle": "A premier higher-education institution committed to interdisciplinary scholarship, research, and holistic student growth.",
  "about_story": "Established with a vision to blend academic rigor with real-world readiness, thrumble.college operates vibrant multidisciplinary departments aligned with NEP 2020 and Choice-Based Credit System (CBCS) standards. Supported by our comprehensive institutional ERP, we deliver seamless admissions, outcome-based education, vibrant campus events, strong industry placements, and transparent governance for students, faculty, parents, and alumni.",
  "mission": "To nurture critical thinkers, ethical professionals, and innovators through accessible, research-led higher education.",
  "vision": "To stand among India's most respected multidisciplinary institutions recognized for academic quality, inclusivity, and global alumni impact.",
  "values_json": [
    {
      "title": "Academic Rigor",
      "description": "Outcome-based curricula, continuous assessment, and faculty-guided undergraduate research."
    },
    {
      "title": "Inclusive Opportunity",
      "description": "Generous scholarships, transparent admissions, and supportive campus mentorship."
    },
    {
      "title": "Institutional Integrity",
      "description": "Full compliance with UGC, AICTE, AISHE, and NAAC/NIRF quality benchmarks."
    }
  ],
  "team_json": [
    {
      "name": "Dr. Rajeshwar Iyer",
      "role": "Principal & Provost",
      "bio": "25+ years in higher-education leadership, curriculum reform, and NAAC accreditation."
    },
    {
      "name": "Prof. Ananya Chatterjee",
      "role": "Dean of Academics & Research",
      "bio": "Leads NEP 2020 multidisciplinary frameworks and funded faculty research grants."
    },
    {
      "name": "Prof. Deepak Malhotra",
      "role": "Director \u2014 Training & Placements",
      "bio": "Cultivates 150+ corporate partnerships for internships and campus hiring drives."
    }
  ],
  "contact_email": "admissions@thrumble-college.edu.in",
  "contact_phone": "+91 20 2765 4300",
  "contact_address": "Knowledge Park Campus, University Road, Pune, Maharashtra 411007",
  "business_hours": "Mon \u2013 Sat: 9:00 AM \u2013 5:30 PM IST",
  "map_embed_url": "",
  "privacy_policy_content": "## 1. Information We Collect\nthrumble.college collects personal and academic information submitted via admission enquiries, contact forms, scholarship applications, and campus event registrations, including applicant name, contact details, guardian details, and academic qualifications.\n\n## 2. Institutional Use of Data\nCollected information is used strictly for admission counselling, eligibility verification, scholarship assessment, statutory AISHE/UGC reporting, and official campus communication.\n\n## 3. Student & Parent Data Governance\nAcademic records, attendance logs, fee ledgers, and disciplinary or grievance records are safeguarded within our role-based ERP with strict administrative access controls.\n\n## 4. Third-Party Disclosures\nStudent data is never sold. Disclosures occur only to statutory education bodies, affiliating universities, or verified placement recruiters with student participation.\n\n## 5. Privacy Inquiries\nFor corrections or privacy inquiries, write to the Registrar's Office at admissions@thrumble-college.edu.in.",
  "terms_of_service_content": "## 1. Admission & Program Information\nCourse curricula, credit structures, intake capacities, and cutoffs published on this portal are fetched from our institutional ERP and remain subject to affiliating university and statutory council regulations.\n\n## 2. Scholarship Eligibility\nScholarship awards listed online are subject to document verification, attendance thresholds, and annual academic progression norms.\n\n## 3. Campus Portal Usage\nUsers accessing public inquiry forms agree to submit truthful information and refrain from automated abuse or unauthorized scraping.\n\n## 4. Academic Policies\nFormal enrollment is governed by the College Prospectus, Examination Ordinance, and Student Code of Conduct.\n\n## 5. Jurisdiction\nAll disputes are subject to the exclusive jurisdiction of courts in Pune, Maharashtra, under Indian law.",
  "footer_description": "NEP 2020 & CBCS compliant Higher-Education Institution powered by thrumble.college ERP.",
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
      "code": "CSE",
      "name": "Computer Science & Artificial Intelligence",
      "hod_name": "Dr. Vikram Joshi",
      "is_active": true
    },
    {
      "id": 2,
      "code": "MBA",
      "name": "School of Management & Finance",
      "hod_name": "Dr. Sunita Krishnan",
      "is_active": true
    },
    {
      "id": 3,
      "code": "BIO",
      "name": "Biotechnology & Life Sciences",
      "hod_name": "Prof. Meenakshi Rao",
      "is_active": true
    },
    {
      "id": 4,
      "code": "COM",
      "name": "Commerce, Economics & Public Policy",
      "hod_name": "Dr. Rajesh Kulkarni",
      "is_active": true
    }
  ],
  "courses": [
    {
      "id": 1,
      "department_id": 1,
      "code": "BTECH-CS",
      "name": "B.Tech in Computer Science & AI",
      "level": "UG",
      "duration_years": 4,
      "total_semesters": 8,
      "total_credits": 160,
      "intake_capacity": 180,
      "cutoff_percentage": 85.0,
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
      "total_credits": 96,
      "intake_capacity": 120,
      "cutoff_percentage": 75.0,
      "nep_2020_enabled": true,
      "cbcs_enabled": true
    },
    {
      "id": 3,
      "department_id": 3,
      "code": "BSC-BIO",
      "name": "B.Sc (Hons) Biotechnology & Genetics",
      "level": "UG",
      "duration_years": 4,
      "total_semesters": 8,
      "total_credits": 160,
      "intake_capacity": 90,
      "cutoff_percentage": 78.0,
      "nep_2020_enabled": true,
      "cbcs_enabled": true
    },
    {
      "id": 4,
      "department_id": 4,
      "code": "BCOM-H",
      "name": "B.Com (Hons) Accounting & FinTech",
      "level": "UG",
      "duration_years": 3,
      "total_semesters": 6,
      "total_credits": 120,
      "intake_capacity": 150,
      "cutoff_percentage": 72.0,
      "nep_2020_enabled": true,
      "cbcs_enabled": true
    }
  ],
  "scholarships": [
    {
      "id": 1,
      "name": "Chancellor's Academic Excellence Award",
      "scheme_type": "Merit",
      "amount": 75000,
      "eligibility_criteria": "92%+ in Class XII / Top 5% Entrance Rank"
    },
    {
      "id": 2,
      "name": "Women in STEM Innovation Grant",
      "scheme_type": "Diversity",
      "amount": 50000,
      "eligibility_criteria": "Female applicants enrolled in B.Tech / B.Sc STEM"
    },
    {
      "id": 3,
      "name": "National Means-Cum-Merit Support",
      "scheme_type": "Need-Based",
      "amount": 40000,
      "eligibility_criteria": "Family annual income below \u20b95 Lakhs & 75%+ marks"
    }
  ],
  "campus_events": [
    {
      "id": 1,
      "title": "National NEP 2020 Innovation Hackathon",
      "category": "Technical",
      "event_date": "2027-01-24",
      "venue": "Main Auditorium, Knowledge Park",
      "description": "36-hour inter-university AI and civic-tech sprint.",
      "status": "scheduled"
    },
    {
      "id": 2,
      "title": "Annual Convocation & Research Symposium",
      "category": "Academic",
      "event_date": "2027-02-14",
      "venue": "Heritage Lawn",
      "description": "Honoring graduating scholars and published research fellows.",
      "status": "scheduled"
    }
  ],
  "placement_drives": [
    {
      "id": 1,
      "job_title": "Graduate Software Engineer",
      "package_lpa": 14.5,
      "eligibility_cgpa": 7.5,
      "drive_date": "2027-01-18",
      "location": "Pune / Bengaluru",
      "drive_type": "On-Campus",
      "status": "open"
    },
    {
      "id": 2,
      "job_title": "Management Trainee \u2014 FinTech",
      "package_lpa": 11.2,
      "eligibility_cgpa": 7.0,
      "drive_date": "2027-01-27",
      "location": "Mumbai",
      "drive_type": "On-Campus",
      "status": "open"
    }
  ],
  "accreditations": [
    {
      "id": 1,
      "framework": "NAAC",
      "cycle_year": "2025-2030",
      "title": "Institutional Accreditation",
      "score_or_value": "Grade A+ (CGPA 3.48)",
      "status": "verified"
    },
    {
      "id": 2,
      "framework": "NIRF",
      "cycle_year": "2026",
      "title": "National Institutional Ranking",
      "score_or_value": "Top 75 Colleges",
      "status": "verified"
    }
  ]
};
