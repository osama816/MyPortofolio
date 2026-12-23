import pmsImage from "../assets/pms.png";
import blogImage from "../assets/blog.png";
import ecommersImage from "../assets/ecommers.png";
import rentsImage from "../assets/rants.png";
import coursesImage from "../assets/courses.png";
import blogLaravelImage from "../assets/blog_laravel.png";
import frontendEcommerceImage from "../assets/frontend_E-commerce.png";
import mealmainImage from "../assets/mealmain.png";
import boslaImage from "../assets/bosla.jpg";
import noorAlmamlakaImage from "../assets/noor-almamlaka.jpg";
import atamnImage from "../assets/atamn.jpg";

import backendCert from "../assets/php.png";
import ibmCert from "../assets/IBM.jpg";
import databaseCert from "../assets/database.jpg";
import ntiCert from "../assets/NTI.jpg";
import awsCert from "../assets/aws.png";
import aws02Cert from "../assets/AWS02.jpg";
import itiCert from "../assets/iti.png";
import livewireLogo from "../assets/livewire.png";

export const PROFILE = {
  name: "Osama Elgendy",
  shortName: "Osama",
  role: "Full-Stack Software Engineer",
  subRole: ".NET • Laravel • React • Angular • GenAI",
  location: "Elbehira, Egypt",
  coordinates: "31.04° N, 30.47° E",
  email: "elgendyo240@gmail.com",
  phone: "+20 120 266 5670",
  whatsapp: "https://wa.me/201202665670",
  cvUrl:
    "https://drive.google.com/drive/folders/1hLOcMJzoxmcPvf7v6xOgi6PnhM3NY7IU?usp=sharing",
  experienceYears: "3+",
  bio: "I architect and ship production-ready digital platforms from database schema to kinetic front-end interaction. Combining .NET Core and Laravel backends with React and Angular interfaces, I turn complex business logic into memorable user experiences.",
  socialLinks: [
    {
      name: "GitHub",
      icon: "fa-brands fa-github",
      url: "https://github.com/osama816",
      color: "#6e5494",
    },
    {
      name: "LinkedIn",
      icon: "fa-brands fa-linkedin-in",
      url: "https://www.linkedin.com/in/osama-elgendy-416329331/",
      color: "#0A66C2",
    },
    {
      name: "WhatsApp",
      icon: "fa-brands fa-whatsapp",
      url: "https://wa.me/201202665670",
      color: "#25D366",
    },
    {
      name: "Facebook",
      icon: "fa-brands fa-facebook-f",
      url: "https://www.facebook.com/share/1A3jrR5dwM/",
      color: "#1877F2",
    },
  ],
};

export const FLAGSHIP_PROJECTS = [
  {
    id: "bosla",
    index: "01",
    title: "Bosla",
    subtitle: "The #1 Professional Consulting Platform",
    badge: "ITI Graduation Project • .NET",
    badgeTone: "cyan",
    category: "Full-Stack",
    imageUrl: boslaImage,
    previewLink: "https://boslaa.vercel.app/",
    githubLink: "",
    accent: "#38BDF8",
    gradient: "from-sky-500/20 via-indigo-500/10 to-transparent",
    tags: ["ITI Graduation", ".NET", "React", "Tailwind", "Bilingual"],
    summary:
      "Built as my ITI Full-Stack & GenAI (.NET Track) graduation project — an end-to-end consulting marketplace connecting clients with verified specialists via real-time video, chat, and messaging.",
    highlights: [
      "Architected scalable .NET REST APIs with secure role-based authentication and consultation booking workflows.",
      "Designed a bilingual (EN/AR) responsive interface tailored for frictionless specialist discovery and scheduling.",
      "Integrated real-time communication flows and clean domain separation across client and specialist portals.",
    ],
  },
  {
    id: "noor-almamlaka",
    index: "02",
    title: "Noor Al-Mamlaka",
    subtitle: "National Media, Cultural & Tourism Showcase",
    badge: "Freelance Production",
    badgeTone: "amber",
    category: "Freelance",
    imageUrl: noorAlmamlakaImage,
    previewLink: "https://xn--mgbew7eeagaeu.com/en",
    githubLink: "",
    accent: "#F59E0B",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    tags: ["Freelance", "Bilingual", "Tourism", "Responsive", "Modern UI"],
    summary:
      "A bespoke freelance media, cultural, and tourism showcase celebrating Saudi Arabia's heritage, national identity, tourism cards, and strategic partners in both Arabic and English.",
    highlights: [
      "Delivered an editorial, desert-warm visual narrative with seamless RTL/LTR bilingual routing.",
      "Engineered responsive section choreography and interactive destination/tourism card showcases.",
      "Optimized asset loading, typography hierarchy, and production deployment on a custom Arabic IDN domain.",
    ],
  },
  {
    id: "atamn-qr",
    index: "03",
    title: "Atamn QR",
    subtitle: "Smart Medical Emergency QR Platform",
    badge: "Freelance Production",
    badgeTone: "emerald",
    category: "Freelance",
    imageUrl: atamnImage,
    previewLink: "https://atamnqr.com/",
    githubLink: "",
    accent: "#10B981",
    gradient: "from-emerald-500/20 via-sky-500/10 to-transparent",
    tags: ["Freelance", "QR Medical", "Healthcare", "RTL", "Responsive"],
    summary:
      "Egypt's smart medical safety platform delivering QR-powered emergency wristbands and medical ID cards so critical patient data is accessible in 3 seconds during emergencies.",
    highlights: [
      "Crafted a trust-driven Arabic RTL product experience focused on rapid emergency clarity and conversions.",
      "Structured clear ordering workflows, feature walkthroughs, and animated live-trust metrics.",
      "Engineered fast mobile-first delivery so QR scans resolve cleanly under low-connectivity conditions.",
    ],
  },
];

export const ARCHIVE_PROJECTS = [
  {
    id: "booking-courses",
    title: "Booking Courses",
    badge: "Laravel • Livewire",
    category: "Full-Stack",
    imageUrl: coursesImage,
    tags: ["Laravel", "Livewire", "Payment", "Real Time", "API", "Tailwind", "MySQL"],
    previewLink: "https://courseway.wuaze.com/",
    githubLink: "https://github.com/osama816/Courses_laravel.git",
    summary:
      "Full-featured e-learning & course reservation platform with live interactivity, online payment integration, and MySQL persistence.",
  },
  {
    id: "mealmain",
    title: "MealMain",
    badge: "Frontend UI",
    category: "Frontend",
    imageUrl: mealmainImage,
    tags: ["Tailwind", "HTML", "CSS", "JS"],
    previewLink: "https://mealsmind.vercel.app",
    githubLink: "https://github.com/osama816/mealmain.git",
    summary:
      "Modern culinary discovery and meal-planning web app with responsive Tailwind layouts and interactive recipe browsing.",
  },
  {
    id: "blog-ecommerce",
    title: "Blog & Ecommerce",
    badge: "PHP OOP • MySQL",
    category: "Backend & PHP",
    imageUrl: ecommersImage,
    tags: ["HTML", "OOP", "PHP", "CSS", "Bootstrap", "MySQL"],
    previewLink: "https://electroworld.kesug.com/index.php?page=home&i=1",
    githubLink: "https://github.com/elkhokh/E-Commerce-Electronics.git",
    summary:
      "Combined electronics storefront and editorial blog built with object-oriented PHP, Bootstrap, and relational MySQL storage.",
  },
  {
    id: "frontend-ecommerce",
    title: "Frontend E-Commerce",
    badge: "Frontend UI",
    category: "Frontend",
    imageUrl: frontendEcommerceImage,
    tags: ["HTML5", "Tailwind", "JavaScript", "CSS"],
    previewLink: "https://shopco-shop.vercel.app",
    githubLink: "https://github.com/osama816/ecommerse_frontend.git",
    summary:
      "High-conversion retail storefront prototype featuring dynamic cart state, product filtering, and responsive Tailwind design.",
  },
  {
    id: "blog-laravel",
    title: "Blog Laravel",
    badge: "Laravel • API",
    category: "Full-Stack",
    imageUrl: blogLaravelImage,
    tags: ["Laravel", "Livewire", "Tailwind", "API", "MySQL"],
    previewLink: "",
    githubLink: "https://github.com/osama816/Blog_Laravel.git",
    summary:
      "Modern publishing platform powered by Laravel, Livewire reactive components, REST APIs, and Tailwind CSS.",
  },
  {
    id: "blog-php",
    title: "Blog App (PHP Native)",
    badge: "PHP Native",
    category: "Backend & PHP",
    imageUrl: blogImage,
    tags: ["HTML", "CSS", "PHP", "Bootstrap", "MySQL"],
    previewLink: "https://blog0.wuaze.com",
    githubLink: "https://github.com/osama816/blog_app.git",
    summary:
      "Custom MVC-style native PHP blogging engine supporting authentication, article publishing, and MySQL CRUD workflows.",
  },
  {
    id: "shop-store",
    title: "Shop Store (PHP Native)",
    badge: "PHP Native",
    category: "Backend & PHP",
    imageUrl: pmsImage,
    tags: ["HTML", "CSS", "PHP", "Bootstrap", "JSON"],
    previewLink: "https://pmsstore.wuaze.com/index.php?i=3",
    githubLink: "https://github.com/osama816/pms_store.php.git",
    summary:
      "Lightweight product management and storefront application built with native PHP and JSON-backed catalog persistence.",
  },
  {
    id: "elabd-rentals",
    title: "Elabd Rentals",
    badge: "PHP OOP • MySQL",
    category: "Backend & PHP",
    imageUrl: rentsImage,
    tags: ["HTML", "Bootstrap", "CSS", "OOP", "PHP", "MySQL"],
    previewLink: "https://elabd-rentals.wuaze.com/?i=1",
    githubLink: "https://github.com/osama816/eladb-rentals.git",
    summary:
      "Property & asset rental management platform crafted in OOP PHP and MySQL with booking dashboards.",
  },
];

export const SKILLS = [
  {
    id: "dotnet",
    title: ".NET Core",
    category: "Backend",
    level: "Core Stack",
    accent: "#512BD4",
    iconKey: "dotnet",
  },
  {
    id: "csharp",
    title: "C#",
    category: "Backend",
    level: "Core Stack",
    accent: "#239120",
    iconKey: "csharp",
  },
  {
    id: "laravel",
    title: "Laravel",
    category: "Backend",
    level: "Core Stack",
    accent: "#FF2D20",
    iconKey: "laravel",
  },
  {
    id: "php",
    title: "PHP",
    category: "Backend",
    level: "Core Stack",
    accent: "#777BB4",
    iconKey: "php",
  },
  {
    id: "livewire",
    title: "Livewire",
    category: "Backend",
    level: "Full-Stack",
    accent: "#FB70A9",
    iconUrl: livewireLogo,
  },
  {
    id: "react",
    title: "React",
    category: "Frontend",
    level: "Core Stack",
    accent: "#61DAFB",
    iconKey: "react",
  },
  {
    id: "angular",
    title: "Angular",
    category: "Frontend",
    level: "Core Stack",
    accent: "#DD0031",
    iconKey: "angular",
  },
  {
    id: "typescript",
    title: "TypeScript",
    category: "Frontend",
    level: "Core Stack",
    accent: "#3178C6",
    iconKey: "typescript",
  },
  {
    id: "javascript",
    title: "JavaScript",
    category: "Frontend",
    level: "Core Stack",
    accent: "#F7DF1E",
    iconKey: "javascript",
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    category: "Frontend",
    level: "UI System",
    accent: "#38BDF8",
    iconKey: "tailwind",
  },
  {
    id: "bootstrap",
    title: "Bootstrap",
    category: "Frontend",
    level: "UI System",
    accent: "#7952B3",
    iconKey: "bootstrap",
  },
  {
    id: "html",
    title: "HTML5",
    category: "Frontend",
    level: "Foundation",
    accent: "#E34F26",
    iconKey: "html",
  },
  {
    id: "css",
    title: "CSS3",
    category: "Frontend",
    level: "Foundation",
    accent: "#1572B6",
    iconKey: "css",
  },
  {
    id: "mysql",
    title: "MySQL",
    category: "Data & Cloud",
    level: "Database",
    accent: "#4479A1",
    iconKey: "mysql",
  },
  {
    id: "sqlserver",
    title: "SQL Server",
    category: "Data & Cloud",
    level: "Database",
    accent: "#CC2927",
    iconKey: "sqlserver",
  },
  {
    id: "aws",
    title: "AWS Cloud",
    category: "Data & Cloud",
    level: "Certified",
    accent: "#FF9900",
    iconKey: "aws",
  },
  {
    id: "git",
    title: "Git & GitHub",
    category: "Data & Cloud",
    level: "Workflow",
    accent: "#F05032",
    iconKey: "git",
  },
  {
    id: "figma",
    title: "Figma",
    category: "Data & Cloud",
    level: "Design",
    accent: "#A259FF",
    iconKey: "figma",
  },
];

export const CERTIFICATES = [
  {
    id: 1,
    name: "ITI - Full-Stack Web & GenAI (.NET Track)",
    issuer: "Information Technology Institute (ITI)",
    category: "Full-Stack & GenAI",
    image: itiCert,
  },
  {
    id: 2,
    name: "AWS Certified Cloud Practitioner - Maharat-Tech",
    issuer: "Maharat-Tech / AWS",
    category: "Cloud Architecture",
    image: awsCert,
  },
  {
    id: 3,
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    category: "Cloud Architecture",
    image: aws02Cert,
  },
  {
    id: 4,
    name: "NTI Certification",
    issuer: "National Telecommunication Institute",
    category: "Web Engineering",
    image: ntiCert,
  },
  {
    id: 5,
    name: "Backend PHP Engineering",
    issuer: "Backend Track",
    category: "Backend",
    image: backendCert,
  },
  {
    id: 6,
    name: "IBM Technical Certification",
    issuer: "IBM",
    category: "Enterprise Tech",
    image: ibmCert,
  },
  {
    id: 7,
    name: "Database Systems Certification",
    issuer: "Database Engineering",
    category: "Data Systems",
    image: databaseCert,
  },
];
