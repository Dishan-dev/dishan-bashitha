export type ExperienceEntry = {
  period: string;
  role: string;
  organization: string;
  category: "Professional" | "Volunteer" | "Leadership" | "Education";
  description: string;
};

// Transcribed from DISHAN_BASHITHA.pdf; work first, then leadership.
export const experience: readonly ExperienceEntry[] = [
  { period: "2025 — 2026", role: "Trainee Software Engineer", organization: "NIOLLA (PVT) LTD", category: "Professional", description: "Frontend features for a Naval Crew Management System with Next.js, TypeScript and TanStack Query. Typed Axios service layer, Spring Boot and Node.js services, Agile code reviews." },
  { period: "2025", role: "Software Engineer", organization: "AIESEC in Sri Lanka", category: "Volunteer", description: "Technical solutions within a national organisation, working closely with people, systems and evolving needs." },
  { period: "2026", role: "Event Manager, IDEALIZE 2026", organization: "AIESEC in Colombo South", category: "Leadership", description: "Leading the delivery of IDEALIZE 2026." },
  { period: "Leadership", role: "LCVP, Public Relations & Information Management", organization: "AIESEC in University of Moratuwa", category: "Leadership", description: "Local Committee Vice President for Public Relations & Information Management." },
  { period: "Leadership", role: "Conference Manager, LEAD CS 13.0", organization: "AIESEC in University of Moratuwa", category: "Leadership", description: "Managed the LEAD CS 13.0 conference." },
  { period: "Achievement", role: "2nd Runner-Up", organization: "ESOFT Software Competition", category: "Leadership", description: "Placed 2nd runner-up in the ESOFT Software Competition." },
  { period: "Activities", role: "Organizing Committee, Robotics Day", organization: "IEEE Student Branch, University of Moratuwa", category: "Leadership", description: "Organizing Committee Member for Robotics Day." },
];

export const education: readonly ExperienceEntry[] = [
  { period: "2024 — 2028", role: "BSc (Hons) IT & Management", organization: "University of Moratuwa", category: "Education", description: "Undergraduate study in Katubedda, Sri Lanka. GPA 3.54 / 4.00 (ongoing)." },
  { period: "2022 — 2025", role: "BEng (Hons) Software Engineering", organization: "London Metropolitan University", category: "Education", description: "Awarded First Class Honours." },
  { period: "HND", role: "Software Engineering", organization: "ESOFT Metro Campus", category: "Education", description: "Higher National Diploma in Software Engineering, Kurunegala. Awarded with Distinction." },
];
