export const me = {
  name: "Khushwanth T M",
  role: "Full-stack developer",
  tagline: "I build maps, trackers and dashboards that hold up in the field.",
  email: "khushwanthtm@gmail.com",
  phone: "9019666787",
  linkedin: "https://linkedin.com/in/khushwanth-t-m-7b3013286",
  github: "https://github.com/Khush12344",
  photo: "", // e.g. "/me.jpg" after putting the file in /public
  about:
    "Two years of full-stack work across Next.js, Angular, Spring Boot and .NET Core. Right now I work with the Karnataka Forest Department at Aranya Bhavan, Bangalore, on the platforms that forest staff use to patrol, track and report from the field.",
};

export const jobs = [
  { org: "Karnataka Forest Department · Aranya Bhavan, Bangalore", title: "Software Developer", when: "09/2025 – Present",
    points: ["Build and maintain e-Gastu / e-Prahari, a forest patrolling and monitoring platform (Next.js, React, Prisma, PostgreSQL).",
      "GPS live tracking: trip tracking, route visualization and patrol data processing.",
      "Hierarchy-based access across Circle, Division, Subdivision, Range, Section and Beat.",
      "ArcGIS maps showing patrol routes, GPS points and forest boundaries.",
      "Mobile APIs for patrolling, trips, attendance and field data sync.",
      "Redis + BullMQ background jobs for asynchronous patrol-data processing.",
      "Extended and debugged a legacy production application."] },
  { org: "Trinity Mobility · Bangalore", title: "Intern, Full Stack Developer", when: "09/2024 – 03/2025",
    points: ["Features and bug fixes in an Angular + Spring Boot product.",
      "Camunda BPM workflows integrated with Form.io dynamic forms.",
      "Backend pagination with SQL and URL parameters.",
      "Angular unit tests; API testing with Postman; Agile with Jira and Jenkins."] },
];

export type Project = { name: string; tag: string; stack: string[]; summary: string; frontend: string[]; backend: string[]; flow?: string[]; when: string };
export const projects: Project[] = [
  { name: "e-Gastu", tag: "Forest patrolling & monitoring", when: "04/2026 – Present",
    stack: ["Next.js","React","TypeScript","Prisma","PostgreSQL","ArcGIS","Redis","BullMQ","Docker"],
    summary: "Forest staff patrol, and the platform follows them live on a map, from beat level up to circle level.",
    frontend: ["Live patrol map with routes and GPS points","Patrol reports and Digital Diary","User and role management screens"],
    backend: ["Web and mobile APIs for trips, attendance, observations","Queue-based patrol processing so the app stays quick","Docker deployment, server config and production debugging"],
    flow: ["Mobile app sends GPS points","API validates and queues them","BullMQ workers process the trip","PostgreSQL stores route and reports","Map shows the route live"] },
  { name: "CAMPA", tag: "Forest management application", when: "05/2026 – 06/2026",
    stack: ["Next.js","React","TypeScript","Prisma","PostgreSQL"],
    summary: "Karnataka CAMPA forest management: who works where, what activities happen and what the field photographed.",
    frontend: ["User management, activities and gallery modules"],
    backend: ["Hierarchical data access from Circle to Beat","REST integration, database operations, production fixes"] },
  { name: "Petition Management System", tag: "Role-based workflow", when: "01/2026 – 03/2026",
    stack: ["ASP.NET Core","C#","EF Core","MS SQL Server","Bootstrap"],
    summary: "Petitions move through Public, OA, Manager, APCCF and Field Officer roles, each with its own actions.",
    frontend: ["Dynamic assignment, remarks and drop controls"],
    backend: ["Assignment, scrutiny, recommendation and action workflows","OTP mobile verification","SQL Server officer data and validation"],
    flow: ["Public files a petition","OA assigns it","Manager scrutinises","APCCF recommends","Field Officer acts or drops"] },
  { name: "Employee Management System", tag: "CRUD app", when: "Academic",
    stack: ["Angular","Spring Boot","MSSQL"],
    summary: "Create, read, update and delete employee profiles with a modular, testable structure.",
    frontend: ["Angular forms for employee profiles"], backend: ["Spring Boot REST API with MSSQL storage"] },
  { name: "Phishing URL Detection", tag: "Machine learning", when: "Academic",
    stack: ["Python","Decision Tree","Random Forest"],
    summary: "Classifies URLs as legitimate or phishing from domain structure, SSL usage and link behaviour.",
    frontend: [], backend: ["Supervised models trained and compared across datasets"] },
];

export const stack: Record<string, string[]> = {
  Frontend: ["HTML","CSS","JavaScript","TypeScript","React","Next.js","Angular"],
  Backend: ["Java","Spring Boot","Node.js","ASP.NET Core","REST APIs"],
  Data: ["PostgreSQL","MySQL","MS SQL Server","Prisma","EF Core"],
  "Maps & queues": ["ArcGIS","GPS tracking","Route tracking","Redis","BullMQ"],
  Workflow: ["Camunda BPM","BPMN","Form.io"],
  Tools: ["Git/GitHub","Docker","Jenkins","Postman","Jira"],
};

export const education = [
  ["B.E. Information Science and Engineering","AMC College of Engineering, Bangalore","2020 – 2024","7.58 CGPA"],
  ["PUC","Mahesh PU College","2018 – 2020","75.5%"],
  ["SSLC","Indian International School","2018","83.20%"],
];
export const certs = ["Basics of Python (AIML), Comsoft Technologies","Employability Skill Development, Seventh Sense Talent Solutions","NCASTEM 2024, T. John Group of Institutions","Java Full Stack Web Development, Jspiders BTM Bangalore"];

export const base = process.env.NEXT_PUBLIC_BASE || "";
// Get a free key at https://web3forms.com (enter khushwanthtm@gmail.com). Until then the form opens your mail app instead.
export const web3formsKey: string = "82eb00d1-1368-4c10-82fe-28233f32ba55";
export const resumeUrl = `${base}/resume.pdf`;
export const live: Record<string, { label: string; url: string }[]> = {
  "e-Gastu": [{ label: "Live: e-Prahari", url: "https://eprahari.aranya.gov.in/auth/login" }],
  CAMPA: [{ label: "Live: monitoring reports", url: "https://www.campa.karnataka.gov.in/reports/monitoring_reports" }],
  "Petition Management System": [{ label: "Live: PMS", url: "https://aranya.gov.in/PMS" },],
  "Employee Management System": [],
  "Posture Detector": [],
};
projects.splice(4, 0, { name: "Posture Detector", tag: "Rule-based posture detection", when: "Personal",
  stack: ["Full-stack"], summary: "A full-stack app that detects posture using rules rather than a trained model.",
  frontend: ["Posture feedback interface"], backend: ["Rule-based detection logic"] });
me.photo = `${base}/me.jpg`;
