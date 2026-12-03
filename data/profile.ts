// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Syukra Wahyu Ramadhan",
  shortName: "Syukra",
  role: "Software Engineer · iOS & Backend",
  // The positioning line. It is repeated in the hero, section intros and footer.
  tagline: "I build iOS apps in Swift, and the backends that keep them running.",
  kicker: "iOS Engineer at Apple Developer Academy @ BINUS",
  bio: "Backend developer (Go, Node.js) who is now also building iOS apps with Swift. I enjoy tinkering and trying new things.",
  summary:
    "Informatics Engineering graduate from Institut Teknologi Sepuluh Nopember (ITS) with hands-on experience designing scalable APIs in Golang and JavaScript, and building intuitive mobile experiences with Swift and SwiftUI. I care about software that is reliable, secure, and maintainable.",
  openTo: "Open to Software Engineer, iOS, and Backend roles",
  photo: "/images/profile.jpg",
  cv: "/CV_Syukra_Wahyu_Ramadhan.pdf",
  email: "sukrawahyu@gmail.com",
  github: "https://github.com/MyNameIsSyukra",
  linkedin: "https://www.linkedin.com/in/syukra-wahyu-ramadhan/",
  certificates:
    "https://drive.google.com/drive/folders/1XFTjN8-WH7A7xEB4FKb-bXqIcKHdXiK5?usp=drive_link",
};

export const stats = [
  { value: "40+", label: "REST API services built for a hospital platform" },
  { value: "6+", label: "iOS apps shipped at Apple Developer Academy" },
  { value: "10+", label: "legacy backend features re-engineered" },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "Junior iOS Engineer",
    org: "Apple Developer Academy @ BINUS Tangerang",
    period: "Mar 2026 – Present",
    points: [
      "Developing 6+ iOS apps through challenge-based projects, turning product requirements and design concepts into working mobile experiences with Swift and SwiftUI.",
      "Designing reusable UI components and app architecture using MVVM, clean architecture, and accessibility best practices.",
      "Researching, prototyping, debugging, and iterating on features in cross-functional teams to deliver end-to-end solutions on deadline.",
    ],
    tags: ["Swift", "SwiftUI", "MVVM", "Clean Architecture", "Accessibility"],
  },
  {
    role: "Back End Developer",
    org: "RSUD Syarifah Ambani Rato Ebu",
    period: "Aug 2025 – Present",
    points: [
      "Re-engineering 10+ backend features by migrating a legacy CodeIgniter system to JavaScript/Express.js, improving maintainability and moving to a modern backend architecture.",
      "Analyzing legacy workflows and implementing secure, testable RESTful services with solid version control and debugging practices.",
    ],
    tags: ["JavaScript", "Express.js", "REST API", "Legacy Migration"],
  },
  {
    role: "Back End Developer Intern",
    org: "BPSDM Kementerian Kominfo",
    period: "Sep 2024 – Dec 2024",
    points: [
      "Built the backend for SERASI (Soetomo Early Risk Anticipation of Stunting Infant), a platform that helps hospital executives monitor stunting prevention through web and mobile apps.",
      "Delivered 40+ RESTful API services with TypeScript (NestJS) and PostgreSQL, powering data exchange between the server, admin dashboard, and mobile app.",
    ],
    tags: ["TypeScript", "NestJS", "PostgreSQL", "REST API"],
  },
  {
    role: "Cloud Computing Cohort",
    org: "Bangkit Academy 2024 by Google, GoTo, Traveloka",
    period: "Feb 2024 – Jun 2024",
    points: [
      "Deployed and managed applications on Google Cloud Platform, including infrastructure setup, monitoring, and API deployment.",
      "Built an agricultural solution combining machine learning, mobile, and cloud components, ranked Top 50 out of 588 product-track capstone projects.",
    ],
    tags: ["Google Cloud", "Cloud Run", "FastAPI"],
  },
  {
    role: "Lecturer Assistant",
    org: "Computer Networks · Operating Systems courses",
    period: "Feb 2024 – Dec 2024",
    points: [
      "Prepared lab materials, practical questions, and discussions on DNS, DHCP, wire crimping (Computer Networks), and IPC, Docker, and shell scripting (Operating Systems).",
    ],
    tags: ["Networking", "Linux", "Shell"],
  },
];

export type Project = {
  name: string;
  year: string;
  kind: string;
  role: string;
  image?: string;
  slug?: string; // has a case study at /work/<slug>
  links?: { label: string; href: string }[];
  description: string;
  highlights: string[];
  tags: string[];
  badge?: string;
};

export const projects: Project[] = [
  {
    name: "Stride",
    year: "2026",
    kind: "iOS",
    role: "iOS Developer",
    slug: "stride",
    image: "/images/stride.jpg",
    description:
      "A group motorcycle ride app: every rider live on one map, off-route alerts, and a group call that keeps working without cellular signal.",
    highlights: [
      "Live on the App Store, field-tested on a real group ride from BSD to Anyer.",
    ],
    tags: ["SwiftUI", "MapKit", "Core Location", "Wi-Fi Aware", "ActivityKit"],
    badge: "Top 49 · App Store",
    links: [{ label: "App Store", href: "https://apps.apple.com/id/app/stride-touring-app/id6835531980" }],
  },
  {
    name: "Meander",
    slug: "meander",
    year: "2026",
    kind: "iOS + Backend",
    role: "iOS & Backend Developer",
    image: "/images/meander.jpg",
    description:
      "Helps urban explorers discover hidden places and local communities through location-based quests, community events, and a personal journey journal.",
    highlights: [
      "Built the backend in Go (Gin + GORM): RESTful APIs for location-based quests, event discovery, auth, and a sequential quest system with photo evidence.",
      "Built iOS features such as the authentication flow and event joining, integrated with the backend.",
      "Ran product research to define target users, key features, and success metrics.",
    ],
    tags: ["Swift", "SwiftUI", "Go", "Gin", "GORM"],
  },
  {
    name: "iBrag",
    year: "2026",
    kind: "iOS",
    role: "iOS Developer",
    image: "/images/ibrag.jpg",
    description:
      "A running companion app that tracks your runs and suggests natural, confident poses with visual cues so runners can capture and share moments they are proud of.",
    highlights: [
      "Built camera capture, visual cues, and pose suggestion cards in SwiftUI.",
      "Ran UX research and user interviews to validate assumptions, then iterated through multiple rounds of user testing.",
    ],
    tags: ["Swift", "SwiftUI", "Camera", "UX Research"],
  },
  {
    name: "Tim Edu (Thesis)",
    year: "2025",
    kind: "Backend",
    role: "Backend Developer",
    image: "/images/timedu.jpg",
    description:
      "A microservices-based Learning Management System for English learning, re-engineered from Java Spring Boot to Go (Gin) for better performance, lower latency, and simpler maintenance.",
    highlights: [
      "Migrated services from Spring Boot to Gin and evaluated the performance gains.",
      "Built an automated grading service for multiple-choice assessments with instant results, plus assignment submission APIs with GORM.",
    ],
    tags: ["Go", "Gin", "GORM", "Microservices"],
  },
  {
    name: "WasiatD",
    year: "2024",
    kind: "Cloud + Backend",
    role: "Cloud Computing Engineer",
    image: "/images/wasiatd.jpg",
    description:
      "Watering System and Monitoring Plant with Disease Identification: real-time monitoring and disease detection for tomato plants, a home agriculture solution.",
    highlights: [
      "Built the API with FastAPI and deployed it on Google Cloud Run.",
    ],
    tags: ["Python", "FastAPI", "Cloud Run", "GCP"],
    badge: "Top 50 / 588 Capstone",
  },
  {
    name: "Brick Breaker",
    year: "2022",
    kind: "Game",
    role: "Developer",
    image: "/images/brick.jpg",
    description:
      "A three-level brick breaker game built in Java with OOP principles and Scene Builder for the Object-Oriented Programming course.",
    highlights: [],
    tags: ["Java", "OOP", "Scene Builder"],
  },
];

export const skills = [
  { group: "iOS", items: ["Swift", "SwiftUI", "MVVM", "Clean Architecture", "Accessibility"] },
  { group: "Backend", items: ["Go", "Gin", "GORM", "Node.js", "Express.js", "TypeScript", "NestJS", "Python", "FastAPI", "PHP", "Laravel"] },
  { group: "Data & Infra", items: ["SQL", "PostgreSQL", "Google Cloud", "Git", "Linux", "Shell / Bash"] },
  { group: "Web", items: ["JavaScript", "HTML", "CSS"] },
];

export const certifications = [
  "The Bits and Bytes of Computer Networking (Coursera)",
  "Become Google Cloud Engineer (Dicoding)",
];

export const languages = ["Bahasa Indonesia (Native)", "English (TOEFL ITP 553)"];

export const education = {
  school: "Institut Teknologi Sepuluh Nopember (ITS)",
  degree: "Bachelor's Degree, Informatics Engineering",
  period: "Aug 2021 – Sep 2025",
  gpa: "3.56 / 4.00",
};

export const organizations = [
  {
    role: "Head of Training Division",
    org: "HMTC ITS (Informatics Student Association)",
    period: "2024",
    text: "Led the association's core training programs, LKMM leadership training and Basic Media Schooling, managing logistics, team roles, and participant engagement.",
  },
  {
    role: "Vice Chairman, Equipment Division",
    org: "Schematics 2023",
    period: "2023",
    text: "Co-led operations and logistics for a national IT event with 3,000+ attendees: scheduling, vendors, transport, and on-site setup.",
  },
  {
    role: "Staff, Equipment Division",
    org: "Schematics 2022",
    period: "2022",
    text: "Coordinated equipment, permits, and logistics for Schematics NLC, NPC, NST, and REEVA.",
  },
];
