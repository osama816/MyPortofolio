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
  headerTagline: "Full-Stack & .NET Developer",
  location: "Elbehira, Egypt",
  email: "elgendyo240@gmail.com",
  phone: "+20 120 266 5670",
  whatsapp: "https://wa.me/201202665670",
  linkedin: "https://www.linkedin.com/in/osama-elgendy-416329331/",
  github: "https://github.com/osama816",
  facebook: "https://www.facebook.com/share/1A3jrR5dwM/",
  cvUrl:
    "https://drive.google.com/drive/folders/1hLOcMJzoxmcPvf7v6xOgi6PnhM3NY7IU?usp=sharing",
  contactLine:
    "Turning complex problems into clean architectures, resilient APIs, and delightful web experiences people love to use.",
  socialLinks: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/osama-elgendy-416329331/", icon: "fa-brands fa-linkedin-in" },
    { name: "GitHub", url: "https://github.com/osama816", icon: "fa-brands fa-github" },
    { name: "WhatsApp", url: "https://wa.me/201202665670", icon: "fa-brands fa-whatsapp" },
    { name: "Email", url: "mailto:elgendyo240@gmail.com", icon: "fa-regular fa-envelope" },
  ],
};

// Stacked physical folder cards inside Selected Works (matching exact video style!)
export const FLAGSHIP_FOLDERS = [
  {
    id: "bosla",
    num: "01",
    tabLabel: "01 - Bosla (.NET)",
    title: "Bosla",
    subtitle: "Consulting & bookings, rebuilt around verified specialists",
    category: "FLAGSHIP & .NET",
    themeBg: "#1D3557",      // Deep Studio Cobalt (.NET Navy)
    themeText: "#FFFFFF",
    themeMuted: "#CFE4F7",
    divider: "rgba(255,255,255,0.22)",
    eyebrow:
      "BUILT AS MY ITI FULL-STACK WEB & GENAI (.NET TRACK) GRADUATION PROJECT — CONNECTING CLIENTS WITH VERIFIED SPECIALISTS IN MINUTES VIA VIDEO, CHAT, AND MESSAGING.",
    bullets: [
      "Scalable .NET Core REST APIs with secure role-based authentication and booking workflows",
      "Bilingual EN / AR responsive interface designed for frictionless specialist discovery",
      "Dedicated portals for clients and specialists with real-time consultation status",
      "Clean architecture and normalized SQL Server relational schema",
    ],
    tags: ["ITI Graduation", ".NET Core", "React", "Tailwind", "Bilingual"],
    imageUrl: boslaImage,
    gallery: [boslaImage],
    previewLink: "https://boslaa.vercel.app/",
    githubLink: "",
    role: "Graduation Lead — Full-Stack .NET & React",
    year: "2026",
  },
  {
    id: "noor-almamlaka",
    num: "02",
    tabLabel: "02 - Noor Al-Mamlaka",
    title: "Noor Al-Mamlaka",
    subtitle: "A bilingual national media, cultural & tourism showcase",
    category: "FLAGSHIP & .NET",
    themeBg: "#E3A869",      // Warm Studio Lamp Amber / Sand
    themeText: "#1E150A",
    themeMuted: "#4D371D",
    divider: "rgba(30,21,10,0.18)",
    eyebrow:
      "FREELANCE PRODUCTION PLATFORM CELEBRATING SAUDI ARABIA'S HERITAGE, CULTURAL DIVERSITY, TOURISM CARDS, AND STRATEGIC PARTNERS IN ARABIC & ENGLISH.",
    bullets: [
      "Editorial storytelling layout with instant RTL / LTR bilingual switching",
      "Interactive tourism cards, project vision pillars, and partner showcases",
      "Optimized asset pipeline and responsive typography across mobile and desktop",
      "Deployed live on a custom Arabic internationalized domain (IDN)",
    ],
    tags: ["Freelance", "Bilingual", "Tourism", "Responsive", "Modern UI"],
    imageUrl: noorAlmamlakaImage,
    gallery: [noorAlmamlakaImage],
    previewLink: "https://xn--mgbew7eeagaeu.com/en",
    githubLink: "",
    role: "Freelance Full-Stack Developer",
    year: "2026",
  },
  {
    id: "atamn-qr",
    num: "03",
    tabLabel: "03 - Atamn QR",
    title: "Atamn QR",
    subtitle: "Emergency medical info accessible in 3 seconds via QR",
    category: "FLAGSHIP & .NET",
    themeBg: "#115E59",      // Clinical Emerald / Medical Teal
    themeText: "#FFFFFF",
    themeMuted: "#C2EFE9",
    divider: "rgba(255,255,255,0.2)",
    eyebrow:
      "FREELANCE SMART MEDICAL SAFETY PLATFORM IN EGYPT — QR WRISTBANDS AND MEDICAL ID CARDS THAT SURFACE LIFE-SAVING PATIENT DETAILS IN SECONDS.",
    bullets: [
      "Trust-driven Arabic RTL product landing page built for rapid clarity and orders",
      "Mobile-first emergency profile flow designed to load fast on weak networks",
      "Clear walkthrough steps, live trust metrics, and instant order CTAs",
      "Production deployment with custom domain and responsive layout",
    ],
    tags: ["Freelance", "QR Medical", "Healthcare", "RTL", "Responsive"],
    imageUrl: atamnImage,
    gallery: [atamnImage],
    previewLink: "https://atamnqr.com/",
    githubLink: "",
    role: "Freelance Full-Stack Developer",
    year: "2026",
  },
];

// All 11 projects for the Burgundy ALL WORKS page
export const ALL_WORKS = [
  {
    id: "bosla",
    num: "001",
    title: "Bosla",
    subtitle: "ITI GRADUATION • .NET CONSULTING PLATFORM",
    category: "FLAGSHIP & .NET",
    summary:
      "ITI Full-Stack Web & GenAI (.NET Track) graduation project — real-time video, chat, and messaging consulting marketplace with bilingual EN/AR portals.",
    imageUrl: boslaImage,
    gallery: [boslaImage],
    tags: ["ITI Graduation", ".NET Core", "React", "Tailwind", "Bilingual"],
    previewLink: "https://boslaa.vercel.app/",
    githubLink: "",
    bullets: FLAGSHIP_FOLDERS[0].bullets,
  },
  {
    id: "noor-almamlaka",
    num: "002",
    title: "Noor Al-Mamlaka",
    subtitle: "FREELANCE • BILINGUAL TOURISM & MEDIA",
    category: "FLAGSHIP & .NET",
    summary:
      "Saudi cultural, media, and tourism platform featuring tourism cards, strategic vision narratives, and seamless Arabic/English RTL-LTR experience.",
    imageUrl: noorAlmamlakaImage,
    gallery: [noorAlmamlakaImage],
    tags: ["Freelance", "Bilingual", "Tourism", "Responsive"],
    previewLink: "https://xn--mgbew7eeagaeu.com/en",
    githubLink: "",
    bullets: FLAGSHIP_FOLDERS[1].bullets,
  },
  {
    id: "atamn-qr",
    num: "003",
    title: "Atamn QR",
    subtitle: "FREELANCE • SMART MEDICAL QR PLATFORM",
    category: "FLAGSHIP & .NET",
    summary:
      "QR-powered emergency medical wristbands and ID cards giving responders instant access to critical patient information in 3 seconds.",
    imageUrl: atamnImage,
    gallery: [atamnImage],
    tags: ["Freelance", "QR Medical", "Healthcare", "RTL"],
    previewLink: "https://atamnqr.com/",
    githubLink: "",
    bullets: FLAGSHIP_FOLDERS[2].bullets,
  },
  {
    id: "booking-courses",
    num: "004",
    title: "Booking Courses",
    subtitle: "LARAVEL • LIVEWIRE E-LEARNING",
    category: "FULL-STACK & PHP",
    summary:
      "Full-stack course booking and e-learning platform built with Laravel, Livewire, payment integration, real-time updates, REST APIs, and MySQL.",
    imageUrl: coursesImage,
    gallery: [coursesImage],
    tags: ["Laravel", "Livewire", "Payment", "Real Time", "API", "MySQL"],
    previewLink: "https://courseway.wuaze.com/",
    githubLink: "https://github.com/osama816/Courses_laravel.git",
  },
  {
    id: "mealmain",
    num: "005",
    title: "MealMain",
    subtitle: "FRONTEND • CULINARY DISCOVERY UI",
    category: "FRONTEND UI",
    summary:
      "Clean, responsive meal-planning and recipe discovery interface crafted with Tailwind CSS, semantic HTML, and vanilla JavaScript.",
    imageUrl: mealmainImage,
    gallery: [mealmainImage],
    tags: ["Tailwind", "HTML", "CSS", "JavaScript"],
    previewLink: "https://mealsmind.vercel.app",
    githubLink: "https://github.com/osama816/mealmain.git",
  },
  {
    id: "blog-ecommerce",
    num: "006",
    title: "Blog & Ecommerce",
    subtitle: "PHP OOP • ELECTRONICS STORE",
    category: "FULL-STACK & PHP",
    summary:
      "Combined electronics e-commerce storefront and blog system engineered with object-oriented PHP, Bootstrap, and relational MySQL.",
    imageUrl: ecommersImage,
    gallery: [ecommersImage],
    tags: ["PHP OOP", "MySQL", "Bootstrap", "HTML", "CSS"],
    previewLink: "https://electroworld.kesug.com/index.php?page=home&i=1",
    githubLink: "https://github.com/elkhokh/E-Commerce-Electronics.git",
  },
  {
    id: "frontend-ecommerce",
    num: "007",
    title: "Frontend E-Commerce",
    subtitle: "FRONTEND • SHOPCO STOREFRONT",
    category: "FRONTEND UI",
    summary:
      "Modern retail storefront prototype with product catalogs, responsive Tailwind grids, and interactive cart state.",
    imageUrl: frontendEcommerceImage,
    gallery: [frontendEcommerceImage],
    tags: ["HTML5", "Tailwind", "JavaScript", "CSS"],
    previewLink: "https://shopco-shop.vercel.app",
    githubLink: "https://github.com/osama816/ecommerse_frontend.git",
  },
  {
    id: "blog-laravel",
    num: "008",
    title: "Blog Laravel",
    subtitle: "LARAVEL • LIVEWIRE PUBLISHING",
    category: "FULL-STACK & PHP",
    summary:
      "Modern editorial blogging app featuring Livewire reactivity, clean REST API endpoints, Tailwind styling, and MySQL persistence.",
    imageUrl: blogLaravelImage,
    gallery: [blogLaravelImage],
    tags: ["Laravel", "Livewire", "Tailwind", "API", "MySQL"],
    previewLink: "",
    githubLink: "https://github.com/osama816/Blog_Laravel.git",
  },
  {
    id: "blog-php",
    num: "009",
    title: "Blog App (PHP Native)",
    subtitle: "PHP NATIVE • CRUD ENGINE",
    category: "FULL-STACK & PHP",
    summary:
      "Custom native PHP publishing platform with user authentication, article creation, and Bootstrap UI.",
    imageUrl: blogImage,
    gallery: [blogImage],
    tags: ["PHP", "MySQL", "Bootstrap", "HTML", "CSS"],
    previewLink: "https://blog0.wuaze.com",
    githubLink: "https://github.com/osama816/blog_app.git",
  },
  {
    id: "shop-store",
    num: "010",
    title: "Shop Store (PHP Native)",
    subtitle: "PHP NATIVE • JSON CATALOG",
    category: "FULL-STACK & PHP",
    summary:
      "Lightweight product management storefront built using native PHP, Bootstrap, and structured JSON data storage.",
    imageUrl: pmsImage,
    gallery: [pmsImage],
    tags: ["PHP", "Bootstrap", "JSON", "HTML", "CSS"],
    previewLink: "https://pmsstore.wuaze.com/index.php?i=3",
    githubLink: "https://github.com/osama816/pms_store.php.git",
  },
  {
    id: "elabd-rentals",
    num: "011",
    title: "Elabd Rentals",
    subtitle: "PHP OOP • RENTAL PLATFORM",
    category: "FULL-STACK & PHP",
    summary:
      "Rental booking and listing management web application powered by OOP PHP, Bootstrap, and MySQL.",
    imageUrl: rentsImage,
    gallery: [rentsImage],
    tags: ["PHP OOP", "MySQL", "Bootstrap", "HTML", "CSS"],
    previewLink: "https://elabd-rentals.wuaze.com/?i=1",
    githubLink: "https://github.com/osama816/eladb-rentals.git",
  },
];

export const CERTIFICATES = [
  {
    id: 1,
    name: "ITI - Full-Stack Web & GenAI (.NET Track)",
    issuer: "Information Technology Institute (ITI)",
    year: "2026",
    image: itiCert,
  },
  {
    id: 2,
    name: "AWS Certified Cloud Practitioner - Maharat-Tech",
    issuer: "Maharat-Tech / AWS",
    year: "2025",
    image: awsCert,
  },
  {
    id: 3,
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    image: aws02Cert,
  },
  {
    id: 4,
    name: "NTI Certificate",
    issuer: "National Telecommunication Institute",
    year: "2024",
    image: ntiCert,
  },
  {
    id: 5,
    name: "Backend PHP Engineering",
    issuer: "Backend Track",
    year: "2024",
    image: backendCert,
  },
  {
    id: 6,
    name: "IBM Technical Certification",
    issuer: "IBM",
    year: "2024",
    image: ibmCert,
  },
  {
    id: 7,
    name: "Database Systems Certification",
    issuer: "Database Engineering",
    year: "2023",
    image: databaseCert,
  },
];

export const TOOLBOX_STICKERS = [
  { name: ".NET Core", iconKey: "dotnet", bg: "#E5DDFB" },
  { name: "C#", iconKey: "csharp", bg: "#ECE1F6" },
  { name: "Laravel", iconKey: "laravel", bg: "#FFE1DF" },
  { name: "PHP", iconKey: "php", bg: "#E1E3F8" },
  { name: "Livewire", iconUrl: livewireLogo, bg: "#FFE4EE" },
  { name: "React", iconKey: "react", bg: "#DCF5FE" },
  { name: "Angular", iconKey: "angular", bg: "#FFDCE0" },
  { name: "TypeScript", iconKey: "typescript", bg: "#DBE9FA" },
  { name: "Tailwind", iconKey: "tailwind", bg: "#DAF3FD" },
  { name: "MySQL", iconKey: "mysql", bg: "#DDF0F5" },
  { name: "AWS Cloud", iconKey: "aws", bg: "#FFF1D6" },
  { name: "Figma", iconKey: "figma", bg: "#EEE0FF" },
];

export const WORK_JOURNEY = [
  {
    year: "2026",
    role: "Freelance Full-Stack Developer",
    place: "Noor Al-Mamlaka • Atamn QR",
  },
  {
    year: "2025-26",
    role: "Full-Stack Web & GenAI (.NET Track)",
    place: "ITI — Bosla Graduation Project",
  },
  {
    year: "2025",
    role: "AWS Cloud Practitioner",
    place: "Maharat-Tech & AWS",
  },
  {
    year: "2024",
    role: "Laravel & Livewire Developer",
    place: "CourseWay & Publishing Platforms",
  },
  {
    year: "2023-24",
    role: "Web Engineering Trainee",
    place: "NTI • IBM • Backend PHP",
  },
];
