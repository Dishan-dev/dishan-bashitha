export type ProjectDetail = { title: string; description: string };
export type ProjectSource = { label: string; url: string };

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  /** What the project is, in a few words, for page titles and search results. */
  headline: string;
  description: string;
  year: string;
  role: string;
  technologies: readonly string[];
  coverImage: string;
  chapters: readonly string[];
  liveUrl?: string;
  /** A recorded walkthrough of the project (for example a YouTube video). */
  demoUrl?: string;
  githubUrl?: string;
  marker: string;
  capabilities: readonly string[];
  overview: string;
  features: readonly ProjectDetail[];
  engineering: readonly ProjectDetail[];
  sources: readonly ProjectSource[];
}

export const projects: readonly Project[] = [
  {
    id: "01", slug: "learnix", title: "LearniX", shortTitle: "LearniX", year: "2026", headline: "AI-Powered Learning Platform",
    role: "AI-powered learning platform", marker: "AI / Realtime",
    description: "AI-assisted quiz creation, classroom workspaces, and live multiplayer assessments for students and lecturers.",
    overview: "Learnix connects assessment preparation with interactive learning. Lecturers organize workspaces and assign quizzes; students practise individually, join live quiz rooms, and review their attempts and performance.",
    technologies: ["Next.js", "TypeScript", "Node.js", "Prisma", "PostgreSQL", "Socket.IO", "Codex API", "LangChain"],
    coverImage: "/images/projectLearnix.png", chapters: ["Overview", "Features", "Engineering", "Source"],
    githubUrl: "https://github.com/Dishan-dev/learnix-ai-educational-platform",
    capabilities: ["AI Quiz Generation", "Live Multiplayer", "Classroom Workspaces"],
    features: [
      { title: "AI-assisted assessments", description: "Generate quiz questions from prompts or learning material, with tools for lecturers to create and assign assessments." },
      { title: "Live quiz rooms", description: "Room codes, participant readiness, host controls, and synchronized questions support multiplayer sessions and leaderboards." },
      { title: "Classrooms and progress", description: "Separate student and lecturer areas organize workspaces, quiz history, assignments, and performance reports." },
    ],
    engineering: [
      { title: "Application and data", description: "A Next.js and TypeScript client talks to an Express API, with Prisma and PostgreSQL handling persistent application data." },
      { title: "Realtime state", description: "Socket.IO manages live sessions while authentication and multiplayer contexts organize client-side session and lobby state." },
      { title: "Content generation", description: "An AI-assisted assessment pipeline integrates the Codex API, LangChain, and document processing to transform learning materials into structured quizzes and assessments." },
    ],
    sources: [
      { label: "Résumé — project details", url: "/DISHAN_BASHITHA.pdf" },
      { label: "Project repository", url: "https://github.com/Dishan-dev/learnix-ai-educational-platform" },
      { label: "Quiz generation service", url: "https://github.com/Dishan-dev/learnix-ai-educational-platform/blob/main/server/src/services/llmQuizService.js" },
      { label: "Realtime server", url: "https://github.com/Dishan-dev/learnix-ai-educational-platform/blob/main/server/src/socket.js" },
    ],
  },
  {
    id: "02", slug: "primecore-bank", title: "PrimeCore Bank", shortTitle: "PrimeCore", year: "2025", headline: "Role-Based Banking Application",
    role: "Group project · Bank Officer module", marker: "Fintech / Full Stack",
    description: "A role-based banking application combining credit evaluation, loan eligibility, expense tracking, and money-transfer workflows.",
    overview: "Built as a group project under industry mentorship from Zone24x7, with my primary responsibility being the Bank Officer module, frontend-to-API integration, and collaboration on overall system integration. PrimeCore brings customer financial tools and banking operations into role-based workspaces through CreditLens, LoanSense, SpendIQ, and Transact.",
    technologies: ["Next.js", "TypeScript", "Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway"],
    coverImage: "/images/projectPrimeCore.png", chapters: ["Overview", "Features", "Engineering", "Source"],
    githubUrl: "https://github.com/Metaminds-BankWebApp",
    capabilities: ["CreditLens", "LoanSense", "SpendIQ / Transact"],
    features: [
      { title: "CreditLens and LoanSense", description: "Credit evaluation and reporting sit alongside eligibility checks for personal, vehicle, education, and housing loans." },
      { title: "SpendIQ and Transact", description: "Expense categories, budgets, and reports accompany beneficiary management, transfer history, and transaction OTP workflows." },
      { title: "Banking operations", description: "Officer workspaces cover onboarding and customer financial records. Admin screens manage branches, officers, users, policies, and audit logs." },
    ],
    engineering: [
      { title: "Separated applications", description: "A Next.js frontend uses TypeScript and charting libraries. A separate Java 21 / Spring Boot backend organizes domain logic into controllers, services, and repositories." },
      { title: "Identity and ownership", description: "Spring Security and JWT support authentication. Service-level ownership checks restrict officers to their assigned customers." },
      { title: "Persistence and reporting", description: "Spring Data JPA connects to PostgreSQL, Flyway manages migrations, and PDF libraries support financial reports and statements." },
    ],
    sources: [
      { label: "Team repositories", url: "https://github.com/Metaminds-BankWebApp" },
      { label: "Frontend repository", url: "https://github.com/Dishan-dev/bank-web-app" },
      { label: "Backend repository", url: "https://github.com/Dishan-dev/Bank-Web-App-backend" },
      { label: "Loan eligibility service", url: "https://github.com/Dishan-dev/Bank-Web-App-backend/blob/main/src/main/java/com/bank_web_app/backend/loansense/service/LoanEligibilityService.java" },
    ],
  },
  {
    id: "03", slug: "hotel-management-system", title: "Emerald Stay", shortTitle: "Emerald Stay", year: "2025", headline: "Hotel Management System",
    role: "Hotel management system", marker: "Hospitality / Full Stack",
    description: "A hotel operations platform with customer reservations, front-desk workflows, manager reports, and travel-company block bookings.",
    overview: "Emerald Stay connects the guest booking journey with daily hotel operations. Dedicated customer, clerk, manager, and travel-company portals handle reservations, arrivals, departures, room inventory, and billing.",
    technologies: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL", "JWT", "PDFKit"],
    coverImage: "/images/emareldHotelProject.png", chapters: ["Overview", "Features", "Engineering", "Source"],
    githubUrl: "https://github.com/Dishan-dev/Emerald-Stay-Hotel-Management-System-",
    capabilities: ["Guest Reservations", "Front-desk Operations", "Group Bookings"],
    features: [
      { title: "Guest and front-desk journeys", description: "Customers browse hotels and manage reservations. Clerks handle check-ins, check-outs, walk-ins, and room availability." },
      { title: "Travel-company bookings", description: "Group reservations record date ranges, room allocations, guest details, and special rates for block bookings." },
      { title: "Billing and oversight", description: "Payment records, service charges, and PDF receipts complement manager reporting, room management, and audit-log screens." },
    ],
    engineering: [
      { title: "Role-based interface", description: "Next.js and TypeScript provide separate portal routes, with React Hook Form and Zod for forms and Recharts for reporting interfaces." },
      { title: "API and authentication", description: "An Express backend uses JWT authentication and bcrypt password hashing, with dedicated routes for booking and operational workflows." },
      { title: "Relational booking model", description: "Prisma models link reservations to guests, hotels, rooms, check-in/out records, payments, and service charges in PostgreSQL. PDFKit generates receipts." },
    ],
    sources: [
      { label: "Project repository", url: "https://github.com/Dishan-dev/Emerald-Stay-Hotel-Management-System-" },
      { label: "Database schema", url: "https://github.com/Dishan-dev/Emerald-Stay-Hotel-Management-System-/blob/main/server/prisma/schema.prisma" },
      { label: "Backend dependencies", url: "https://github.com/Dishan-dev/Emerald-Stay-Hotel-Management-System-/blob/main/server/package.json" },
    ],
  },
  {
    // Retain the existing project brief until the source repository is supplied.
    // Dishan-dev/planitnow is empty; do not infer its implementation or stack.
    id: "04", slug: "planitnow", title: "PlanItNow", shortTitle: "PlanItNow", year: "2024", headline: "Event Planning Platform",
    role: "Event planning platform", marker: "Events / Full Stack",
    description: "An event planning platform that brings event details, trusted suppliers, budgets, and charitable giving into one simple workspace.",
    overview: "PlanItNow brings event planning, supplier discovery, budget management, and charitable giving into a shared workspace.",
    technologies: [], coverImage: "/images/planitnowProject.png", chapters: ["Overview"],
    demoUrl: "https://youtu.be/YIqL5Icsjbg",
    capabilities: ["Event Planning", "Supplier Discovery", "Budget Management"],
    features: [], engineering: [], sources: [{ label: "Demo video", url: "https://youtu.be/YIqL5Icsjbg" }],
  },
  {
    // Ongoing. Details from the repository README and docs/architecture.md (Dishan-dev/codeDNA).
    id: "05", slug: "codedna", title: "CodeDNA", shortTitle: "CodeDNA", year: "2026", headline: "Codebase Understanding & QA Tool",
    role: "Codebase understanding & QA tool · In development", marker: "Dev Tools / QA",
    description: "A local-first tool that maps how a Next.js app really works, from screen to server to database, and tests its user flows with a QA agent.",
    overview: "CodeDNA statically analyses a Next.js codebase and traces each user flow across Screen, Server and Database layers, flagging data changes that have no permission check. Its QA agent CLI runs the project's tests, crawls pages in a headless browser, exports Playwright tests and generates GitHub Actions workflows. Code is only read, never run, unless the user agrees to a test, and anything the analysis cannot follow is shown as unknown, never invented.",
    technologies: ["TypeScript", "Next.js", "Node.js", "Turborepo", "Playwright", "GitHub Actions", "TypeScript Compiler API"],
    coverImage: "/images/projectCodeDNA.png", chapters: ["Overview", "Features", "Engineering", "Source"],
    liveUrl: "https://code-dna-gules.vercel.app/",
    githubUrl: "https://github.com/Dishan-dev/codeDNA",
    capabilities: ["Flow Tracing", "Permission Checks", "QA Agent"],
    features: [
      { title: "Flow explorer", description: "Each flow is drawn as a map in three lanes (Screen, Server, Database), one stop per file or check in the order the code runs, with permission checks shown as gates and the data names that travel between steps." },
      { title: "QA agent", description: "codedna test shows its plan and asks before running anything. It runs the project's tests, walks user journeys in a headless browser, signs in with a test account, and records each request and a screenshot." },
      { title: "Tests and CI", description: "Every case can be copied as a Playwright test, and codedna ci adds a GitHub Actions workflow that tests every flow after each deploy and nightly, with a pull-request comment and job summary." },
    ],
    engineering: [
      { title: "Monorepo structure", description: "A pnpm and Turborepo workspace separates the Next.js web app and CLI from packages for shared contracts, the analysis engine, GitHub import, Node helpers and UI components." },
      { title: "Analysis engine", description: "A pure TypeScript engine builds an import graph and uses the TypeScript compiler's type checker to resolve calls, aliases and re-exports, with adapters for Next.js App Router routes and effects such as Prisma, Supabase, fetch and auth." },
      { title: "Safety and limits", description: "Analysis runs in Node worker threads with memory and time limits. Tests against deployed sites need the owner's opt-in file, and GitHub imports are pinned to a commit with size, file-count and rate limits." },
    ],
    sources: [
      { label: "Project repository", url: "https://github.com/Dishan-dev/codeDNA" },
      { label: "Architecture overview", url: "https://github.com/Dishan-dev/codeDNA/blob/main/docs/architecture.md" },
      { label: "Roadmap", url: "https://github.com/Dishan-dev/codeDNA/blob/main/docs/roadmap.md" },
    ],
  },
];
