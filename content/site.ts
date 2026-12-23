/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE_CONFIG — single source of truth for the whole website.
 *
 *  The courses grid, filters, fees table, contact-form dropdown, footer,
 *  course pages, sitemap and JSON-LD are ALL generated from this file.
 *
 *  Anything in [SQUARE BRACKETS] is a placeholder: replace it before going live.
 *  `lib/validate-config.ts` checks this file during `next build` and stops the
 *  build with a clear message if something required is missing or malformed.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type CourseCategory = "basic" | "accounting" | "design" | "programming" | "typing";

export type CourseIcon =
  | "monitor"
  | "fileText"
  | "table"
  | "calculator"
  | "globe"
  | "code"
  | "palette"
  | "keyboard";

/** A photo: a full URL (testing) or a local file in /public, e.g. "/photos/lab.jpg". */
export interface Photo {
  src: string;
  alt: string;
}

export interface Course {
  /** URL part: /courses/{slug}. Lowercase, hyphens only. */
  slug: string;
  name: string;
  category: CourseCategory;
  duration: string;
  fee: string;
  feeNote: string;
  batches: string[];
  /** 1–2 lines, shown on cards. */
  short: string;
  /** 100–150 words, UNIQUE per course (important for SEO). */
  long: string;
  syllabus: string[];
  careerOptions: string[];
  icon: CourseIcon;
  /** Cover photo for cards and the course page. */
  image: string;
  /** Software / tools taught — shown as chips. */
  tools: string[];
  /** Shows a "Bestseller" badge. */
  bestseller?: boolean;
  /** 4 short highlights for the course page "What makes it special" cards. */
  highlights: { title: string; text: string }[];
}

export interface Trainer {
  name: string;
  role: string;
  experience: string;
  photo: string;
}

export interface CategoryInfo {
  id: CourseCategory;
  label: string;
  blurb: string;
  icon: CourseIcon;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface Testimonial {
  name: string;
  course: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Optional square photo of the student (use only with their permission). */
  photo?: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface GalleryItem {
  label: string;
  alt: string;
  /** Optional. Put photos in /public/gallery and set e.g. "/gallery/lab-1.jpg".
   *  Without src a branded gradient placeholder is shown. */
  src?: string;
  /** Required with src: the real pixel size of the photo (prevents layout shift). */
  width?: number;
  height?: number;
  /** Optional tiny base64 preview → enables next/image placeholder="blur". */
  blurDataURL?: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  /** Full site URL, no trailing slash. */
  siteUrl: string;
  /** City / area used in page titles and course H1s, e.g. "Tally Course in Janakpuri, Delhi". */
  seoCity: string;
  description: string;
  admissionsMonth: string;
  phoneDisplay: string;
  /** Used in tel: links — digits with + only. */
  phoneTel: string;
  /** WhatsApp number: digits only, 12 digits starting with 91. */
  whatsapp: string;
  email: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  geo: { lat: number; lng: number };
  timings: string;
  /** schema.org openingHoursSpecification source. */
  openingHours: { days: string[]; opens: string; closes: string }[];
  mapEmbedUrl: string;
  mapLink: string;
  social: { label: "Facebook" | "Instagram" | "YouTube"; href: string }[];
  foundedYear: string;
  about: string;
  /** Big photos used around the site. */
  photos: { hero: Photo; about: Photo; cta: Photo; visit: Photo };
  /** Thin announcement bar at the very top of every page. */
  announcement: { text: string; linkLabel: string };
  categories: CategoryInfo[];
  /** Trainers / mentors. Placeholders — replace with your real team (with permission). */
  trainers: Trainer[];
  founder: { name: string; title: string; photo: string; message: string[] };
  stats: Stat[];
  courses: Course[];
  testimonials: Testimonial[];
  faqs: Faq[];
  gallery: GalleryItem[];
}

/*
 * ── TEST PHOTOS ────────────────────────────────────────────────────────────
 * All photos below are free stock photos from Unsplash (unsplash.com/license),
 * used only for testing the design. Replace them with real photos of YOUR
 * institute before going live:
 *   1. Put compressed JPG/WebP files (< 200 KB) in /public/photos/
 *   2. Change the value to the local path, e.g.  hero: { src: "/photos/hero.jpg", ... }
 * Local photos are optimised automatically by next/image.
 */
const unsplash = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=80`;

export const SITE_CONFIG: SiteConfig = {
  name: "Mongia Computer Institute",
  shortName: "Mongia Computers",
  // Brand tagline — intentionally kept in Hinglish.
  tagline: "Computer Seekho, Career Banao",

  // [DOMAIN] — replace with your real domain, e.g. "https://www.mongiacomputer.in".
  // Used for canonical URLs, sitemap, Open Graph and JSON-LD.
  siteUrl: "https://www.example.com",

  seoCity: "Janakpuri, Delhi",
  description:
    "Trusted computer institute in Janakpuri, Delhi. Basic Computer, Tally Prime + GST, Advanced Excel, Python, Web Design and Typing — practical classes, affordable fees.",

  // [MONTH] — update every admission cycle.
  admissionsMonth: "January 2027",

  phoneDisplay: "+91 92111 15755",
  phoneTel: "+919211115755",
  whatsapp: "919211115755",
  email: "[EMAIL]@gmail.com", // [EMAIL] — replace

  address: {
    street: "S-27, 40 Feet Road, Chanakya Place, near C-1",
    locality: "Janakpuri",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110059",
    country: "IN",
  },

  // [GEO] — approximate. Open Google Maps, right-click your pin, copy exact lat/lng.
  geo: { lat: 28.6196, lng: 77.0845 },

  timings: "Mon–Sat, 8 AM – 8 PM",
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
  ],

  // [MAP] — For the exact pin: Google Maps → Share → Embed a map → copy the src="" URL.
  mapEmbedUrl:
    "https://www.google.com/maps?q=Mongia+Computer+Institute,+S-27+Chanakya+Place,+Janakpuri,+New+Delhi+110059&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Mongia+Computer+Institute+S-27+Chanakya+Place+Janakpuri+New+Delhi+110059",

  // [SOCIAL] — replace with your real page links (or remove the ones you don't use).
  social: [
    { label: "Facebook", href: "https://www.facebook.com/[PAGE]" },
    { label: "Instagram", href: "https://www.instagram.com/[HANDLE]" },
    { label: "YouTube", href: "https://www.youtube.com/@[CHANNEL]" },
  ],

  foundedYear: "[YEAR]", // [YEAR] — e.g. "2008"

  about:
    "Mongia Computer Institute in Janakpuri offers hands-on computer training for students, homemakers and working professionals. Our approach is simple: every student practises on their own computer, understands the concept and becomes job-ready. With small batches, experienced trainers and a friendly environment, we teach everything from basic computer skills to Tally, Excel, Python and Web Design in easy, simple language.",

  photos: {
    hero: { src: unsplash("1778489769184-45868633c527", 1200, 1400), alt: "Trainer guiding students on computers in a classroom" },
    about: { src: unsplash("1569653402334-2e98fbaa80ee", 1200, 900), alt: "Students working on computers in a bright computer lab" },
    cta: { src: unsplash("1519389950473-47ba0277781c", 1600, 900), alt: "" }, // decorative background
    visit: { src: unsplash("1531482615713-2afd69097998", 1200, 750), alt: "A trainer and a student working together at a computer" },
  },

  announcement: { text: "Admissions open — new batch starts January 2027", linkLabel: "Book a free demo" },

  categories: [
    { id: "basic", label: "Basic Computer & Office", blurb: "Start from zero: Windows, MS Office, internet and CCC.", icon: "monitor" },
    { id: "accounting", label: "Accounting & Excel", blurb: "Tally Prime, GST and Advanced Excel for office jobs.", icon: "calculator" },
    { id: "design", label: "Web & Graphic Design", blurb: "Websites, logos, posters and social media design.", icon: "palette" },
    { id: "programming", label: "Programming", blurb: "Python, logic building and automation projects.", icon: "code" },
    { id: "typing", label: "Hindi & English Typing", blurb: "Speed and accuracy for Govt. exam typing tests.", icon: "keyboard" },
  ],

  // [TRAINERS] — placeholders with stock photos. Replace with your real team (with permission).
  trainers: [
    { name: "[Trainer Name]", role: "Tally & GST Trainer", experience: "[12]+ years", photo: unsplash("1598096969068-7f52cac10c83", 400, 400) + "&crop=faces" },
    { name: "[Trainer Name]", role: "Excel & MS Office Trainer", experience: "[8]+ years", photo: unsplash("1517487313006-d80558d7a5cb", 400, 400) + "&crop=faces" },
    { name: "[Trainer Name]", role: "Web Design & Python Trainer", experience: "[6]+ years", photo: unsplash("1513258496099-48168024aec0", 400, 400) + "&crop=faces" },
    { name: "[Trainer Name]", role: "Graphic Design Trainer", experience: "[7]+ years", photo: unsplash("1604177091072-b7b677a077f6", 400, 400) + "&crop=faces" },
  ],

  // [FOUNDER] — replace name, photo and message.
  founder: {
    name: "[Founder Name]",
    title: "Founder & Director",
    photo: unsplash("1637589308599-3478cc55510d", 700, 800) + "&crop=faces",
    message: [
      "When we started Mongia Computer Institute, our goal was simple: make computer skills easy for everyone in Janakpuri — students, homemakers and working people alike.",
      "We believe you learn a computer by using it, not by reading about it. That is why every student gets their own computer, a small batch and a trainer who has time for their questions.",
      "Come for a free demo class, see our lab and meet our trainers. We would love to be part of your career journey.",
    ],
  },

  // Use only if true — misleading claims can cause legal and trust issues.
  stats: [
    { label: "Students Trained", value: 500, suffix: "+" }, // [500]
    { label: "Courses", value: 8, suffix: "" },
    { label: "Years Experience", value: 10, suffix: "+" }, // [10]
    { label: "Practical Training", value: 100, suffix: "%" },
  ],

  // Fees in [BRACKETS] are placeholders — replace with your real fees.
  courses: [
    {
      slug: "basic-computer-ccc",
      name: "Basic Computer (CCC Level)",
      category: "basic",
      duration: "3 Months",
      fee: "₹[3,500]",
      feeNote: "Installments available",
      batches: ["Morning", "Evening", "Weekend"],
      short: "Learn computers from zero — Windows, typing basics, internet, email and UPI.",
      long: "If you have never used a computer before, this course is made for you. We start with holding the mouse and understanding the keyboard, then move on to managing files and folders in Windows, writing letters in MS Word, making simple lists in Excel and creating basic PowerPoint slides. You also practise safe browsing, setting up Gmail, filling online forms, using DigiLocker and UPI, and spotting online fraud. The syllabus follows the NIELIT CCC exam pattern, so after the course you can prepare for the CCC exam with confidence. It is our most popular starting point for students, senior citizens and homemakers — every learner gets their own computer in class, and doubts are cleared on the spot.",
      syllabus: [
        "Computer parts and Windows basics",
        "Files, folders and shortcuts",
        "MS Word — letters, applications, resume",
        "MS Excel — basic sheets and formulas",
        "PowerPoint — simple presentations",
        "Internet, Gmail and online forms",
        "UPI, DigiLocker and cyber safety",
        "CCC exam pattern practice",
      ],
      careerOptions: ["Office Assistant", "Data Entry Operator", "Receptionist", "CCC Exam (Govt. job eligibility)"],
      icon: "monitor",
      image: unsplash("1516321318423-f06f85e504b3", 900, 600),
      tools: ["Windows", "MS Word", "MS Excel", "PowerPoint", "Gmail", "UPI & DigiLocker"],
      bestseller: true,
      highlights: [
        { title: "Zero to confident", text: "Built for first-time users — we start with the mouse and keyboard." },
        { title: "CCC exam ready", text: "Syllabus follows the NIELIT CCC pattern with practice tests." },
        { title: "Daily-life skills", text: "Online forms, UPI, DigiLocker and staying safe from fraud." },
        { title: "Patient trainers", text: "Ideal for students, homemakers and senior citizens." },
      ],
    },
    {
      slug: "ms-office",
      name: "MS Office",
      category: "basic",
      duration: "2 Months",
      fee: "₹[3,000]",
      feeNote: "Installments available",
      batches: ["Morning", "Evening", "Weekend"],
      short: "Word, Excel, PowerPoint and Outlook — handle everyday office work fast and professionally.",
      long: "Every office runs on Word, Excel and PowerPoint, and these are the first skills an interviewer checks. In this course you will learn to format professional documents, use mail merge to create a hundred letters at once, build salary sheets and attendance registers in Excel, and design clean, impressive presentations in PowerPoint. Outlook and Google Workspace basics are covered too, so you can manage email, calendars and file sharing with ease. After each topic you complete a real office-style assignment — a quotation, an invoice or a monthly report — which also builds your portfolio. It delivers quick results for college students and anyone looking to switch jobs.",
      syllabus: [
        "MS Word — formatting, tables, mail merge",
        "MS Excel — formulas, charts, printing",
        "PowerPoint — design, animation, presenting",
        "Outlook and Google Workspace basics",
        "Office shortcuts for speed",
        "Real office assignments (invoice, report)",
      ],
      careerOptions: ["Office Executive", "Back Office Assistant", "Admin Assistant", "Front Desk Executive"],
      icon: "fileText",
      image: unsplash("1454165804606-c3d57bc86b40", 900, 600),
      tools: ["MS Word", "MS Excel", "PowerPoint", "Outlook", "Google Docs", "Google Sheets"],
      highlights: [
        { title: "Office-ready in 2 months", text: "The exact Word, Excel and PowerPoint skills offices expect." },
        { title: "Real assignments", text: "Quotations, invoices and reports for your portfolio." },
        { title: "Mail merge & shortcuts", text: "Do hours of work in minutes." },
        { title: "Google Workspace too", text: "Docs, Sheets and Drive basics included." },
      ],
    },
    {
      slug: "advanced-excel",
      name: "Advanced Excel",
      category: "accounting",
      duration: "1.5 Months",
      fee: "₹[4,000]",
      feeNote: "Weekend batch for working professionals",
      batches: ["Evening", "Weekend"],
      short: "VLOOKUP, XLOOKUP, Pivot Tables, dashboards and MIS reporting — become a data pro.",
      long: "Many people know Excel, but few can analyse data properly and turn it into a clear report — and that is the skill that earns a better salary. In this course you practise IF, SUMIFS, COUNTIFS, VLOOKUP, XLOOKUP and INDEX-MATCH on real company data. With Pivot Tables, Slicers, Conditional Formatting, Data Validation and charts, you will build an interactive MIS dashboard that shows a manager everything at a glance. You will also learn to clean messy data with Power Query and automate repetitive work with basic Macros. For people in accounts, HR, sales and operations, this course can open the door to a promotion or a better job.",
      syllabus: [
        "Logical and lookup formulas (IF, XLOOKUP, INDEX-MATCH)",
        "SUMIFS, COUNTIFS and text/date functions",
        "Pivot Tables and Slicers",
        "Charts and MIS dashboards",
        "Data Validation and Conditional Formatting",
        "Data cleaning with Power Query",
        "Basic Macros (automation)",
      ],
      careerOptions: ["MIS Executive", "Data Analyst (entry level)", "Accounts Executive", "HR / Sales Coordinator"],
      icon: "table",
      image: unsplash("1781246435700-afec19012b45", 900, 600),
      tools: ["MS Excel", "Pivot Tables", "XLOOKUP", "Power Query", "Charts", "Macros"],
      bestseller: true,
      highlights: [
        { title: "Work on real data", text: "Practise every formula on real company-style datasets." },
        { title: "Build an MIS dashboard", text: "Interactive dashboards with Pivot Tables and Slicers." },
        { title: "Automate the boring stuff", text: "Power Query and basic Macros." },
        { title: "Weekend batch", text: "Designed around working professionals." },
      ],
    },
    {
      slug: "tally-prime-gst",
      name: "Tally Prime + GST",
      category: "accounting",
      duration: "3 Months",
      fee: "₹[6,000]",
      feeNote: "Installments available",
      batches: ["Morning", "Evening", "Weekend"],
      short: "Accounting, inventory, GST billing and returns in Tally Prime — with practical entries.",
      long: "Every shop, trader and company needs an accountant who can handle both Tally and GST. We first explain the basics of accounting — debit, credit, ledgers and vouchers — in simple language, then create a company in Tally Prime and practise purchase, sales, payment, receipt and journal entries. Inventory management, stock groups, godowns, cost centres and payroll are taught hands-on. The GST module is the highlight: making GST invoices, understanding input tax credit, preparing data for GSTR-1 and GSTR-3B, and the basics of e-way bills. At the end, you complete a full year of books for a business, so you can speak from real experience in interviews.",
      syllabus: [
        "Accounting basics — ledgers, vouchers, Golden Rules",
        "Tally Prime — company creation and masters",
        "Purchase, sales, payment and receipt entries",
        "Inventory, godowns and stock reports",
        "GST invoices, ITC and GST reports",
        "GSTR-1 and GSTR-3B data preparation",
        "Payroll and TDS basics",
        "Balance Sheet and P&L analysis",
      ],
      careerOptions: ["Accountant", "Tally Operator", "GST Assistant", "Billing Executive", "Your own bookkeeping work"],
      icon: "calculator",
      image: unsplash("1709880945165-d2208c6ad2ec", 900, 600),
      tools: ["Tally Prime", "GST Portal", "E-way Bill", "MS Excel", "Payroll", "TDS"],
      bestseller: true,
      highlights: [
        { title: "100% practical entries", text: "Every voucher type practised in Tally Prime." },
        { title: "GST from invoice to return", text: "GST invoices, ITC, GSTR-1 and GSTR-3B data." },
        { title: "Full-year project", text: "Complete a full year of books for a business." },
        { title: "Job-focused", text: "Skills accountants and CA offices hire for." },
      ],
    },
    {
      slug: "web-designing",
      name: "Web Designing",
      category: "design",
      duration: "4 Months",
      fee: "₹[9,000]",
      feeNote: "Installments available",
      batches: ["Evening", "Weekend"],
      short: "Build your own responsive websites with HTML, CSS and JavaScript.",
      long: "Every business needs a website today, and demand for web designers keeps growing. This course takes you from a blank page to a complete responsive website. You start with HTML structure and CSS styling, then use Flexbox, Grid and media queries to create layouts that look great on mobiles, tablets and laptops. JavaScript brings buttons, menus, sliders and forms to life. The syllabus also covers an introduction to Tailwind CSS and Bootstrap, reading designs in Figma, putting a website live on a domain and hosting, and basic SEO. By the end you will have a portfolio of 3–4 live projects that helps with both freelancing and jobs.",
      syllabus: [
        "HTML5 — structure and semantic tags",
        "CSS3 — styling, Flexbox, Grid",
        "Responsive design and media queries",
        "JavaScript basics and the DOM",
        "Introduction to Tailwind CSS / Bootstrap",
        "From Figma design to website",
        "Domain, hosting and going live",
        "Portfolio projects (3–4 websites)",
      ],
      careerOptions: ["Web Designer", "Front-end Developer (junior)", "Freelancer", "WordPress / Website Executive"],
      icon: "globe",
      image: unsplash("1542831371-29b0f74f9713", 900, 600),
      tools: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Bootstrap", "Figma"],
      bestseller: true,
      highlights: [
        { title: "Build 3–4 live websites", text: "Finish with a real portfolio you can show clients." },
        { title: "Mobile-first design", text: "Layouts that look great on every screen." },
        { title: "Go live yourself", text: "Domain, hosting and basic SEO covered." },
        { title: "Freelance-ready", text: "Skills to take on your first paid project." },
      ],
    },
    {
      slug: "python-programming",
      name: "Python Programming",
      category: "programming",
      duration: "3 Months",
      fee: "₹[8,000]",
      feeNote: "Best for Class 11–12 and college students",
      batches: ["Evening", "Weekend"],
      short: "Start programming with Python — logic building, projects and automation.",
      long: "Python is the world's easiest and most widely used programming language — in data science, AI, automation and web development. This course is for students who have never written code before. We begin building logic with variables, conditions and loops, then move to functions, lists, dictionaries and file handling. Object-oriented programming is explained with everyday examples. Every week you write small programs, and at the end you build mini projects such as a quiz game, a student record system and an Excel automation script. CBSE Class 11–12 Computer Science and BCA/B.Tech students benefit directly in their own syllabus, and it opens the path towards AI and data science.",
      syllabus: [
        "Python setup and basic syntax",
        "Conditions, loops and logic building",
        "Functions and modules",
        "Lists, tuples, dictionaries, sets",
        "File handling and error handling",
        "OOP — classes and objects",
        "Excel / file automation basics",
        "Mini projects",
      ],
      careerOptions: ["Python Developer (junior)", "Automation / Scripting", "A start in Data Science", "College projects and internships"],
      icon: "code",
      image: unsplash("1515879218367-8466d910aaa4", 900, 600),
      tools: ["Python 3", "VS Code", "Jupyter", "OpenPyXL", "Git basics"],
      highlights: [
        { title: "No coding background needed", text: "Logic building from the very first class." },
        { title: "Weekly mini programs", text: "Practise small programs every week." },
        { title: "Real projects", text: "Quiz game, student records and Excel automation." },
        { title: "Great for Class 11–12 & BCA", text: "Directly helps your school or college syllabus." },
      ],
    },
    {
      slug: "graphic-design",
      name: "Graphic Design",
      category: "design",
      duration: "3 Months",
      fee: "₹[8,500]",
      feeNote: "Installments available",
      batches: ["Morning", "Evening", "Weekend"],
      short: "Posters, logos and social media designs with Photoshop, CorelDRAW, Illustrator and Canva.",
      long: "Social media, printing presses and advertising agencies all need good graphic designers. In this course you learn the core principles of design — colour, typography, layout and balance — and then photo editing, retouching and manipulation in Adobe Photoshop. With CorelDRAW and Illustrator you create logos, visiting cards, brochures, banners and flex designs that are ready for print. You will also learn to make quick social media posts and reel covers in Canva. After every module you get a real client-style brief, so your Behance-ready portfolio keeps growing. For creative students, shop owners and freelancers, this course can become a direct source of income.",
      syllabus: [
        "Design principles — colour, typography, layout",
        "Adobe Photoshop — editing and manipulation",
        "CorelDRAW — print designs",
        "Adobe Illustrator — logos and vector art",
        "Canva — social media designs",
        "Print-ready files and export settings",
        "Portfolio projects",
      ],
      careerOptions: ["Graphic Designer", "Social Media Designer", "DTP Operator", "Printing Press Designer", "Freelancer"],
      icon: "palette",
      image: unsplash("1572044162444-ad60f128bdea", 900, 600),
      tools: ["Photoshop", "CorelDRAW", "Illustrator", "Canva"],
      highlights: [
        { title: "Client-style briefs", text: "Every module ends with a real design brief." },
        { title: "Print-ready files", text: "Visiting cards, brochures and flex designs." },
        { title: "Social media designs", text: "Fast posts and reel covers in Canva." },
        { title: "Portfolio you can share", text: "A Behance-ready portfolio by the end." },
      ],
    },
    {
      slug: "hindi-english-typing",
      name: "Hindi / English Typing",
      category: "typing",
      duration: "2 Months",
      fee: "₹[2,000]",
      feeNote: "For Govt. exam typing tests",
      batches: ["Morning", "Evening", "Weekend"],
      short: "Hindi (Mangal / Krutidev) and English typing — with both speed and accuracy.",
      long: "Many government jobs, including SSC, court and DSSSB posts, require you to pass a typing test, and private offices also prefer fast typists. This course starts from the home row and builds the habit of correct finger placement, so you can type without looking at the keyboard. The target is 35+ WPM in English and 30+ WPM in Hindi on both the Mangal (Inscript) and Krutidev layouts. You practise daily timed tests, analyse your mistakes and type exam-style passages. Hindi typing in Word, Unicode conversion and official letter formats are also covered. It is a short course, but a big step in your government exam preparation.",
      syllabus: [
        "Correct posture and finger placement",
        "English typing — speed and accuracy",
        "Hindi Inscript (Mangal) layout",
        "Krutidev layout",
        "Timed tests and error analysis",
        "Govt. exam pattern practice (SSC, DSSSB)",
      ],
      careerOptions: ["Typist / Steno (Govt. exams)", "Data Entry Operator", "Court / Office Typist", "Hindi Content Typist"],
      icon: "keyboard",
      image: unsplash("1571171637578-41bc2dd41cd2", 900, 600),
      tools: ["English Typing", "Mangal (Inscript)", "Krutidev", "Unicode", "MS Word"],
      highlights: [
        { title: "Exam-focused", text: "Passages and timing like SSC, DSSSB and court tests." },
        { title: "Daily timed tests", text: "Track speed and accuracy every day." },
        { title: "Hindi + English", text: "Mangal and Krutidev layouts both covered." },
        { title: "Short & effective", text: "Big results in just 2 months." },
      ],
    },
  ],

  // Replace with real student reviews (with permission).
  testimonials: [
    {
      name: "[Student Name]",
      course: "Tally Prime + GST",
      text: "Tally entries felt really confusing at first, but the practical classes made everything clear. I now work at a CA office.",
      rating: 5,
      photo: unsplash("1517487313006-d80558d7a5cb", 160, 160) + "&crop=faces", // test photo — replace or remove
    },
    {
      name: "[Student Name]",
      course: "Basic Computer (CCC Level)",
      text: "I learned computers at 45. Sir taught with so much patience — now I pay my bills online myself.",
      rating: 5,
      photo: unsplash("1513258496099-48168024aec0", 160, 160) + "&crop=faces", // test photo — replace or remove
    },
    {
      name: "[Student Name]",
      course: "Advanced Excel",
      text: "The weekend batch is perfect for working people like me. After learning Pivot Tables and dashboards, my reporting time at work is cut in half.",
      rating: 5,
      photo: unsplash("1571260899304-425eee4c7efc", 160, 160) + "&crop=faces", // test photo — replace or remove
    },
    {
      name: "[Student Name]",
      course: "Web Designing",
      text: "By the end of the course I had 3 websites live. I showed my portfolio and got my first freelance project.",
      rating: 5,
      photo: unsplash("1637589308599-3478cc55510d", 160, 160) + "&crop=faces", // test photo — replace or remove
    },
    {
      name: "[Student Name]",
      course: "Hindi / English Typing",
      text: "I practised both Krutidev and Mangal here. The daily timed tests improved my speed very quickly.",
      rating: 5,
      photo: unsplash("1765506255227-2feaa9bd58ec", 160, 160) + "&crop=faces", // test photo — replace or remove
    },
  ],

  faqs: [
    {
      q: "Do I need to know computers before joining?",
      a: "Not at all. The Basic Computer course starts from zero. For other courses, we first check your level and suggest the right course.",
    },
    {
      q: "How do I book a free demo class?",
      a: "Fill in the form on the Contact page or call/WhatsApp us. We will fix a free demo class at a time that suits you — no charge, no pressure.",
    },
    {
      q: "What are the batch timings?",
      a: "The institute is open Mon–Sat, 8 AM to 8 PM. Morning, Evening and Weekend batches are available, so both students and working people can join easily.",
    },
    {
      q: "Will I get a certificate after the course?",
      a: "Yes. On successfully completing the course and clearing the final test, you receive the institute's certificate. [Add certification/recognition details here — use only if true.]",
    },
    {
      q: "Can I pay the fees in installments?",
      a: "Yes, most courses have an installment option. Call or WhatsApp us for the latest fees and offers.",
    },
    {
      q: "How many students are there in a batch?",
      a: "We keep batches small and every student gets a separate computer for practicals, so the trainer can give attention to everyone.",
    },
    {
      q: "Do you help with jobs or placement?",
      a: "We guide you with resume writing, interview preparation and information about job openings. No honest institute can guarantee a job, but we help in every way we can.",
    },
    {
      q: "What if I miss a class?",
      a: "If you let us know in advance, we arrange extra practice time for the missed topic or adjust the class in another batch.",
    },
  ],

  // Add real photos: put compressed JPG/WebP (< 200 KB) in /public/gallery and set src, width, height.
  gallery: [
    { label: "Computer Lab", alt: "Students working at computers in a bright computer lab", src: unsplash("1719159381981-1327b22aff9b", 900, 1125), width: 900, height: 1125 },
    { label: "Practical Class", alt: "A trainer guiding students during a practical class", src: unsplash("1778489769184-45868633c527", 900, 900), width: 900, height: 900 },
    { label: "Tally Batch", alt: "A student working on accounts with a calculator and laptop", src: unsplash("1772588627327-1eeddcf73c11", 900, 675), width: 900, height: 675 },
    { label: "Certificate Day", alt: "A student holding a graduation cap after completing a course", src: unsplash("1495995424756-6a5a3f9e7543", 900, 1200), width: 900, height: 1200 },
    { label: "Lab Setup", alt: "A room filled with computer monitors ready for class", src: unsplash("1643199187247-b3b6009bf0bb", 900, 900), width: 900, height: 900 },
    { label: "Group Learning", alt: "Students learning together in a classroom", src: unsplash("1758270704763-22072a90d3b6", 900, 675), width: 900, height: 675 },
    { label: "Coding Practice", alt: "A laptop screen showing colourful code", src: unsplash("1607799279861-4dd421887fb3", 900, 1125), width: 900, height: 1125 },
    { label: "Design Class", alt: "A student using a drawing tablet with colour swatches", src: unsplash("1572044162444-ad60f128bdea", 900, 675), width: 900, height: 675 },
  ],
};

/** Category labels used by the filter tabs on /courses. */
export const CATEGORY_TABS: { id: "all" | CourseCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "basic", label: "Basic" },
  { id: "accounting", label: "Accounting" },
  { id: "design", label: "Design" },
  { id: "programming", label: "Programming" },
  { id: "typing", label: "Typing" },
];
