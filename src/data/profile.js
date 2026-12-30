// Personal info, copied from the Notion pages "Home" and "Get to know me".
// TODO: fill in CONTACT and SOCIAL — Notion has no contact details yet.

export const PROFILE = {
  name: "Nguyen Van Toan",
  shortName: "Toan",
  role: "UI/UX Designer",
  location: "Hanoi, Vietnam",
  tagline:
    "As a UI/UX designer, I'm passionate about creating impactful design solutions that strike a balance between business effectiveness and user experience.",
  intro:
    "Hey there! I'm a Vietnamese-born designer who lives a freestyle life and is passionate about digital product design.",
  story:
    "With over 4 years of hands-on experience in digital products, my goal is to deliver user-friendly, intuitive, and engaging interfaces.",
  portrait: "/images/about/portrait.jpg",
};

// Leave a value empty ("") until you have it; the site shows "Coming soon".
export const CONTACT = {
  email: "Nguyentoan0710201@gmail.com",
  phone: "0974872719",
  linkedin: "https://www.linkedin.com/in/nguyen-toan-752082282/",
};

export const SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nguyen-toan-752082282/" },
  { label: "Behance", href: "" },
  { label: "Dribbble", href: "" },
];

// "Archive" table from Notion, newest first.
export const EXPERIENCE = [
  {
    time: "2025 — Now",
    role: "Product Designer",
    place: "OpenCommerce Group",
    description:
      "Design an intuitive AI-powered campaign creation flow on PrintBase to streamline seller workflows.",
  },
  {
    time: "2025",
    role: "UX Design Student",
    place: "UX Foundation",
    description:
      "Psychology in UX Design: transition from traditional saving to goal-based saving on the Tikop app.",
  },
  {
    time: "2024 — 2025",
    role: "UI/UX Designer",
    place: "Vnext Software",
    description:
      "Create user-friendly, intuitive, and engaging interface designs.",
  },
  {
    time: "2023 — 2024",
    role: "UX Designer",
    place: "Bond VietNam",
    description:
      "Optimize the business workflow for the My Viettel app and the Saymee app.",
  },
  {
    time: "2023",
    role: "Sales Executive",
    place: "Vconnex",
    description: "Provide smart home solutions for customers.",
  },
  {
    time: "2023",
    role: "UX Design Student",
    place: "UX Foundation",
    description:
      "User Experience Foundation: design solutions that help people prepare for married life.",
  },
  {
    time: "2023",
    role: "UI Design Student",
    place: "UX Foundation",
    description: "User Interface Foundation: redesign the Techcombank app.",
  },
  {
    time: "2022",
    role: "Student",
    place: "Thuong Mai University",
    description:
      "Graduated with a Bachelor's degree in Information Technology with honors.",
  },
  {
    time: "2021",
    role: "Student",
    place: "iPBO",
    description: "Completed the Business Analyst course at iPBO.",
  },
  {
    time: "2021",
    role: "Student",
    place: "IT Plus Academy",
    description: "Completed both the basic and advanced Photoshop courses.",
  },
];

export const CURRENT_ROLE = {
  company: "OpenCommerce Group",
  role: "Product Designer",
  period: "July 2025 — Present",
  paragraphs: [
    "At OpenCommerce Group (OCG), a technology company specializing in cross-border e-commerce enablement, I work as a Product Designer to help build an ecosystem that supports global merchants from store creation to fulfillment. Collaborating closely with Product Managers and the CEO, I drive business impact by defining product solutions. To ensure design decisions are user-centric, I partner with Customer Success Managers (CSMs) and Data Analysts (DAs) to gather user insights and conduct research.",
    "I collaborate closely with the engineering team to deliver complete, end-to-end products.",
    "By integrating AI agents into my workflow to maximize design productivity, I consistently deliver thoughtful, well-structured designs ahead of deadlines, keeping projects on track and earning positive feedback from team members and stakeholders.",
  ],
};

export const SKILLS = [
  {
    title: "UX Design",
    items: [
      "Desk research & in-depth interviews",
      "Empathy maps, personas, user flows, journey maps",
      "Design hypotheses & usability test scenarios",
      "Heuristic evaluation & usability testing",
      "Affinity mapping, impact matrix, JTBD",
      "Applying psychology in design",
    ],
  },
  {
    title: "Visual & Interaction",
    items: [
      "Visual research & competitive analysis",
      "UI guidelines & layouts",
      "High-fidelity UI",
      "High-fidelity prototyping",
      "Motion design",
    ],
  },
  {
    title: "AI Skills",
    items: [
      "AI-assisted brainstorming for UI concepts",
      "Proficient in using AI agents",
      "UI, motion & prototypes through AI agents",
      "Vibe coding",
    ],
  },
  {
    title: "Others",
    items: [
      "Reading client documentation",
      "Hosting design workshops",
      "Aligning requirements with project members",
    ],
  },
  {
    title: "Education",
    items: [
      "Thuong Mai University — Bachelor of Information Systems Management",
      "UX Foundation — UI Foundation, UX Foundation, Psychology in UX Design",
      "IT Plus Academy — Adobe Photoshop",
      "iPBO Academy — Business Analyst",
    ],
  },
];

// ---------------------------------------------------------------------------
// v2 (case-study layout) — structure learned from a reference portfolio:
// Hero positioning → Selected work → Experience → Playground → Testimonials
// → closing CTA that repeats the hero line.
// ---------------------------------------------------------------------------

export const HERO = {
  // Big statement (2 lines). Keep it short and specific to you.
  // Line one sits left with your portrait after it; line two sits right.
  lineOne: "Balance The",
  lineTwo: "Business & The User.",
  // Left column intro under the headline. TODO(Toan): viết lại đoạn giới thiệu.
  intro:
    "Hey there! I'm a Vietnamese-born designer who lives a freestyle life and is passionate about digital product design. With over 4 years of hands-on experience, I deliver user-friendly, intuitive and engaging interfaces.",
  positioning:
    "I turn complex product requirements into intuitive, end-to-end experiences that strike a balance between business effectiveness and user experience.",
  currently:
    "Currently: designing an AI-powered campaign creation flow on PrintBase at OpenCommerce Group.",
  // Set to false to hide the badge.
  openToWork: true,
  meta: [
    { label: "Role", value: "Product Designer · AI Workflow" },
    { label: "Experience", value: "4+ years in design" },
    { label: "Based in", value: "Hanoi, Vietnam" },
  ],
};

// Closing CTA, echoes the hero line.
export const CTA = {
  lineOne: "Got A Problem",
  lineTwo: "Worth Balancing?",
  text: "I'm open to Product Designer opportunities and conversations with teams building thoughtful products.",
};

// Work experience only (study & courses live in SKILLS → Education).
export const WORK_EXPERIENCE = EXPERIENCE.filter((item) =>
  ["Product Designer", "UI/UX Designer", "UX Designer"].includes(item.role),
);

// TODO(Toan): thay bằng lời nhận xét thật (lead, PM, đồng nghiệp) kèm link LinkedIn.
// Đừng để placeholder khi deploy. Item nào có `quote` rỗng sẽ bị ẩn;
// nếu cả mảng rỗng thì cả section Testimonials bị ẩn.
export const TESTIMONIALS = [
  {
    quote:
      "[Placeholder] Lời nhận xét từ PM / lead ở OpenCommerce Group, nói về cách bạn làm việc.",
    name: "[Tên người nhận xét]",
    role: "[Chức danh] @OpenCommerce Group",
    href: "",
    avatar: "/images/testimonials/testimonial_img_1.jpg",
    tone: "light",
  },
  {
    quote:
      "[Placeholder] Lời nhận xét từ đồng nghiệp ở Vnext Software.",
    name: "[Tên người nhận xét]",
    role: "[Chức danh] @Vnext Software",
    href: "",
    avatar: "/images/testimonials/testimonial_img_2.jpg",
    tone: "dark",
  },
  {
    quote:
      "[Placeholder] Lời nhận xét từ đồng nghiệp ở Bond VietNam.",
    name: "[Tên người nhận xét]",
    role: "[Chức danh] @Bond VietNam",
    href: "",
    avatar: "/images/testimonials/testimonial_img_3.jpg",
    tone: "light",
  },
];
