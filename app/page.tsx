"use client";

import React, { useRef, useState } from "react";

const WHATSAPP_NUMBER = "923191023272";
const EMAIL = "ahsanaliaj405@gmail.com";
const ADDRESS = "Old Kahna, Main Ferozpur Road, Lahore";

const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/share/1CSQe1LKuf/",
  instagram: "https://www.instagram.com/ahsanaliajsp?jplx=MTY4dTMzeW0wNnl6YQ==",
  tiktok: "https://tiktok.com",
  twitter: "https://x.com",
};

const GOOGLE_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Old+Kahna+Main+Ferozpur+Road+Lahore,Pakistan&output=embed";
const GOOGLE_BUSINESS_URL =
  "https://maps.google.com/?q=Old+Kahna+Main+Ferozpur+Road+Lahore,Pakistan";

const TECH_GROUPS = [
  {
    title: "Online / Web & Cloud",
    badge: "Full-Stack",
    items: [
      { name: "Next.js", icon: "fa-solid fa-bolt" },
      { name: "React", icon: "fa-brands fa-react" },
      { name: "TypeScript", icon: "fa-solid fa-code" },
      { name: "Node.js & APIs", icon: "fa-brands fa-node-js" },
      { name: "Tailwind CSS", icon: "fa-solid fa-palette" },
      { name: "PostgreSQL / MySQL", icon: "fa-solid fa-database" },
      { name: "Vercel & Hosting", icon: "fa-solid fa-cloud" },
    ],
  },
  {
    title: "Offline / Desktop & ERP",
    badge: "Business Systems",
    items: [
      { name: "Custom ERP & POS", icon: "fa-solid fa-cash-register" },
      { name: "Inventory & Ledger", icon: "fa-solid fa-boxes-stacked" },
      { name: "Local SQL / SQLite", icon: "fa-solid fa-server" },
      { name: "Offline Desktop Apps", icon: "fa-solid fa-desktop" },
      { name: "Thermal Invoice Print", icon: "fa-solid fa-print" },
    ],
  },
  {
    title: "Data, Automation & BI",
    badge: "Analytics",
    items: [
      { name: "Microsoft Excel (VBA / Macros)", icon: "fa-solid fa-file-excel" },
      { name: "Google Sheets & AppScript", icon: "fa-solid fa-table" },
      { name: "Power BI Dashboards", icon: "fa-solid fa-chart-column" },
      { name: "Automated Reports", icon: "fa-solid fa-gears" },
    ],
  },
];

const SERVICES = [
  {
    icon: "fa-solid fa-globe",
    tag: "Online",
    accent: "from-emerald-500/20 to-teal-500/5 border-emerald-500/30 text-emerald-400",
    title: "Websites & Landing Pages",
    desc: "High-speed responsive websites, service pages, and modern business storefronts designed to convert visitors into WhatsApp leads.",
    points: ["SEO Friendly", "Mobile First", "Fast Hosting"],
  },
  {
    icon: "fa-solid fa-id-badge",
    tag: "Branding",
    accent: "from-cyan-500/20 to-sky-500/5 border-cyan-500/30 text-cyan-400",
    title: "Portfolios & Profiles",
    desc: "Standout portfolios for engineers, doctors, consultants, agencies, and founders with clean UI and direct contact flows.",
    points: ["Custom Logo & UI", "Social Backlinks", "Maps Integration"],
  },
  {
    icon: "fa-solid fa-chart-line",
    tag: "Online + Offline",
    accent: "from-amber-500/20 to-orange-500/5 border-amber-500/30 text-amber-400",
    title: "ERP & Billing Systems",
    desc: "Complete inventory, invoicing, purchase, ledger, and staff operations software that runs both online in the browser and offline locally.",
    points: ["POS & Receipts", "Stock Alerts", "Profit/Loss"],
  },
  {
    icon: "fa-solid fa-file-excel",
    tag: "Automation",
    accent: "from-violet-500/20 to-purple-500/5 border-violet-500/30 text-violet-400",
    title: "Excel, Sheets & Power BI",
    desc: "Smart Excel templates, Google Sheets automation with AppScript, and interactive Power BI executive dashboards for daily reporting.",
    points: ["VBA / Macros", "Live Dashboards", "Auto Reports"],
  },
  {
    icon: "fa-solid fa-code",
    tag: "Custom",
    accent: "from-rose-500/20 to-pink-500/5 border-rose-500/30 text-rose-400",
    title: "Custom Software & APIs",
    desc: "Tailor-made tools, workflow automation, and REST APIs built from scratch to solve your exact business bottleneck.",
    points: ["Database Sync", "Role Access", "Dedicated Support"],
  },
];

const PROJECTS = [
  {
    icon: "fa-solid fa-layer-group",
    gradient: "from-emerald-500/25 to-slate-900",
    iconColor: "text-emerald-400",
    category: "ERP • Online & Offline",
    title: "Business ERP & Billing Suite",
    desc: "Stock tracking, billing, supplier/customer ledger, thermal invoice printing, and daily profit/loss reports.",
  },
  {
    icon: "fa-solid fa-chart-pie",
    gradient: "from-amber-500/25 to-slate-900",
    iconColor: "text-amber-400",
    category: "Excel • Google Sheets • Power BI",
    title: "Automated BI & Reporting System",
    desc: "Interactive sales & expense dashboards built in Power BI paired with automated Google Sheets & Excel workbooks.",
  },
  {
    icon: "fa-solid fa-laptop-code",
    gradient: "from-sky-500/25 to-slate-900",
    iconColor: "text-sky-400",
    category: "Web App • Next.js",
    title: "Commercial Website & Pages",
    desc: "Fast, responsive multi-section web presence with embedded Google Maps, social backlinks, and WhatsApp inquiries.",
  },
  {
    icon: "fa-solid fa-briefcase",
    gradient: "from-purple-500/25 to-slate-900",
    iconColor: "text-purple-400",
    category: "Portfolio • Branding",
    title: "Client Portfolio Platform",
    desc: "Showcase layout designed to highlight work samples, credibility, customer reviews, and direct booking CTAs.",
  },
];

type ReviewItem = {
  name: string;
  role: string;
  comment: string;
  rating: number;
  source: string;
  sourceUrl: string;
};

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    name: "Tariq Mahmood",
    role: "Retail Store Owner",
    comment:
      "Ahsan built our billing and inventory ERP system smoothly. Daily work became much faster and easier to track.",
    rating: 5,
    source: "Google Business",
    sourceUrl: GOOGLE_BUSINESS_URL,
  },
  {
    name: "Usman Farooq",
    role: "Civil & AutoCAD Consultant",
    comment:
      "Clean portfolio and fast website delivery. Clients can now view work and message directly on WhatsApp.",
    rating: 5,
    source: "Facebook",
    sourceUrl: SOCIAL_LINKS.facebook,
  },
  {
    name: "Bilal Ahmed",
    role: "Service Business Founder",
    comment:
      "Very responsive communication, neat UI, and practical Excel + Power BI reporting tailored to our team.",
    rating: 5,
    source: "Instagram",
    sourceUrl: SOCIAL_LINKS.instagram,
  },
  {
    name: "Sajid Hussain",
    role: "Distribution Manager",
    comment:
      "Our offline/online stock sheet and automated Google Sheets tracker saved hours of manual entry every week.",
    rating: 5,
    source: "Google Business",
    sourceUrl: GOOGLE_BUSINESS_URL,
  },
];

export default function Home() {
  const servicesScrollRef = useRef<HTMLDivElement>(null);
  const projectsScrollRef = useRef<HTMLDivElement>(null);
  const reviewsScrollRef = useRef<HTMLDivElement>(null);

  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerRole, setReviewerRole] = useState("");
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerSource, setReviewerSource] = useState("Google Business");
  const [reviewerSourceUrl, setReviewerSourceUrl] = useState("");
  const [reviewerComment, setReviewerComment] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientComment, setClientComment] = useState("");
  const [getNotified, setGetNotified] = useState(true);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const scrollRow = (
    ref: React.RefObject<HTMLDivElement | null>,
    direction: "left" | "right"
  ) => {
    if (!ref.current) return;
    const distance = Math.max(280, Math.floor(ref.current.clientWidth * 0.8));
    ref.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Assalam-o-Alaikum Ahsan Ali, I want to discuss a website, ERP, Excel/Power BI, or software project."
  )}`;

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) return;

    const fallbackUrl =
      reviewerSource === "Facebook"
        ? SOCIAL_LINKS.facebook
        : reviewerSource === "Instagram"
        ? SOCIAL_LINKS.instagram
        : GOOGLE_BUSINESS_URL;

    const newReview: ReviewItem = {
      name: reviewerName.trim(),
      role: reviewerRole.trim() || "Verified Client",
      comment: reviewerComment.trim(),
      rating: reviewerRating,
      source: reviewerSource,
      sourceUrl: reviewerSourceUrl.trim() || fallbackUrl,
    };

    setReviews((prev) => [newReview, ...prev]);
    setReviewerName("");
    setReviewerRole("");
    setReviewerRating(5);
    setReviewerSource("Google Business");
    setReviewerSourceUrl("");
    setReviewerComment("");
    setReviewSuccess(true);
    setTimeout(() => {
      setReviewSuccess(false);
      setShowReviewModal(false);
    }, 900);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim() || !clientComment.trim()) return;
    setContactSubmitted(true);
  };

  const sendInquiryToWhatsApp = () => {
    const msg = [
      `Assalam-o-Alaikum Ahsan Ali (AhsanLab.dev),`,
      `Name: ${clientName || "-"}`,
      `Email: ${clientEmail || "-"}`,
      `Phone: ${clientPhone || "-"}`,
      `Updates/Notify: ${getNotified ? "Yes" : "No"}`,
      `Message: ${clientComment || "-"}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', 'Space Grotesk', sans-serif" }}
      className="min-h-screen bg-slate-950 text-slate-100 antialiased scroll-smooth"
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
      />

      {/* Sticky Top Wrapper: Banner + Brand Header + Single-Line Scrollable Nav */}
      <div className="sticky top-0 z-50">
        {/* Unique Sleek Announcement Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border-b border-emerald-500/30 px-4 py-2 text-[11px] sm:text-xs">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 overflow-x-auto whitespace-nowrap">
            <p className="inline-flex items-center gap-2 text-emerald-200 font-medium">
              <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-extrabold uppercase text-[10px] tracking-wider">
                Live
              </span>
              <span>
                Online &amp; Offline Software • Web • ERP • Excel, Sheets &amp; Power BI —{" "}
                <strong className="text-white">AhsanLab.dev</strong>
              </span>
            </p>
            <a
              href="#contact"
              className="text-emerald-400 hover:text-emerald-300 font-semibold inline-flex items-center gap-1 shrink-0"
            >
              <span>Book Now</span>
              <i className="fa-solid fa-arrow-right text-[10px]"></i>
            </a>
          </div>
        </div>

        {/* Brand Header (No WhatsApp button, No 3-line Hamburger; Social Icons on right) */}
        <header className="bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
            {/* Unique AhsanLab.dev Geometric "AL" Lab Logo */}
            <a href="#home" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 border border-emerald-400/50 flex items-center justify-center shadow-lg shadow-emerald-500/15 group-hover:scale-105 transition">
                <svg className="w-7 h-7" viewBox="0 0 36 36" fill="none">
                  <defs>
                    <linearGradient id="alGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#34D399" />
                      <stop offset="1" stopColor="#22D3EE" />
                    </linearGradient>
                  </defs>
                  {/* Hexagon Frame */}
                  <path
                    d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                    stroke="url(#alGrad)"
                    strokeWidth="2.2"
                  />
                  {/* Stylized A */}
                  <path
                    d="M11.5 24L16.5 11.5L21 24"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="13.5"
                    y1="19.5"
                    x2="19"
                    y2="19.5"
                    stroke="url(#alGrad)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Stylized L / Node Dot */}
                  <path
                    d="M23.5 12V24H27"
                    stroke="url(#alGrad)"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="18" cy="3" r="2" fill="#34D399" />
                </svg>
              </div>
              <div className="leading-tight">
                <span
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  className="text-base sm:text-lg font-bold tracking-tight text-white"
                >
                  Ahsan<span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Lab</span>
                  <span className="text-slate-400 text-sm">.dev</span>
                </span>
                <span className="block text-[9px] sm:text-[10px] font-medium tracking-[0.14em] uppercase text-slate-400">
                  Software • ERP • BI Lab
                </span>
              </div>
            </a>

            {/* Small Clickable Social Icons (Both Mobile & Desktop) */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/70 text-blue-400 flex items-center justify-center text-sm sm:text-base transition"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-pink-500/70 text-pink-400 flex items-center justify-center text-sm sm:text-base transition"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-400/70 text-cyan-300 flex items-center justify-center text-sm sm:text-base transition"
              >
                <i className="fa-brands fa-tiktok"></i>
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter X"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-400/70 text-sky-300 flex items-center justify-center text-sm sm:text-base transition"
              >
                <i className="fa-brands fa-x-twitter"></i>
              </a>
            </div>
          </div>

          {/* Single-Line Fixed Horizontal Scrollable Nav (All Links Always Visible) */}
          <nav className="border-t border-slate-800/80 bg-slate-900/70">
            <div className="max-w-6xl mx-auto px-4 sm:px-5 py-2.5 flex items-center gap-5 sm:gap-7 overflow-x-auto whitespace-nowrap text-xs sm:text-sm font-medium text-slate-300">
              <a href="#home" className="hover:text-emerald-400 transition shrink-0">
                Home
              </a>
              <a href="#about" className="hover:text-emerald-400 transition shrink-0">
                About Us
              </a>
              <a href="#services" className="hover:text-emerald-400 transition shrink-0">
                Services
              </a>
              <a href="#projects" className="hover:text-emerald-400 transition shrink-0">
                Projects
              </a>
              <a href="#reviews" className="hover:text-emerald-400 transition shrink-0">
                Feedback / Reviews
              </a>
              <a href="#location" className="hover:text-emerald-400 transition shrink-0">
                Location &amp; Social
              </a>
              <a
                href="#contact"
                className="text-emerald-400 hover:text-emerald-300 font-semibold transition shrink-0"
              >
                Contact Us &amp; Get Notified
              </a>
            </div>
          </nav>
        </header>
      </div>

      {/* Hero Section */}
      <section id="home" className="max-w-6xl mx-auto px-4 sm:px-5 pt-10 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-5 text-xs font-medium tracking-wide rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              Available for Online &amp; Offline Projects
            </span>

            <h1
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.12]"
            >
              We Craft Smart{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                Websites, ERPs
              </span>{" "}
              &amp; BI Systems.
            </h1>

            <p className="mt-5 text-sm sm:text-base lg:text-lg text-slate-400 leading-relaxed max-w-2xl">
              Welcome to <strong className="text-slate-200">AhsanLab.dev</strong> — founded by Ahsan Ali in Lahore. We build fast web apps, custom online &amp; offline ERP systems, and automated Excel, Google Sheets &amp; Power BI dashboards tailored for real businesses.
            </p>
          </div>

          {/* Right Side: Developer Code Window */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl shadow-emerald-500/5 overflow-hidden font-mono text-xs sm:text-sm">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-400/80"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80"></span>
                </div>
                <span className="text-[11px] text-slate-400">ahsanlab.config.ts</span>
                <span className="text-[11px] text-emerald-400">TS</span>
              </div>
              <div className="p-4 sm:p-5 leading-relaxed text-slate-300 space-y-1 overflow-x-auto">
                <p>
                  <span className="text-purple-400">export const</span>{" "}
                  <span className="text-sky-400">lab</span> = {"{"}
                </p>
                <p className="pl-4">
                  brand: <span className="text-emerald-400">&quot;AhsanLab.dev&quot;</span>,
                </p>
                <p className="pl-4">
                  founder: <span className="text-emerald-400">&quot;Ahsan Ali&quot;</span>,
                </p>
                <p className="pl-4">
                  mode: [
                  <span className="text-amber-300">&quot;Online Web&quot;</span>,{" "}
                  <span className="text-amber-300">&quot;Offline ERP&quot;</span>],
                </p>
                <p className="pl-4">
                  data: <span className="text-emerald-400">&quot;Excel • Sheets • Power BI&quot;</span>,
                </p>
                <p className="pl-4">
                  city: <span className="text-emerald-400">&quot;Lahore, Pakistan&quot;</span>,
                </p>
                <p>{"};"}</p>

                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="text-emerald-400">$</span>
                  <span>npm run deploy -- --prod</span>
                  <span className="ml-auto text-emerald-400 font-semibold">READY</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expanded Core Technologies Stack (Online + Offline + Excel/Sheets/Power BI) */}
        <div className="mt-14 pt-8 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <h2
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="text-lg sm:text-xl font-bold text-white"
            >
              Core Technologies &amp; Stack
            </h2>
            <span className="text-xs text-slate-400">
              Online Web • Offline ERP • Data &amp; BI Automation
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TECH_GROUPS.map((group, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/30 transition"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-sm font-bold text-white">{group.title}</h3>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {group.badge}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300"
                    >
                      <i className={`${tech.icon} text-emerald-400`}></i>
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="bg-slate-900/40 border-t border-slate-800 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              About Us
            </span>
            <h2
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="mt-2 text-2xl sm:text-3xl font-bold text-white"
            >
              Building Practical Online &amp; Offline Solutions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
              Founded by <strong className="text-slate-200">Ahsan Ali</strong>, AhsanLab.dev helps shops, businesses, consultants, and startups work smarter with responsive websites, custom ERP software, and automated Excel, Google Sheets &amp; Power BI reporting.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
              <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">Online + Offline</p>
              <p className="text-xs text-slate-400 mt-1">Web &amp; Local ERP Apps</p>
            </div>
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
              <p className="text-xl sm:text-2xl font-extrabold text-cyan-400">BI + Data</p>
              <p className="text-xs text-slate-400 mt-1">Excel • Sheets • Power BI</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section — Eye-Catchy Horizontal Carousel with Left/Right Arrows */}
      <section id="services" className="bg-slate-900/50 border-y border-slate-800 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-5">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                What We Build
              </span>
              <h2
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className="text-2xl sm:text-3xl font-bold text-white mt-1"
              >
                Services
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-400">
                Swipe or use arrows to explore more services →
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollRow(servicesScrollRef, "left")}
                aria-label="Scroll services left"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 hover:border-emerald-400 text-slate-200 hover:text-emerald-400 flex items-center justify-center transition cursor-pointer"
              >
                <i className="fa-solid fa-chevron-left text-xs"></i>
              </button>
              <button
                type="button"
                onClick={() => scrollRow(servicesScrollRef, "right")}
                aria-label="Scroll services right"
                className="w-9 h-9 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center transition cursor-pointer"
              >
                <i className="fa-solid fa-chevron-right text-xs"></i>
              </button>
            </div>
          </div>

          <div
            ref={servicesScrollRef}
            className="flex flex-nowrap gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
          >
            {SERVICES.map((svc, idx) => (
              <div
                key={idx}
                className={`snap-start shrink-0 w-[280px] sm:w-[320px] p-6 rounded-2xl bg-gradient-to-br ${svc.accent} border bg-slate-900/90 hover:-translate-y-1 transition flex flex-col justify-between shadow-lg`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-950/70 border border-white/10 flex items-center justify-center text-xl">
                      <i className={svc.icon}></i>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/70 text-white border border-white/10">
                      {svc.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{svc.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {svc.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {svc.points.map((pt, pIdx) => (
                    <span
                      key={pIdx}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-950/70 text-slate-200"
                    >
                      ✓ {pt}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section — Horizontal Carousel with Left/Right Arrows */}
      <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-5 py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Portfolio Work
            </span>
            <h2
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="text-2xl sm:text-3xl font-bold text-white mt-1"
            >
              Featured Projects
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Swipe left or right to view all projects →
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollRow(projectsScrollRef, "left")}
              aria-label="Scroll projects left"
              className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 hover:border-emerald-400 text-slate-200 hover:text-emerald-400 flex items-center justify-center transition cursor-pointer"
            >
              <i className="fa-solid fa-chevron-left text-xs"></i>
            </button>
            <button
              type="button"
              onClick={() => scrollRow(projectsScrollRef, "right")}
              aria-label="Scroll projects right"
              className="w-9 h-9 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center transition cursor-pointer"
            >
              <i className="fa-solid fa-chevron-right text-xs"></i>
            </button>
          </div>
        </div>

        <div
          ref={projectsScrollRef}
          className="flex flex-nowrap gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
        >
          {PROJECTS.map((proj, idx) => (
            <div
              key={idx}
              className="snap-start shrink-0 w-[280px] sm:w-[330px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition flex flex-col"
            >
              <div className={`h-40 bg-gradient-to-br ${proj.gradient} flex items-center justify-center`}>
                <i className={`${proj.icon} text-4xl ${proj.iconColor}`}></i>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                  {proj.category}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-white">{proj.title}</h3>
                <p className="mt-2 text-sm text-slate-400 flex-1">{proj.desc}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
                >
                  Request Demo <i className="fa-solid fa-arrow-right text-xs"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Reviews / Feedback — Horizontal Carousel + Arrows + Original Review Link + Add Review */}
      <section id="reviews" className="bg-slate-900/50 border-y border-slate-800 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-5">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Verified Feedback
              </span>
              <h2
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                className="text-2xl sm:text-3xl font-bold text-white mt-1"
              >
                Customer Reviews &amp; Feedback
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-400">
                Swipe to read more &amp; click &ldquo;View Original Review&rdquo; to verify →
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRow(reviewsScrollRef, "left")}
                aria-label="Scroll reviews left"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 hover:border-emerald-400 text-slate-200 hover:text-emerald-400 flex items-center justify-center transition cursor-pointer"
              >
                <i className="fa-solid fa-chevron-left text-xs"></i>
              </button>
              <button
                type="button"
                onClick={() => scrollRow(reviewsScrollRef, "right")}
                aria-label="Scroll reviews right"
                className="w-9 h-9 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center transition cursor-pointer"
              >
                <i className="fa-solid fa-chevron-right text-xs"></i>
              </button>
              <button
                type="button"
                onClick={() => setShowReviewModal(true)}
                className="ml-1 inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs sm:text-sm px-4 py-2 rounded-lg transition cursor-pointer"
              >
                <i className="fa-solid fa-plus"></i>
                <span>Add Review</span>
              </button>
            </div>
          </div>

          <div
            ref={reviewsScrollRef}
            className="flex flex-nowrap gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
          >
            {reviews.map((review, index) => (
              <div
                key={index}
                className="snap-start shrink-0 w-[285px] sm:w-[340px] p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1 text-amber-400 text-sm">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <i key={i} className="fa-solid fa-star"></i>
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-700 text-slate-300">
                      {review.source}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-white text-sm">{review.name}</p>
                    <p className="text-xs text-slate-400">{review.role}</p>
                  </div>
                  <a
                    href={review.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5 rounded-lg shrink-0 transition"
                  >
                    <span>View Original</span>
                    <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Add a Client Review</h3>
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="text-slate-400 hover:text-white text-lg cursor-pointer"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="e.g. Kamran Raza"
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Business / Role
                  </label>
                  <input
                    type="text"
                    value={reviewerRole}
                    onChange={(e) => setReviewerRole(e.target.value)}
                    placeholder="e.g. Founder"
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Platform
                  </label>
                  <select
                    value={reviewerSource}
                    onChange={(e) => setReviewerSource(e.target.value)}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                  >
                    <option value="Google Business">Google Business</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Instagram">Instagram</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Original Review Link (Optional)
                </label>
                <input
                  type="url"
                  value={reviewerSourceUrl}
                  onChange={(e) => setReviewerSourceUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Rating (1 to 5 Stars)
                </label>
                <select
                  value={reviewerRating}
                  onChange={(e) => setReviewerRating(Number(e.target.value))}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                >
                  <option value={5}>5 Stars — Excellent</option>
                  <option value={4}>4 Stars — Very Good</option>
                  <option value={3}>3 Stars — Good</option>
                  <option value={2}>2 Stars — Fair</option>
                  <option value={1}>1 Star — Needs Work</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Your Feedback *
                </label>
                <textarea
                  rows={3}
                  required
                  value={reviewerComment}
                  onChange={(e) => setReviewerComment(e.target.value)}
                  placeholder="Share your experience with AhsanLab.dev..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              {reviewSuccess && (
                <p className="text-xs text-emerald-400 font-medium">
                  Review added successfully!
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-700 text-sm text-slate-300 hover:bg-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm cursor-pointer"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Location, Address & Social Links Section */}
      <section id="location" className="max-w-6xl mx-auto px-4 sm:px-5 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="text-2xl sm:text-3xl font-bold text-white"
            >
              Connect &amp; Follow
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Stay updated with recent work, software demos, and business updates across our channels.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3.5">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/60 transition"
              >
                <i className="fa-brands fa-facebook text-2xl text-blue-500"></i>
                <span className="font-medium text-sm text-white">Facebook</span>
              </a>

              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-pink-500/60 transition"
              >
                <i className="fa-brands fa-instagram text-2xl text-pink-500"></i>
                <span className="font-medium text-sm text-white">Instagram</span>
              </a>

              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400/60 transition"
              >
                <i className="fa-brands fa-tiktok text-2xl text-cyan-400"></i>
                <span className="font-medium text-sm text-white">TikTok</span>
              </a>

              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-400/60 transition"
              >
                <i className="fa-brands fa-x-twitter text-2xl text-sky-400"></i>
                <span className="font-medium text-sm text-white">Twitter (X)</span>
              </a>
            </div>

            <div className="mt-6 p-5 rounded-xl bg-slate-900 border border-slate-800">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h3 className="font-semibold text-white flex items-center gap-2">
                    <i className="fa-solid fa-location-dot text-emerald-400"></i>
                    Google Business Location
                  </h3>
                  <p className="text-sm font-medium text-slate-200 mt-1.5">
                    {ADDRESS}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    View our location and get directions on Google Maps.
                  </p>
                </div>
                <a
                  href={GOOGLE_BUSINESS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-emerald-400 hover:text-emerald-300 underline underline-offset-4 shrink-0"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 h-80 sm:h-96">
            <iframe
              title="Google Business Map - Old Kahna, Main Ferozpur Road, Lahore"
              src={GOOGLE_MAP_EMBED_URL}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Us & Get Notified Form Section */}
      <section id="contact" className="bg-slate-900/50 border-t border-slate-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-5">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
              <i className="fa-solid fa-bell"></i>
              Get Notified &amp; Contact Us
            </span>
            <h2
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              className="text-2xl sm:text-3xl font-bold text-white"
            >
              Start Your Project
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Enter your name, email, phone number, and comment below to get notified or send your project inquiry directly.
            </p>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-5 shadow-xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Phone / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="+92 3XX XXXXXXX"
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Comment / Project Details *
              </label>
              <textarea
                rows={4}
                required
                value={clientComment}
                onChange={(e) => setClientComment(e.target.value)}
                placeholder="Tell us about your website, ERP, Excel/Google Sheets, or Power BI requirement..."
                className="w-full rounded-lg bg-slate-950 border border-slate-700 px-4 py-3 text-sm text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={getNotified}
                onChange={(e) => setGetNotified(e.target.checked)}
                className="w-4 h-4 rounded accent-emerald-500"
              />
              <span>Get notified about new software releases, ERP updates &amp; offers</span>
            </label>

            {contactSubmitted && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-300 flex flex-wrap items-center justify-between gap-3">
                <span>
                  Shukriya <strong>{clientName}</strong>! Aapki request receive ho gayi hai.
                </span>
                <button
                  type="button"
                  onClick={sendInquiryToWhatsApp}
                  className="inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs px-3.5 py-2 rounded-lg cursor-pointer"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                  Send Details on WhatsApp
                </button>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-6 py-3 rounded-lg transition cursor-pointer"
                >
                  <i className="fa-solid fa-paper-plane"></i>
                  <span>Submit &amp; Get Notified</span>
                </button>

                <button
                  type="button"
                  onClick={sendInquiryToWhatsApp}
                  className="inline-flex items-center gap-2 border border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-300 font-semibold px-5 py-3 rounded-lg transition cursor-pointer"
                >
                  <i className="fa-brands fa-whatsapp text-lg"></i>
                  <span>Direct WhatsApp</span>
                </button>
              </div>

              <a
                href={`mailto:${EMAIL}`}
                className="text-sm text-slate-400 hover:text-emerald-400 inline-flex items-center gap-2"
              >
                <i className="fa-solid fa-envelope"></i>
                <span>{EMAIL}</span>
              </a>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 px-4 text-center text-xs sm:text-sm text-slate-500 space-y-1">
        <p>&copy; {new Date().getFullYear()} AhsanLab.dev — Built by Ahsan Ali.</p>
        <p className="text-slate-400">{ADDRESS}</p>
      </footer>

      {/* Floating WhatsApp Button (Bottom-Right Corner) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-40 w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/30 flex items-center justify-center text-2xl transition transform hover:scale-105"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>
    </div>
  );
}
