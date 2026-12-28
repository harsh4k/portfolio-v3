export const profile = {
  name: "Harshit Chauhan",
  role: "Software Developer",
  /**
   * The two giant words in the hero. The design's type size is tuned to these
   * words; src/styles/site.css scales it down to fit "Software".
   */
  heroTitle: ["Software", "Developer"],
  location: "Mumbai, India",
  availability: "Available for projects & roles",
  timeZone: "Asia/Kolkata",
  email: "harshitsinhchauhan250@gmail.com",
  /** `display` is what people read; `tel` is the dialable E.164 form for tel: links. */
  phone: { display: "+91 84549 63092", tel: "+918454963092" },
  since: 2024,
  school: "NMIMS Mumbai",
  stack: ["React", "TypeScript", "Next.js", "Three.js", "GSAP", "Tailwind", "Supabase", "Python"],
  /** Search results cut descriptions at about 155 characters; a test keeps it under that. */
  description:
    "Software developer and Computer Engineering student at NMIMS Mumbai, building production web apps, motion-led sites and local-first AI tools.",
  socials: [
    { label: "GitHub", handle: "harsh4k", url: "https://github.com/harsh4k" },
    {
      label: "LinkedIn",
      handle: "harshit-chauhan",
      url: "https://www.linkedin.com/in/harshit-chauhan-17a898364/",
    },
  ],
  resume: { pdf: "/resume.pdf", docx: "/Harshit_Resume.docx" },
  /**
   * The studio Harshit runs: the Studio section, the footer link and the
   * JSON-LD employer. Every line is taken from archeos.in; keep it in step
   * with that site rather than writing new claims here.
   */
  studio: {
    name: "Archeos Studio",
    url: "https://archeos.in/",
    host: "archeos.in",
    tagline: ["Built to hold.", "Made to move."],
    motto: "Origin × Motion × Security",
    summary:
      "My web studio in Mumbai. I design and build every website myself, from the first brief to launch: company websites, online stores and web apps.",
    services: [
      "Web design",
      "UI / UX design",
      "Software development",
      "App development",
      "SaaS products",
      "3D & motion",
    ],
    process: [
      { mark: "Survey", detail: "Your goals, audience & written brief" },
      { mark: "Draft", detail: "Agree the layout, budget & scope" },
      { mark: "Build", detail: "Review your working website as we build" },
      { mark: "Inspect", detail: "Test usability, speed & data protection" },
    ],
    /** Projects from src/content/projects.json shown under the studio, with the label archeos.in gives each. */
    work: [
      { id: "velsaro", label: "Commerce" },
      { id: "coffee-digital", label: "Brand website" },
      { id: "nexcart", label: "Own product" },
    ],
    email: "archeos.studios@gmail.com",
    instagram: { handle: "@archeos.studio", url: "https://www.instagram.com/archeos.studio/" },
  },
} as const;

/**
 * The "Hire me" link. The subject is percent-encoded: an unencoded space ends
 * the subject early in some mail clients.
 */
/** The phone number as a tel: link. */
export const callMe = `tel:${profile.phone.tel}`;

export const hireMe = `mailto:${profile.email}?subject=${encodeURIComponent("Hello Harshit")}`;

/**
 * The Highlights grid. Each `slot` is the modifier class the design's
 * stylesheet uses to place that cell, so the order and slots must stay paired.
 * `burst` picks the doodle a cell throws on hover or tap
 * (public/images/burst/<burst>.svg).
 */
export const highlights = [
  { slot: "webby2025", burst: "spark", kind: "text", lines: ["NamasteDev Hackathon 2026", "Top 17 Winner"] },
  { slot: "awwwards", burst: "face", kind: "counter", name: "SHIPPED", counters: ["11 Projects", "Production"] },
  { slot: "netMag2016", burst: "code", kind: "text", lines: ["Synapical", "Software Developer Intern"] },
  { slot: "fwa", burst: "face", kind: "counter", name: "SPORTS", counters: ["Football", "Volleyball"] },
  {
    slot: "commArt2017",
    burst: "spark",
    kind: "text",
    lines: ["Off the clock: gaming, anime, Marvel,", "sci-fi and How I Met Your Mother"],
  },
  { kind: "blank" },
  { slot: "cssda", burst: "spark", kind: "counter", name: "DEGREE", counters: ["NMIMS Mumbai", "B.Tech CE"] },
  { slot: "gsapOct2024", burst: "spark", kind: "text", lines: ["3D & WebGL Experiences", "Interactive Canvas Motion"] },
  {
    slot: "gsapNov2024",
    burst: "bug",
    kind: "text",
    lines: ["Local AI & Voice Tools", "Tauri, Rust & Node Pipelines"],
  },
  { slot: "CSSDA2016", burst: "bug", kind: "text", lines: [`Based in ${profile.location}`, profile.availability] },
  { slot: "CSSDA2015", burst: "face", kind: "text", lines: ["Space-Inspired Visuals", "Futuristic Design"] },
] as const;

/**
 * The gates in the Toolkit section (src/components/ScrollScene.astro, rail
 * scene), in order along the track: the areas of the stack, so it doesn't
 * repeat the About highlights.
 */
export const toolkit = [
  { mark: "Frontend", title: "React · Next.js · TypeScript", detail: "Typed interfaces, styled with Tailwind" },
  { mark: "Motion", title: "GSAP · Three.js", detail: "Scroll-led motion and WebGL scenes" },
  { mark: "Backend", title: "Supabase · Node", detail: "Auth, data and APIs behind the apps" },
  { mark: "AI tools", title: "Python · Tauri · Rust", detail: "Local-first AI and voice tools" },
  { mark: "Delivery", title: "Git · CI · Playwright", detail: "Checked and tested on every push" },
] as const;

/** The steps of the Helix Dive section (src/components/HelixDive.astro), top to bottom. */
export const workSteps = [
  { mark: "Idea", detail: "Find the real problem and who has it" },
  { mark: "Design", detail: "Sketch the flow, the motion and the system" },
  { mark: "Build", detail: "Typed, tested code in small steps" },
  { mark: "Test", detail: "On real phones, slow networks and screen readers" },
  { mark: "Ship", detail: "Deploy, measure, and keep improving" },
] as const;
