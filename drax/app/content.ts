export const person = {
  name: "Vepati Teja",
  brand: "DRaX",
  location: "Vijayawada, Andhra Pradesh, India",
  title: "Aspiring AI Engineer & Full-Stack Developer",
  tagline: "Engineering Intelligence. Building the Future.",
  headline: ["Building", "Intelligent Systems", "for the Future."],
  intro:
    "I explore artificial intelligence, develop intelligent applications, and build privacy-focused automation systems that transform ideas into reality.",
  about:["I’m Teja, a computer science student at NRI Institute of Technology. I build software that listens to voice commands and automates everyday tasks.","I’m working toward a career in AI engineering and want to start a technology company of my own."],
  availability:
    "Open to internships, collaborations, and open-source opportunities.",
  email: "tejavepati@gmail.com",
  github: "https://github.com/tejavepati-cmd",
  linkedin: "https://www.linkedin.com/in/teja-vepati-429366411/",
  resume: "/Vepati-Teja.pdf",
  portrait: "/portrait.jpg",
  siteURL: "",
};
export const skills = [
  {
    name: "Programming",
    items: ["Python", "JavaScript", "C", "C++"],
    learning: false,
  },
  { name: "Frontend", items: ["HTML", "CSS", "React"], learning: false },
  {
    name: "Backend",
    items: ["Node.js", "Express.js", "REST APIs"],
    learning: false,
  },
  { name: "Databases", items: ["MongoDB", "SQLite"], learning: false },
  {
    name: "AI & ML",
    items: ["LLMs", "RAG", "Ollama", "Prompt Engineering", "AI Agents"],
    learning: true,
  },
  {
    name: "Developer Tools",
    items: ["Git", "GitHub", "VS Code", "Codex"],
    learning: false,
  },
  {
    name: "Automation",
    items: ["Desktop Automation", "API Integration", "Voice Interfaces"],
    learning: false,
  },
];
export const projects = [
  {
    name: "DRaX",
    type: "Personal AI Desktop Assistant",
    summary: "An offline desktop assistant that turns spoken requests into actions on a personal computer.",
    problem:
      "Voice assistants often rely on a network connection. I wanted to explore what could stay on a personal computer, including the voice input.",
    solution:
      "I’m testing a local pipeline that transcribes a request with Whisper, interprets it with Qwen through Ollama, and connects the result to desktop actions through an Electron interface.",
    tech: ["Electron", "JavaScript", "Ollama", "Qwen", "Whisper"],
    status: "In development",
    repo: "",
    demo: "",
  },
  {
    name: "DRaX Sky",
    type: "Autonomous AI Agent",
    summary: "An AI agent that shows its plan and lets you follow a task one step at a time.",
    problem:
      "A multi-step request can be hard to supervise when the user can only see the final response.",
    solution:
      "I’m exploring an agent interface that makes a plan visible, shows the current step and lets a person follow how the system reaches a result.",
    tech: ["AI agents", "Human-computer interaction"],
    status: "Experimental",
    repo: "",
    demo: "",
  },
  {
    name: "Backend Development",
    type: "REST API Applications",
    summary: "REST APIs for authenticating users, validating requests and retrieving records from a database.",
    problem:
      "An application needs to identify its users, validate their requests and retrieve the right records.",
    solution:
      "I use small backend projects to practice authentication, REST endpoints and database integration, following a request from the client to storage and back.",
    tech: ["REST APIs", "Node.js", "Express.js", "MongoDB", "SQLite"],
    status: "Practice projects",
    repo: "",
    demo: "",
  },
];
export const lab = {
  name: "AI Engineering Projects",
  type: "Language models & automation",
  summary: "Small automation experiments to compare local language models with rule-based workflows.",
  problem:
    "Repeated manual steps make it difficult to test a language model in everyday tasks.",
  solution:
    "I experiment with local models, prompts and small automated workflows to learn where a language model is useful and where a deterministic step works better.",
  tech: ["LLMs", "Ollama", "Prompt engineering"],
  status: "Currently exploring",
  repo: "",
  demo: "",
};
export const journey = [
  {
    date: "2026 – Present",
    title: "B.Tech in Computer Science and Engineering",
    place: "NRI Institute of Technology",
    detail:
      "My current studies focus on computer science. Outside class I explore AI engineering and build full-stack applications.",
  },
  {
    date: "About six months",
    title: "Smart meter manufacturing",
    place: "Industrial training",
    detail:
      "I assembled smart meters, interfaced printed circuit boards and operated an automated soldering robot. The work gave me a close look at automation on a production line.",
  },
  {
    date: "Diploma",
    title: "Computer Engineering",
    place: "DVR & Dr. HS MIC College of Technology",
    detail:
      "My diploma was the starting point for my studies in computer engineering and the next step toward a B.Tech in CSE.",
  },
];
export const exploring = [
  "Autonomous AI agents",
  "Local language models",
  "Human-computer interaction",
  "AI-powered automation",
  "Generative AI",
  "Full-stack engineering",
  "Technology product development",
];
export const principles = [
  "Build with purpose.",
  "Learn through experimentation.",
  "Prioritize privacy and usability.",
  "Continuously improve.",
  "Turn ideas into practical products.",
];
export const contact = "Let’s Build Something Extraordinary.";
