/** All site content, extracted from the original paramount-draft site. */

export type Program = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  duration: string;
  eligibility: string;
  features: string[];
};

/** "Courses we offer" cards (home + courses). All purchases go to CHECKOUT_URL. */
export const PROGRAMS: Program[] = [
  {
    id: "dns-sponsorship",
    title: "DNS Company Sponsorship + IMU-CET",
    subtitle:
      "The #1 Golden Route to Becoming Captain with Guaranteed Shipping Job Before College",
    badge: "HIGHEST DEMAND",
    duration: "4 to 6 Months Intensive",
    eligibility: "12th PCM ≥ 60%, English ≥ 50%, Age 17-25",
    features: [
      "Anglo-Eastern, Synergy & MSC Targeted Modules",
      "1-on-1 Mock Interviews by Master Mariners",
      "Psychometric, Reasoning & Technical Rigor",
      "50+ IMU-CET Computer Based Test (CBT) Mocks",
    ],
  },
  {
    id: "bsc-nautical",
    title: "B.Sc. Nautical Science Entrance",
    subtitle:
      "Comprehensive entrance preparation for T.S. Chanakya (IMU Navi Mumbai) and top DG-approved maritime universities.",
    badge: "3-YEAR DEGREE",
    duration: "6 Months Comprehensive",
    eligibility: "12th PCM ≥ 60%, English ≥ 50%, Age 17-25",
    features: [
      "Full PCM + English + General Aptitude",
      "10 Years Solved IMU-CET Question Bank",
      "All-India Ranker CBT Test Series",
      "Campus & Counseling Seat Allocation Help",
    ],
  },
  {
    id: "marine-engineering",
    title: "Marine Engineering (B.Tech / GME)",
    subtitle:
      "Targeted preparation for aspiring Chief Engineers — covering B.Tech Marine Engineering and 1-year GME sponsorships.",
    badge: "ENGINE SIDE",
    duration: "4 Months Hybrid",
    eligibility: "12th PCM ≥ 60% (B.Tech) or Mechanical/Naval Engg (GME), Glasses ±2.5D allowed",
    features: [
      "Thermodynamics, Fluids & Marine Engines",
      "Technical Panel Interviews by Chief Engineers",
      "B.Tech Marine & GME Sponsorship Prep",
      "Corrective Spectacles up to ±2.5D Permitted",
    ],
  },
  {
    id: "gp-rating",
    title: "GP Rating Pre-Sea (After 10th)",
    subtitle:
      "Start Merchant Navy Career Right After 10th Standard with 6-Month DG Shipping Course",
    badge: "AFTER 10TH / 12TH",
    duration: "6 Months Pre-Sea",
    eligibility: "10th with ≥ 40% aggregate & English ≥ 40%",
    features: [
      "Top DG Approved Institutes Admission Guidance",
      "Basic Marine Knowledge & Seamanship Fundamentals",
      "Aptitude, Basic English & Medical Clearance Test",
      "Complete Assistance Until College Boarding",
    ],
  },
  {
    id: "sponsorship-mastery",
    title: "Company Sponsorship Mastery Drill",
    subtitle:
      "Focused Short-Term Drill for Anglo, Synergy, Fleet, MSC & Great Eastern Entrance",
    badge: "INTERVIEW SPECIALIST",
    duration: "45 Days Bootcamp",
    eligibility: "Students clearing or appearing in 12th PCM",
    features: [
      "Real Company Past Interview Questions & Answers",
      "Maritime GK, Shipping Routes & Ship Types",
      "Stress Interview & Panel Simulation",
      "Personality Development & Spoken English Polish",
    ],
  },
  {
    id: "imu-cet-test-series",
    title: "All-India IMU-CET CBT Test Series",
    subtitle:
      "Simulated Online Testing Platform with Detailed Solutions & All-India Percentile Ranking",
    badge: "TEST SERIES & MOCKS",
    duration: "Self-Paced + Live Discussion",
    eligibility: "Open to All IMU-CET Aspirants",
    features: [
      "50 Full-Length Mocks matching IMU-CET exact UI",
      "Instant Negative Marking & Percentile Analytics",
      "Topic-wise 10,000+ Question Practice Pool",
      "Live Doubt Clearing Sessions with Top Faculty",
    ],
  },
];

export type Faq = { category: string; question: string; answer: string };

export const FAQS: Faq[] = [
  {
    category: "eligibility",
    question: "What is the minimum PCM percentage and age limit for DNS & B.Sc. Nautical Science?",
    answer:
      "Candidates need at least 60% aggregate in Physics, Chemistry, and Mathematics (PCM) in Class 12th and 50% in English, with an age limit of 17 to 25 years as per DG Shipping norms.",
  },
  {
    category: "sponsorship",
    question: "Is company sponsorship mandatory before joining DNS?",
    answer:
      "Yes, for DNS (Diploma in Nautical Science), DG Shipping strictly mandates obtaining a sponsorship letter from a recognized shipping company (e.g., Anglo-Eastern, Synergy, MSC, Fleet Management, Great Eastern) prior to taking admission in any maritime training institute.",
  },
  {
    category: "medical",
    question: "What are the eyesight and medical standards required by DG Shipping?",
    answer:
      "For Deck cadets (DNS & B.Sc Nautical Science), 6/6 unaided vision in each eye without glasses is mandatory, with zero color blindness (normal color vision tested on Ishihara 38 plates). For Engine cadets (B.Tech Marine & GME), corrective spectacles up to ±2.5D with 6/12 each or 6/9, 6/18 are permitted. Candidates must also pass a DG Shipping approved medical fitness examination.",
  },
  {
    category: "eligibility",
    question: "Can I join the Merchant Navy after 10th standard without PCM?",
    answer:
      "Yes! Students after 10th standard can join through the GP Rating (General Purpose Rating) 6-month pre-sea course. Eligibility requires a minimum of 40% aggregate in 10th standard with at least 40% in English, and age between 17.5 to 25 years.",
  },
  {
    category: "sponsorship",
    question: "How are mock interviews and psychometric tests conducted at Paramount?",
    answer:
      "We conduct 1-on-1 personalized mock interviews led by serving Captains and Chief Engineers, along with real psychometric tests modeled on Anglo-Eastern, Synergy, and MSC entrance patterns. Cadets receive immediate feedback on body language, technical responses, shipping general knowledge, and maritime psychology.",
  },
  {
    category: "batches",
    question: "Are live classes recorded for revision? Can I study while attending Class 12th school?",
    answer:
      "Yes, 100% of our live classes are recorded and uploaded within 2 hours with lifetime portal access. Our batch timings are specially scheduled in late afternoons and weekends to ensure zero clash with your Class 12th board exams and school attendance.",
  },
];

export const STATS = [
  { value: "95%", label: "Success Rate" },
  { value: "1000+", label: "Cadets Placed" },
  { value: "4.9/5", label: "Rating" },
  { value: "50,000+", label: "Full Mock Tests" },
];

export const PREPARE_POINTS = [
  "Full Mock Test Series",
  "Personal Guidance",
  "Top IMU-CET Ranks",
  "DNS Sponsorship Drill",
  "Psychometric & Interview Prep",
  "1-on-1 Master Mariner Mentorship",
  "DG Shipping Approved Syllabus",
  "50+ Full-Length CBT Tests",
];

export const STAR_CADETS = [
  {
    name: "Cadet Amit Patel",
    sponsoredBy: "SPONSORED BY MSC",
    program: "DNS sponsorship (2024 Batch)",
    placed: "Placed with Mediterranean Shipping Company",
    image: "/p1.jpg",
  },
  {
    name: "Cadet Rohan Verma",
    sponsoredBy: "SPONSORED BY ANGLO-EASTERN",
    program: "DNS sponsorship (2024 Batch)",
    placed: "Placed with Anglo-Eastern Ship Management",
    image: "/p1.jpg",
  },
  {
    name: "Cadet Shaurya Pratap",
    sponsoredBy: "SPONSORED BY SYNERGY",
    program: "B.Sc Nautical Science (2024 Batch)",
    placed: "Placed with Synergy Marine Group",
    image: "/p1.jpg",
  },
  {
    name: "Cadet Ananya Singh",
    sponsoredBy: "SPONSORED BY FLEET",
    program: "Marine Engineering (2024 Batch)",
    placed: "Placed with Fleet Management Limited",
    image: "/OfficerBW.png",
  },
];

export const COMPANY_LOGOS = [
  { src: "/company/Anglo.jpg", alt: "Anglo-Eastern" },
  { src: "/company/BSM.jpg", alt: "Bernhard Schulte Shipmanagement" },
  { src: "/company/BW.png", alt: "BW Maritime" },
  { src: "/company/Chevron.png", alt: "Chevron" },
  { src: "/company/Great Eastern.webp", alt: "Great Eastern Shipping" },
  { src: "/company/MOL.png", alt: "Mitsui O.S.K. Lines" },
  { src: "/company/Scorpio.png", alt: "Scorpio" },
  { src: "/company/Seaspan.jpg", alt: "Seaspan" },
  { src: "/company/Shell.png", alt: "Shell" },
  { src: "/company/Sisl.png", alt: "Shipping Corporation of India" },
  { src: "/company/Torm.jpg", alt: "Torm" },
  { src: "/company/damico.png", alt: "d'Amico" },
];

export const HERO_CHIPS = [
  "95% Success Rate",
  "Live Recording Classes",
  "GP Rating Prep",
  "Full Mock Test Series",
  "Personal Guidance",
  "Top IMU-CET Ranks",
  "DNS Sponsorship Drill",
  "Psychometric & Interview Prep",
  "1-on-1 Master Mariner Mentorship",
  "DG Shipping Approved Syllabus",
  "50+ Full-Length CBT Tests",
];

/** Emoji items for the gold ticker band under the hero (live-site style). */
export const TICKER_ITEMS = [
  "⚓ IMU-CET Specialists",
  "🚢 DNS & Marine Engineering",
  "✦ 95% Success Rate",
  "✦ 1,000+ Cadets Placed",
  "🧭 Live & Recorded Classes",
  "🌊 Full Mock Test Series",
  "⚓ GP Rating Prep",
  "✦ 50,000+ Mock Tests",
];

/** Detailed course tracks shown on /courses. */
export const COURSE_DETAILS = [
  {
    id: "dns",
    badge: "Most Popular • Job Before College",
    title: "DNS Company Sponsorship + IMU-CET",
    targetRole: "Deck Cadet → Captain (Master FG)",
    duration: "4–6 Months Intensive",
    eligibility: "12th PCM ≥ 60%, English ≥ 50%, 6/6 Unaided Vision, Age 17–25",
    mode: "Live Online + Recorded + 1-on-1 Mock Panels",
    shortSummary:
      "The fastest, most secure route into the Merchant Navy—secure shipping company sponsorship before joining college.",
    highlights: [
      "Anglo-Eastern, Synergy, MSC & Fleet prep",
      "1-on-1 Mock Interviews by Master Mariners",
      "Psychometric & Technical Panel Drills",
      "50+ IMU-CET CBT Full Mock Tests",
    ],
    description:
      "Diploma in Nautical Science (DNS) is a 1-year pre-sea residential course leading to a B.Sc. in Applied Nautical Science and 2nd Mate FG CoC. Because DG Shipping mandates company sponsorship prior to admission, our Super-30 batch trains you simultaneously for IMU-CET top ranks and the written, psychometric, and technical interview rounds of top RPSL shipping companies.",
    curriculum: [
      "Complete Physics, Chemistry, Mathematics & Aptitude for IMU-CET",
      "Company-specific question banks (Synergy, Anglo-Eastern, MSC, Great Eastern)",
      "Live stress-interview & panel simulations with serving Captains",
      "Complete DG Shipping medical & eyesight pre-screening guidance",
    ],
  },
  {
    id: "bsc",
    badge: "3-Year Degree • IMU Campuses",
    title: "B.Sc. Nautical Science",
    targetRole: "Deck Officer → Master Mariner",
    duration: "6 Months Comprehensive",
    eligibility: "12th PCM ≥ 60%, English ≥ 50%, 6/6 Unaided Vision, Age 17–25",
    mode: "Live Interactive + Recorded + Doubt Clinics",
    shortSummary:
      "Comprehensive entrance preparation for T.S. Chanakya (IMU Navi Mumbai) and top DG-approved maritime universities.",
    highlights: [
      "Full PCM + English + General Aptitude",
      "10 Years Solved IMU-CET Question Bank",
      "All-India Ranker CBT Test Series",
      "Campus & Counseling Seat Allocation Help",
    ],
    description:
      "B.Sc. Nautical Science is a 3-year undergraduate degree program offered at premier IMU campuses like T.S. Chanakya (Navi Mumbai), IMU Chennai, and Tolani Maritime Institute. Our structured curriculum builds rock-solid fundamentals in Class 11 & 12 PCM alongside speed-accuracy drills tailored to the IMU-CET Computer-Based Test.",
    curriculum: [
      "Concept-to-advanced PCM modules designed by IIT/NIT faculty",
      "Dedicated English grammar, comprehension & Maritime GK sessions",
      "50+ full-length CBT mocks with instant percentile & negative-marking analytics",
      "End-to-end IMU counseling & document verification support",
    ],
  },
  {
    id: "marine",
    badge: "Engine Side • Technical Excellence",
    title: "Marine Engineering & GME",
    targetRole: "Junior Engineer → Chief Engineer",
    duration: "4 Months Hybrid",
    eligibility: "12th PCM ≥ 60% (B.Tech) or Mechanical/Naval Engg (GME), Glasses ±2.5D allowed",
    mode: "Live + Technical Panel Mentorship",
    shortSummary:
      "Targeted preparation for aspiring Chief Engineers—covering B.Tech Marine Engineering and 1-year GME sponsorships.",
    highlights: [
      "Thermodynamics, Fluids & Marine Engines",
      "Technical Panel Interviews by Chief Engineers",
      "B.Tech Marine & GME Sponsorship Prep",
      "Corrective Spectacles up to ±2.5D Permitted",
    ],
    description:
      "Whether you are entering right after Class 12th via 4-year B.Tech Marine Engineering or after B.Tech Mechanical via the 1-year Graduate Marine Engineering (GME) route, our Chief Engineer mentors prepare you for both IMU-CET and rigorous shipping company technical interviews.",
    curriculum: [
      "Core Mechanical, Thermodynamics, Strength of Materials & IC Engines",
      "IMU-CET Engineering entrance test series & formula handbooks",
      "1-on-1 technical & HR mock interviews with active Chief Engineers",
      "Guidance for Anglo-Eastern, Fleet Management, BSM & Synergy GME",
    ],
  },
  {
    id: "gp",
    badge: "After 10th • 6-Month Pre-Sea",
    title: "GP Rating Pre-Sea Entrance Batch",
    targetRole: "Rating → Officer (via sea-time & CoC)",
    duration: "6 Months Pre-Sea",
    eligibility: "10th with ≥ 40% aggregate & English ≥ 40%, Age 17.5–25",
    mode: "Residential Institute Admission + Guidance",
    shortSummary:
      "Start your Merchant Navy career right after 10th standard with the DG Shipping approved 6-month GP Rating course.",
    highlights: [
      "Top DG Approved Institutes Admission Guidance",
      "Basic Marine Knowledge & Seamanship Fundamentals",
      "Aptitude, Basic English & Medical Clearance Test",
      "Complete Assistance Until College Boarding",
    ],
    description:
      "The GP Rating (General Purpose Rating) 6-month pre-sea course is the fastest entry into the Merchant Navy after Class 10. Students learn basic marine knowledge, seamanship, and safety fundamentals, and on completion can join ships as deck or engine ratings—later upgrading to officer ranks with sea-time and CoC exams.",
    curriculum: [
      "Admission guidance at top DG-approved maritime institutes",
      "Basic marine engineering, seamanship & ship stability fundamentals",
      "Aptitude, basic English & DG Shipping medical clearance preparation",
      "Complete assistance until college boarding & reporting",
    ],
  },
];

/** Home page "philosophy" founder quote. */
export const FOUNDER = {
  name: "Ajay Singh",
  role: "Founder, Paramount Merchant Navy",
  quote:
    "Turning maritime aspirations into successful careers through quality education, expert mentorship, and disciplined training. We prepare aspiring cadets for IMU-CET, DNS sponsorships, and shipping company interviews—while building the confidence and professionalism needed to succeed at sea.",
  image: "/Founder.png",
};

export const CO_FOUNDERS = [
  {
    name: "3rd Officer Trushna Kamble",
    role: "Co-Founder • Maritime Studies & Guidance",
    experience: "7+ Years Sailing",
    image: "/Trushna.png",
    quote:
      "Success begins with the right guidance. At Paramount Merchant Navy, we combine personalized mentorship, quality education, practical learning, and continuous support—we don't just prepare students for exams, we prepare them for successful careers at sea.",
  },
  {
    name: "3rd Officer Abhishek Mehra",
    role: "Co-Founder • Ship Knowledge & Strategy",
    experience: "4+ Years Maritime",
    image: "/Abhishek.png",
    quote:
      "It is fine to be scared of your future, but never let fear decide your life. You will always be happiest on the path you make by your own—so if you wish to join the Merchant Navy because you love it, trust us, we will do everything we can to make sure you achieve your dreams.",
  },
];

export const LADDER = [
  {
    level: "Deck Cadet / Trainee (Level 1)",
    role: "DNS or BSc. Pre-Sea Preparation",
    detail: "Starts at Paramount: IMU-CET + Shipping Company Sponsorship",
  },
  {
    level: "Third Officer (Level 2)",
    role: "Watchkeeping & Safety Operations",
    detail: "After 18 months sea-time & 2nd Mate FG written/oral clearance",
  },
  {
    level: "Second Officer (Level 3)",
    role: "Passage Planning & Navigation",
    detail: "Navigation Officer in charge of charts, ECDIS & bridge systems",
  },
  {
    level: "Master / Captain (Level 4)",
    role: "Ultimate Command at Sea",
    detail: "Full command of vessel, crew & international maritime cargo",
  },
];

/** Launching-soon page quotes. */
export const COMING_SOON_PAGES = {
  blogs: {
    title: "Blogs",
    subtitle: "Career guides, IMU-CET strategies, and life at sea — coming soon.",
    quote:
      "There is nothing more enticing, disenchanting, and enslaving than the life at sea.",
    author: "Joseph Conrad",
    eta: "Our editorial desk is curating cadet success diaries, exam strategies, and maritime industry insights.",
  },
  updates: {
    title: "Maritime Updates",
    subtitle: "DG Shipping circulars, IMU notifications, and batch announcements — coming soon.",
    quote:
      "He who loves practice without theory is like the sailor who boards ship without a rudder and compass and never knows where he may cast.",
    author: "Leonardo da Vinci",
    eta: "We are wiring up a live feed of IMU-CET dates, DG Shipping circulars, and placement drives.",
  },
  eligibility: {
    title: "Eligibility Standards",
    subtitle:
      "Complete DG Shipping medical, eyesight, age, and academic qualifications for every maritime stream.",
    quote:
      "The pessimist complains about the wind; the optimist expects it to change; the realist adjusts the sails.",
    author: "William Arthur Ward",
    eta: "Detailed DG Shipping medical manuals and direct eyesight appointment booking will be live here soon.",
  },
} as const;

export const ACADEMIC_OPTIONS = [
  "Class 12th (PCM Appearing)",
  "Class 12th (PCM Passed)",
  "Class 10th Passed (GP Rating)",
  "B.Tech / Diploma (GME / ETO)",
];

export const COURSE_OPTIONS = [
  "DNS Company Sponsorship + IMU-CET",
  "B.Sc. Nautical Science Entrance",
  "Marine Engineering & GME",
  "GP Rating Pre-Sea (After 10th)",
  "Company Sponsorship Mock Interviews",
];
