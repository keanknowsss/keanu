export type Projects = Array<ProjectType>;

export type ProjectType = {
  id: number;
  title: string;
  status: string;
  shortDescription: string;
  image: string;
  tags: Array<Tags>;
  carouselImages: Array<string>;
  fullDescription: string;
  features: Array<string>;
};

type Tags = {
  name: string;
  type: string;
};

const projects: Projects = [
  {
    id: 1,
    title: "CAREVA - A Journey Guided by Care",
    status: "DONE",
    shortDescription:
      "A health-focused app built around HIV awareness and care, empowering users to monitor their health, connect with a community, and manage their treatment journey.",
    image: "/careva/cover.webp",
    tags: [
      { name: "Flutter", type: "fe" },
      { name: "Laravel", type: "be" },
      { name: "MySQL", type: "db" },
    ],
    carouselImages: [
      "/careva/1.webp", 
      "/careva/2.webp", 
      "/careva/3.webp", 
      "/careva/4.webp", 
      "/careva/5.webp", 
      "/careva/6.webp", 
      "/careva/7.webp", 
      "/careva/8.webp", 
      "/careva/9.webp", 
      "/careva/10.webp", 
      "/careva/11.webp", 
      "/careva/12.webp", 
      "/careva/13.webp", 
      "/careva/14.webp", 
      "/careva/15.webp", 
    ],
    fullDescription:
      "CAREVA is a comprehensive health platform designed to promote HIV awareness, safe practices, and treatment adherence. It combines personal health tracking with interactive features like an NFC-based medication system, a guided chatbot, and a supportive community space. CAREVA bridges technology and care to make health management simple, connected, and secure.",
    features: [
      "Secure user authentication system",
      "NFC-based medication tag reading and writing",
      "Personal activity and medication tracking",
      "CAREVA conversational chatbot for health guidance",
      "In-app messaging and community engagement features",
      "Direct Chat Messaging and Notifications",
      "In-app Shop"
    ],
  },
  {
    id: 2,
    title: "Jokejoke - Connecting people through laughter",
    status: "ONGOING",
    shortDescription:
      "A social media platform built for humor lovers — connect, laugh, and share your funniest moments.",
    image: "/jokejoke/cover.webp",
    tags: [
      { name: "Laravel Livewire", type: "be" },
      { name: "Alpine.js", type: "fe" },
      { name: "Tailwindcss", type: "fe" },
      { name: "CSS", type: "fe" },
      { name: "MySQL", type: "db" },
    ],
    carouselImages: [
      "/jokejoke/1.webp",
      "/jokejoke/2.webp",
      "/jokejoke/3.webp",
      "/jokejoke/4.webp",
      "/jokejoke/5.webp",
    ],
    fullDescription:
      "JokeJoke is a community-driven social platform where laughter brings people together. Users can post, edit, and interact with jokes, engage through comments and reactions, and discover trending humor across the feed. Built with performance and simplicity in mind, JokeJoke turns everyday jokes into shared joy.",
    features: [
      "Secure login and user authentication",
      "Post creation, editing, and deletion",
      "Interactive social features: likes, comments, and reactions",
      "Clean, dynamic newsfeed for discovering and sharing jokes",
    ],
  },
  {
    id: 3,
    title: "Resu.me",
    status: "ONGOING",
    shortDescription:
      "A smart resume builder that instantly visualizes and generates professional resumes in real time.",
    image: "/resume/cover.webp",
    tags: [
      { name: "React.js", type: "fe" },
      { name: "Typescript", type: "fe" },
      { name: "Shadcn UI", type: "fe" },
      { name: "Tailwindcss", type: "fe" },
      { name: "CSS", type: "fe" },
    ],
    carouselImages: [
      "/resume/1.webp",
      "/resume/2.webp",
    ],
    fullDescription:
      "Resu.me helps users build stunning resumes effortlessly. By entering personal details, skills, and experiences, users can see a live preview of their resume as they type. The final output can be exported as a polished PDF, simplifying the entire resume creation process for students and professionals alike.",
    features: [
      "Instant resume visualization with real-time updates",
      "Professional, user-friendly interface",
      "Automated PDF resume generation",
      "Streamlined user flow for faster resume building",
    ],
  },
  {
    id: 4,
    title: "The Keeper",
    status: "DONE",
    shortDescription:
      "A note-taking app for readers — organize your thoughts and discover books through an integrated public library API.",
    image: "/thekeeper/cover.webp",
    tags: [
      { name: "EJS", type: "fe" },
      { name: "CSS", type: "fe" },
      { name: "Node.js", type: "be" },
      { name: "Express.js", type: "be" },
      { name: "Postgresql", type: "db" },
    ],
    carouselImages: [
      "/thekeeper/1.webp",
      "/thekeeper/2.webp",
      "/thekeeper/3.webp",
      "/thekeeper/4.webp",
      "/thekeeper/5.webp",
      "/thekeeper/6.webp",
      "/thekeeper/7.webp",
    ],
    fullDescription:
      "The Keeper is a productivity app tailored for book lovers and note-takers. It lets users search for books via a public library API, manage reading lists, and take notes on their current reads. With a clean and intuitive interface, it turns reading into an organized, insightful experience.",
    features: [
      "Integration with public library APIs for book discovery",
      "Add, update, and delete book notes easily",
      "Manage personal book collections and reading lists",
      "Minimalist, user-friendly interface designed for readers",
    ],
  },
  {
    id: 5,
    title: "ToDo.me",
    status: "DONE",
    shortDescription:
      "A clean and responsive task management app to keep your daily goals on track.",
    image: "/todome/cover.webp",
    tags: [
      { name: "EJS", type: "fe" },
      { name: "CSS", type: "fe" },
      { name: "Node.js", type: "be" },
      { name: "Express.js", type: "be" },
    ],
    carouselImages: [
      "/todome/1.webp",
      "/todome/2.webp",
      "/todome/3.webp",
      "/todome/4.webp",
    ],
    fullDescription:
      "ToDo.me is a productivity-focused application designed to simplify task organization. It allows users to create, edit, and manage their to-do lists effortlessly across devices. With its lightweight interface and responsive design, it helps users stay focused, efficient, and on top of their priorities.",
    features: [
      "Create, edit, and delete tasks with ease",
      "Mark completed tasks for visual progress tracking",
      "Responsive, mobile-friendly layout",
      "Streamlined design for everyday productivity",
    ],
  },
  {
    id: 6,
    title: "Pixel Positions",
    status: "DONE",
    shortDescription:
      "A job platform connecting creative professionals and recruiters through an intuitive posting and application system.",
    image: "/pixelpositions/cover.webp",
    tags: [
      { name: "Laravel", type: "be" },
      { name: "Tailwindcss", type: "fe" },
      { name: "SQLite", type: "db" },
    ],
    carouselImages: [
      "/pixelpositions/1.webp",
      "/pixelpositions/2.webp",
      "/pixelpositions/3.webp",
      "/pixelpositions/4.webp",
    ],
    fullDescription:
      "Pixel Positions is a recruitment-focused application that bridges the gap between employers and job seekers. It allows recruiters to post opportunities while enabling applicants to browse and apply seamlessly. Designed with accessibility and clarity in mind, it simplifies the hiring process for both sides.",
    features: [
      "Secure user authentication and account management",
      "Job posting and management for recruiters",
      "Easy job application flow for candidates",
      "Organized, responsive interface for efficient browsing",
    ],
  },
];

export default projects;
