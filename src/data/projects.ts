
export type Status = "Completed" | "In progress";

export interface ProjectItem {
  slug: string;
  title: string;
  status: Status;
  type: "Academic" | "Personal";
  image?: string; // optional: add or remove anytime
  summary: string;
  techStack: string[];
  problem?: string;
  solution?: string;
  outcome?: string;
  githubUrl?: string;
  liveUrl?: string;
}



export const projects: ProjectItem[] = [
  {
    slug: "race-telemetry-analyzer",
    title: "Race Telemetry Analyzer",
    status: "In progress",
    type: "Personal",
    image: process.env.PUBLIC_URL + "/projects/analyzer.png",
    summary: "A Python tool for analysing race telemetry data.",
    techStack: ["Python"],
    problem: "",
    solution: "",
    outcome: "",
    githubUrl: "",
  },
  {
    slug: "mini-zoo-jasin",
    title: "Mini Zoo Jasin Web-Based System",
    status: "In progress",
    type: "Academic",
    image: process.env.PUBLIC_URL + "/projects/minizoo.png",
    summary: "A web-based information system for Mini Zoo Jasin, built with PHP.",
    techStack: ["PHP", "ISP250 Information System Development", "CSC264 Introduction to Web and Mobile App"],
    problem: "",
    solution: "",
    outcome: "",
    githubUrl: "",
  },
  {
    slug: "network-intrusion-detection",
    title: "Network Intrusion Detection (Photo Unavailable)",
    status: "In progress",
    type: "Academic",
    summary: "A network intrusion detection project written in C and Java.",
    techStack: ["C", "Java" , "CSC305 Programming Paradigms"],
    problem: "",
    solution: "",
    outcome: "",
    githubUrl: "",
  },
  {
    slug: "pingpong-academy-database",
    title: "Ping Pong Academy Database (Photo Unavailable)",
    
    status: "Completed",
    type: "Academic",
    summary: "A MySQL database designed for a ping pong academy.",
    techStack: ["MySQL","ICT200 Introduction to Database"],
    problem: "",
    solution: "",
    outcome: "",
    githubUrl: "",
  },
  {
    slug: "subject-registration-system",
    title: "Subject Registration System",
  
    status: "Completed",
    type: "Academic",
    image: process.env.PUBLIC_URL + "/projects/java.png",
    summary: "A Java application for subject registration.",
    techStack: ["Java" ,"CSC186 Object-Oriented Programming"],
    problem: "",
    solution: "",
    outcome: "",
    githubUrl: "",
  },
   {
    slug: "workshop-management-system",
    title: "Workshop Management System",
    status: "Completed",
    type: "Academic",
    image: process.env.PUBLIC_URL + "/projects/workshop.png",
    summary: "A workshop management application built with VB.NET.",
    techStack: ["VB.NET", "CSC301 Visual Programming"],
    problem: "",
    solution: "",
    outcome: "",
    githubUrl: "",
  },
   {
    slug: "networking-project",
    title: "Ethernet Cable Construction and Network Troubleshooting (Photo Unavailable)",
    status: "Completed",
    type: "Academic",
    summary: "A workshop management application built with VB.NET.",
    techStack: ["Cisco Packet Tracer", "ITT300 Introduction to Data Communication"],
    problem: "",
    solution: "",
    outcome: "",
    githubUrl: "",
  },
];