// src/data/profile.ts
// One place to edit your personal details. Leave a link as "" to hide it everywhere.

export const profile = {
  name: "Putera Zarul Eman bin Zain Ashari",
  headline: "Final-Year Diploma Computer Science Student at UiTM Kampus Jasin | Seeking Industrial Training March Intake (6-Months)",
  github: "https://github.com/puterazarul",
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle/"
  email: "puterazeman@gmail.com",    // e.g. "you@example.com"
  avatar: process.env.PUBLIC_URL + "/avatar.jpg", // put your photo at public/avatar.jpg
};

export interface TimelineEntry {
  title: string;      // e.g. "Bachelor of Information Technology" or "AWS Cloud Practitioner"
  subtitle: string;   // e.g. university or issuing organisation
  date: string;       // e.g. "2023 - 2026" or "2025"
  description?: string;
}

// Add your own entries. While both lists are empty, the Education section is hidden.
export const education: TimelineEntry[] = [
 {
  title: "SPM Science Stream",
    subtitle: "SMK Bukit Rahman Putra",
    date: "2019 - 2023",
 },
  {
   title: "Pre-Diploma Science",
    subtitle: "UiTM Kampus Jengka",
    date: "2024 - 2024", 
  },
  {
    title: "Diploma Computer Science Current CGPA 3.41",
    subtitle: "UiTM Kampus Jasin",
    date: "2025 - 2027",
  },
];

export const certifications: TimelineEntry[] = [
  {
    title: "Google IT Support",
    subtitle: "Coursera",
    date: "On-going",
  },
  {
    title: "IBM Fullstack Software Developer",
    subtitle: "Coursera",
    date: "On-going",
  }
];
