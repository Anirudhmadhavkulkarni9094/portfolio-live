export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://itsanirudh.com";
export const SITE_NAME = "Anirudh Kulkarni";
export const GITHUB_URL = "https://github.com/Anirudhmadhavkulkarni9094";
export const WORK_EMAIL = "anirudh.kulkarni.dev@gmail.com";
export const AVAILABILITY = "Available for freelance projects";
export const EXPERIENCE_YEARS = 3;

export const projects = [
  { slug: "clinecxa", name: "Clinecxa", industry: "Healthcare · Sri Lanka", summary: "A telemedicine platform bringing clinician discovery, appointments and remote consultations together.", problem: "People looking for care need to find a trusted clinician and arrange a consultation without travelling.", solution: "Clinecxa brings certified professionals, appointment scheduling and video consultations into a remote-care experience, with prescriptions and follow-ups beyond the call.", image: "/clinecxa-site.png", url: "https://clinecxa.lk/" },
  { slug: "floworq", name: "Floworq", industry: "Workforce management · Australia", summary: "An employee and workforce management platform for coordinating people, schedules and work.", problem: "Teams coordinating work across messages and spreadsheets need one dependable view of employees, schedules, tasks and compliance.", solution: "Floworq brings employee records, jobs, scheduling, attendance, timesheets and documents together, with payroll integration.", image: "/floworq-site.png", url: "https://www.floworq.com/" },
  { slug: "ipractis", name: "IPractis", industry: "Education · International", summary: "An online education platform connecting students with tutors for one-to-one learning.", problem: "Students need tutoring matched to their level and goals, with scheduling that can adapt when plans change.", solution: "IPractis connects students with tutors for live online lessons, flexible scheduling and rescheduling, and learning resources between sessions.", image: "/ipractis-site.png", url: "https://ipractis.com/" },
] as const;

export const services = [
  { title: "Website development", description: "Business websites, landing pages, redesigns, responsive development and technical SEO." },
  { title: "SaaS & MVP development", description: "Startup MVPs, SaaS platforms, prototypes, authentication and subscription integrations." },
  { title: "Custom web applications", description: "Business systems, admin dashboards, booking platforms, customer portals and workflow tools." },
  { title: "Backend & API development", description: "REST APIs, database design, authentication, third-party integrations and backend architecture." },
  { title: "Maintenance & optimization", description: "Performance improvements, bug fixing, feature development and ongoing product support." },
] as const;

export const pricing = [
 { title: "Landing pages", price: "$399", description: "A focused page for a product, service or campaign." },
 { title: "Business websites", price: "$799", description: "A considered multi-page presence for your business." },
 { title: "Custom web applications", price: "$1,500", description: "Purpose-built software for a defined business workflow." },
 { title: "SaaS & MVP development", price: "$2,500", description: "A first useful product shaped around your core user journey." },
 { title: "Maintenance & support", price: "$150/month", description: "Ongoing help with fixes, updates and improvements." },
] as const;
