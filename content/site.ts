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
  stats: Stat[];
  courses: Course[];
  testimonials: Testimonial[];
  faqs: Faq[];
  gallery: GalleryItem[];
}

export const SITE_CONFIG: SiteConfig = {
  name: "Mongia Computer Institute",
  shortName: "Mongia Computers",
  tagline: "Computer Seekho, Career Banao",

  // [DOMAIN] — replace with your real domain, e.g. "https://www.mongiacomputer.in".
  // Used for canonical URLs, sitemap, Open Graph and JSON-LD.
  siteUrl: "https://www.example.com",

  seoCity: "Janakpuri, Delhi",
  description:
    "Janakpuri, Delhi ka trusted computer institute. Basic Computer, Tally Prime + GST, Advanced Excel, Python, Web Design aur Typing — practical classes, affordable fees.",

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
    "Mongia Computer Institute Janakpuri mein students, housewives aur working professionals ko practical computer training deta hai. Hamara focus simple hai — har student apne haath se kaam kare, concept samjhe aur job-ready bane. Chhote batches, experienced trainers aur friendly mahaul ke saath hum basic computer se lekar Tally, Excel, Python aur Web Designing tak sab kuch aasaan Hinglish mein sikhate hain.",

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
      short: "Computer bilkul zero se seekhein — Windows, typing basics, internet, email aur UPI.",
      long: "Agar aapne kabhi computer chalaya hi nahi hai, toh yeh course aapke liye bana hai. Hum mouse pakadne aur keyboard samajhne se shuru karte hain, phir Windows ki files-folders, MS Word mein letter likhna, Excel mein simple list banana aur PowerPoint ki basic slides tak le jaate hain. Internet par safe browsing, Gmail account, online forms bharna, DigiLocker, UPI aur online fraud se bachne ke tareeke bhi practically sikhaye jaate hain. Syllabus NIELIT CCC exam ke pattern par based hai, isliye course ke baad aap CCC exam ki taiyari bhi confidence se kar sakte hain. Students, senior citizens aur gharelu mahilaon ke liye yeh sabse popular starting point hai — har class mein ek student ko ek computer milta hai, aur doubts turant clear kiye jaate hain.",
      syllabus: [
        "Computer ke parts aur Windows basics",
        "Files, folders aur shortcuts",
        "MS Word — letter, application, resume",
        "MS Excel — basic sheets aur formulas",
        "PowerPoint — simple presentation",
        "Internet, Gmail aur online forms",
        "UPI, DigiLocker aur cyber safety",
        "CCC exam pattern practice",
      ],
      careerOptions: ["Office Assistant", "Data Entry Operator", "Receptionist", "CCC Exam (Govt. job eligibility)"],
      icon: "monitor",
    },
    {
      slug: "ms-office",
      name: "MS Office",
      category: "basic",
      duration: "2 Months",
      fee: "₹[3,000]",
      feeNote: "Installments available",
      batches: ["Morning", "Evening", "Weekend"],
      short: "Word, Excel, PowerPoint aur Outlook — office ka har daily kaam fast aur professional.",
      long: "Har office mein roz Word, Excel aur PowerPoint ka kaam hota hai, aur yahi skill interview mein sabse pehle check hoti hai. Is course mein aap professional documents format karna, tables aur mail merge se ek saath sau letters banana, Excel mein salary sheet aur attendance register tayyar karna, aur PowerPoint mein clean, impressive presentation banana seekhenge. Outlook aur Google Workspace ki basics bhi cover hoti hain taaki aap email, calendar aur file sharing aaram se sambhal sakein. Har topic ke baad ek real office-jaisa assignment milta hai — jaise quotation, invoice ya monthly report — jisse aapka portfolio bhi ban jaata hai. College students aur job switch karne wale logon ke liye yeh course jaldi result deta hai.",
      syllabus: [
        "MS Word — formatting, tables, mail merge",
        "MS Excel — formulas, charts, printing",
        "PowerPoint — design, animation, presenting",
        "Outlook aur Google Workspace basics",
        "Office shortcuts for speed",
        "Real office assignments (invoice, report)",
      ],
      careerOptions: ["Office Executive", "Back Office Assistant", "Admin Assistant", "Front Desk Executive"],
      icon: "fileText",
    },
    {
      slug: "advanced-excel",
      name: "Advanced Excel",
      category: "accounting",
      duration: "1.5 Months",
      fee: "₹[4,000]",
      feeNote: "Working professionals ke liye weekend batch",
      batches: ["Evening", "Weekend"],
      short: "VLOOKUP, XLOOKUP, Pivot Tables, Dashboards aur MIS reporting — data ka master baniye.",
      long: "Excel jaanne wale bahut hain, lekin data ko sahi tareeke se analyse karke report banana kam log jaante hain — aur isi skill ki salary zyada milti hai. Is course mein hum IF, SUMIFS, COUNTIFS, VLOOKUP, XLOOKUP, INDEX-MATCH jaise formulas ko real company data par practice karwate hain. Pivot Tables, Slicers, Conditional Formatting, Data Validation aur charts se aap ek interactive MIS dashboard banana seekhenge jo manager ko ek nazar mein sab dikha de. Power Query se messy data saaf karna aur basic Macros se repetitive kaam automate karna bhi sikhaya jaata hai. Accounts, HR, sales aur operations mein kaam karne walon ke liye yeh course seedha promotion aur better job ka raasta khol sakta hai.",
      syllabus: [
        "Logical aur lookup formulas (IF, XLOOKUP, INDEX-MATCH)",
        "SUMIFS, COUNTIFS aur text/date functions",
        "Pivot Tables aur Slicers",
        "Charts aur MIS Dashboard",
        "Data Validation aur Conditional Formatting",
        "Power Query se data cleaning",
        "Basic Macros (automation)",
      ],
      careerOptions: ["MIS Executive", "Data Analyst (entry level)", "Accounts Executive", "HR / Sales Coordinator"],
      icon: "table",
    },
    {
      slug: "tally-prime-gst",
      name: "Tally Prime + GST",
      category: "accounting",
      duration: "3 Months",
      fee: "₹[6,000]",
      feeNote: "Installments available",
      batches: ["Morning", "Evening", "Weekend"],
      short: "Tally Prime mein accounting, inventory, GST billing aur returns — practical entries ke saath.",
      long: "Har dukaan, trader aur company ko ek aisa accountant chahiye jo Tally aur GST dono sambhal sake. Is course mein hum accounting ke basic rules — debit, credit, ledger aur voucher — aasaan bhasha mein samjhate hain, phir Tally Prime mein company create karke purchase, sales, payment, receipt aur journal entries karwate hain. Inventory management, stock groups, godown, cost centres aur payroll bhi practically sikhaye jaate hain. GST ka part khaas hai: GST invoice banana, input tax credit samajhna, GSTR-1 aur GSTR-3B ka data tayyar karna, aur e-way bill ki basic jaankari. Course ke end mein ek poori business ki saal bhar ki books complete karwayi jaati hain, taaki interview mein aap real experience ke saath baat kar sakein.",
      syllabus: [
        "Accounting basics — ledger, voucher, Golden Rules",
        "Tally Prime — company create aur masters",
        "Purchase, Sales, Payment, Receipt entries",
        "Inventory, godown aur stock reports",
        "GST invoice, ITC aur GST reports",
        "GSTR-1, GSTR-3B data preparation",
        "Payroll aur TDS basics",
        "Balance Sheet aur P&L analysis",
      ],
      careerOptions: ["Accountant", "Tally Operator", "GST Assistant", "Billing Executive", "Apna bookkeeping kaam"],
      icon: "calculator",
    },
    {
      slug: "web-designing",
      name: "Web Designing",
      category: "design",
      duration: "4 Months",
      fee: "₹[9,000]",
      feeNote: "Installments available",
      batches: ["Evening", "Weekend"],
      short: "HTML, CSS, JavaScript aur responsive design se apni khud ki websites banana seekhein.",
      long: "Aaj har business ko website chahiye, aur web designers ki demand lagatar badh rahi hai. Yeh course aapko ek blank page se poori responsive website banane tak le jaata hai. Shuruat HTML ke structure aur CSS ki styling se hoti hai, phir Flexbox, Grid aur media queries se aisi layouts banana seekhte hain jo mobile, tablet aur laptop sab par sundar dikhein. JavaScript se buttons, menus, sliders aur forms ko interactive banaya jaata hai. Tailwind CSS aur Bootstrap ka introduction, Figma se design padhna, website ko domain aur hosting par live karna, aur basic SEO bhi syllabus ka hissa hai. Course khatam hone tak aapke paas 3–4 live projects ka portfolio hoga jo freelancing ya job dono mein kaam aata hai.",
      syllabus: [
        "HTML5 — structure aur semantic tags",
        "CSS3 — styling, Flexbox, Grid",
        "Responsive design aur media queries",
        "JavaScript basics aur DOM",
        "Tailwind CSS / Bootstrap introduction",
        "Figma se design to website",
        "Domain, hosting aur website live karna",
        "Portfolio projects (3–4 websites)",
      ],
      careerOptions: ["Web Designer", "Front-end Developer (junior)", "Freelancer", "WordPress / Website Executive"],
      icon: "globe",
    },
    {
      slug: "python-programming",
      name: "Python Programming",
      category: "programming",
      duration: "3 Months",
      fee: "₹[8,000]",
      feeNote: "Class 11–12 aur college students ke liye best",
      batches: ["Evening", "Weekend"],
      short: "Programming ki shuruaat Python se — logic building, projects aur automation ke saath.",
      long: "Python duniya ki sabse aasaan aur sabse zyada use hone wali programming language hai — data science, AI, automation aur web development sab mein. Yeh course un students ke liye hai jinhone pehle kabhi coding nahi ki. Hum variables, conditions aur loops se logic building shuru karte hain, phir functions, lists, dictionaries aur file handling par aate hain. Object Oriented Programming ko roz ki zindagi ke examples se samjhaya jaata hai. Har hafte chhote programs aur end mein mini projects — jaise quiz game, student record system aur Excel automation script — banaye jaate hain. CBSE Class 11–12 Computer Science aur BCA/B.Tech ke students ko apne syllabus mein bhi seedha fayda milta hai, aur aage AI/Data Science ki taraf jaane ka raasta khulta hai.",
      syllabus: [
        "Python setup aur basic syntax",
        "Conditions, loops aur logic building",
        "Functions aur modules",
        "Lists, tuples, dictionaries, sets",
        "File handling aur error handling",
        "OOP — class aur object",
        "Excel / file automation basics",
        "Mini projects",
      ],
      careerOptions: ["Python Developer (junior)", "Automation / Scripting", "Data Science ki shuruaat", "College projects aur internships"],
      icon: "code",
    },
    {
      slug: "graphic-design",
      name: "Graphic Design",
      category: "design",
      duration: "3 Months",
      fee: "₹[8,500]",
      feeNote: "Installments available",
      batches: ["Morning", "Evening", "Weekend"],
      short: "Photoshop, CorelDRAW, Illustrator aur Canva se posters, logos aur social media designs.",
      long: "Social media, printing press aur advertising — har jagah achhe graphic designers ki zaroorat hai. Is course mein aap design ke basic principles jaise colour, typography, layout aur balance samajhkar Adobe Photoshop mein photo editing, retouching aur manipulation seekhenge. CorelDRAW aur Illustrator se logo, visiting card, brochure, banner aur flex designs banaye jaate hain, jo printing ke liye bilkul ready hote hain. Canva par fast social media posts aur reels covers banana bhi sikhaya jaata hai. Har module ke baad ek real client-style brief milta hai, jisse aapka Behance-ready portfolio tayyar hota jaata hai. Creative soch rakhne wale students, shop owners aur freelancers ke liye yeh course kamaai ka seedha zariya ban sakta hai.",
      syllabus: [
        "Design principles — colour, typography, layout",
        "Adobe Photoshop — editing aur manipulation",
        "CorelDRAW — print designs",
        "Adobe Illustrator — logo aur vector art",
        "Canva — social media designs",
        "Print-ready files aur export settings",
        "Portfolio projects",
      ],
      careerOptions: ["Graphic Designer", "Social Media Designer", "DTP Operator", "Printing Press Designer", "Freelancer"],
      icon: "palette",
    },
    {
      slug: "hindi-english-typing",
      name: "Hindi / English Typing",
      category: "typing",
      duration: "2 Months",
      fee: "₹[2,000]",
      feeNote: "Govt. exam typing test ke liye",
      batches: ["Morning", "Evening", "Weekend"],
      short: "Hindi (Mangal / Krutidev) aur English typing — speed aur accuracy dono ke saath.",
      long: "SSC, court, DSSSB aur bahut si sarkari naukriyon mein typing test pass karna zaroori hota hai, aur private offices mein bhi fast typist ko pehle chuna jaata hai. Is course mein home-row se shuru karke sahi finger placement ki aadat dali jaati hai, taaki bina keyboard dekhe type kar sakein. English mein 35+ WPM aur Hindi mein Mangal (Inscript) aur Krutidev dono layouts par 30+ WPM ka target rakha jaata hai. Rozana timed tests, galtiyon ka analysis aur exam jaise passages par practice karwayi jaati hai. Saath mein Word mein Hindi typing, Unicode conversion aur official letter format bhi sikhaya jaata hai. Chhota course hai, lekin sarkari exam ke liye yeh ek bahut badi taiyari hai.",
      syllabus: [
        "Correct posture aur finger placement",
        "English typing — speed aur accuracy",
        "Hindi Inscript (Mangal) layout",
        "Krutidev layout",
        "Timed tests aur error analysis",
        "Govt. exam pattern practice (SSC, DSSSB)",
      ],
      careerOptions: ["Typist / Steno (Govt. exams)", "Data Entry Operator", "Court / Office Typist", "Hindi Content Typist"],
      icon: "keyboard",
    },
  ],

  // Replace with real student reviews (with permission).
  testimonials: [
    {
      name: "[Student Name]",
      course: "Tally Prime + GST",
      text: "Tally ki entries pehle bahut confusing lagti thi, yahan practical karke sab clear ho gaya. Ab ek CA office mein kaam kar rahi hoon.",
      rating: 5,
    },
    {
      name: "[Student Name]",
      course: "Basic Computer (CCC Level)",
      text: "Maine 45 saal ki umar mein computer seekha. Sir ne bahut patience se sikhaya, ab main khud online bill bhar leti hoon.",
      rating: 5,
    },
    {
      name: "[Student Name]",
      course: "Advanced Excel",
      text: "Weekend batch mere jaise working logon ke liye perfect hai. Pivot aur dashboard seekhkar office mein report ka time aadha ho gaya.",
      rating: 5,
    },
    {
      name: "[Student Name]",
      course: "Web Designing",
      text: "Course ke end tak meri 3 websites live thi. Portfolio dikhakar pehla freelancing project mil gaya.",
      rating: 5,
    },
    {
      name: "[Student Name]",
      course: "Hindi / English Typing",
      text: "Krutidev aur Mangal dono ki practice yahin ki. Daily timed tests se speed bahut jaldi badhi.",
      rating: 5,
    },
  ],

  faqs: [
    {
      q: "Kya mujhe pehle se computer aana zaroori hai?",
      a: "Bilkul nahi. Basic Computer course zero level se shuru hota hai. Baaki courses ke liye bhi hum pehle aapka level check karke sahi course suggest karte hain.",
    },
    {
      q: "Free Demo Class kaise book karein?",
      a: "Neeche diya form bhariye ya WhatsApp/call kijiye. Hum aapke time ke hisaab se ek free demo class fix kar denge — koi charge nahi, koi pressure nahi.",
    },
    {
      q: "Batch timings kya hain?",
      a: "Institute Mon–Sat, 8 AM se 8 PM tak khula rehta hai. Morning, Evening aur Weekend batches available hain, taaki students aur working log dono aaram se aa sakein.",
    },
    {
      q: "Kya course ke baad certificate milta hai?",
      a: "Haan, course successfully complete karne aur final test clear karne par institute ka certificate diya jaata hai. [Certification/recognition details yahan likhein — use only if true.]",
    },
    {
      q: "Kya fees installments mein de sakte hain?",
      a: "Haan, zyada tar courses mein installment option available hai. Latest fees aur offers ke liye call ya WhatsApp karein.",
    },
    {
      q: "Ek batch mein kitne students hote hain?",
      a: "Hum chhote batches rakhte hain aur har student ko practical ke liye alag computer milta hai, taaki trainer har kisi par dhyan de sake.",
    },
    {
      q: "Kya job ya placement mein madad milti hai?",
      a: "Hum resume banane, interview ki taiyari aur job openings ki jaankari mein guidance dete hain. Job ki guarantee koi bhi honest institute nahi de sakta, lekin hum poori madad karte hain.",
    },
    {
      q: "Class miss ho jaaye toh kya hoga?",
      a: "Pehle se bata dene par missed topic ke liye extra practice time ya doosre batch mein class adjust kar di jaati hai.",
    },
  ],

  // Add real photos: put compressed JPG/WebP (< 200 KB) in /public/gallery and set src, width, height.
  gallery: [
    { label: "Computer Lab", alt: "Institute ki computer lab jahan har student ko alag computer milta hai" },
    { label: "Practical Class", alt: "Trainer students ko practical class mein sikhate hue" },
    { label: "Tally Batch", alt: "Tally Prime + GST batch ke students" },
    { label: "Certificate Day", alt: "Course complete hone par certificate lete students" },
    { label: "Typing Practice", alt: "Students typing speed test ki practice karte hue" },
    { label: "Reception", alt: "Institute ka reception aur enquiry desk" },
  ],
};

/** Category labels used by filter tabs. "typing" cards show under "All" and "Basic". */
export const CATEGORY_TABS: { id: "all" | Exclude<CourseCategory, "typing">; label: string }[] = [
  { id: "all", label: "All" },
  { id: "basic", label: "Basic" },
  { id: "accounting", label: "Accounting" },
  { id: "design", label: "Design" },
  { id: "programming", label: "Programming" },
];
