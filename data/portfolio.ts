export const portfolioData = {
  personal: {
    name: "Avisekh Gurung",
    title: "Senior Full Stack Engineer",
    subtitle:
      "Building scalable fintech, supply chain, and CRM platforms with modern backend and frontend technologies.",
    description:
      "Full Stack Engineer with 5+ years of experience developing secure, scalable, and high-performance web applications. Specialized in Node.js, React, PostgreSQL, and system architecture, with experience across fintech, supply chain, and CRM domains.",
    location: "Darjeeling, West Bengal India",
    phone: "+91 8617804191",
    email: "avisekhgurung8578@gmail.com",
    portfolio: "https://glamourhall-v2-fe.vercel.app/",
    resumeUrl: "/AVISEKHGURUNG(RESUME).pdf",
    profileImage: "/myImage.jpg",
    socials: [
      { name: "GitHub", url: "https://github.com/avisekhgurung" },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/avisekh-gurung-ba5864184",
      },
      { name: "Email", url: "mailto:avisekhgurung8578@gmail.com" },
    ],
  },
  featuredProject: {
    name: "Glamourhall – AI Fashion Assistant",
    description:
      "AI-powered fashion recommendation platform that allows users to upload images and receive intelligent styling recommendations using generative AI.",
    responsibilities: [
      "Built scalable backend using Node.js",
      "Designed REST APIs for image processing and chat interactions",
      "Integrated Generative AI models for recommendations",
      "Managed database and user interactions",
    ],
    techStack: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "REST API",
      "Generative AI",
    ],
    liveDemo: "https://glamourhall-v2-fe.vercel.app/",
    github: "https://github.com/avisekhgurung/Glamourhall_v2_fe",
    image: "/featureImage.png",
  },
experiences: [
  {
  id: "1",
  company: "Cashinvoice",
  role: "Full Stack Developer",
  duration: "2023 – 2025",
  responsibilities: [
    "Developed and maintained fintech platforms including Loan Origination System (LOS) and Loan Management System (LMS)",
    "Designed microservices architecture with shared common services used across LOS and LMS systems",
    "Built centralized common services for authentication, customer management, and financial workflows",
    "Developed scalable backend services using Node.js and microservices architecture",
    "Built secure REST APIs for loan processing, deal management, and financial operations",
    "Integrated and transformed financial data between systems using SOAP APIs and SQL",
    "Handled backend customization, financial data processing, and business logic implementation",
    "Integrated enterprise systems including SAP for financial and operational workflows",
    "Used Redis and RabbitMQ for inter-service communication, caching, and asynchronous processing",
    "Deployed and managed backend services on AWS EC2 and handled production deployments"
  ],
  techBadges: [
    "Node.js",
    "Microservices",
    "REST API",
    "Redis",
    "RabbitMQ",
    "PostgreSQL",
    "SOAP",
    "AWS",
    "EC2",
    "SAP Integration"
  ],
},

  {
    id: "2",
    company: "Vebholic",
    role: "Full Stack Developer",
    duration: "2021 – 2023",
    responsibilities: [
      "Built product-based Supply Chain Management system used for inventory, product tracking, and operations",
      "Developed scalable REST APIs using Node.js and Express",
      "Designed and optimized PostgreSQL database schemas for supply chain workflows",
      "Built React-based dashboards for product management and operational visibility",
      "Deployed applications and managed backend services on cloud servers",
      "Handled production deployments, bug fixes, and performance optimization",
      "Collaborated with team to deliver scalable and production-ready supply chain solutions"
    ],
    techBadges: [
      "Node.js",
      "Express",
      "React",
      "PostgreSQL",
      "REST API",
      "AWS",
      "Deployment",
      "CI/CD"
    ],
  },

  {
    id: "3",
    company: "Blue Web Surfer",
    role: "Full Stack Developer",
    duration: "2020 – 2021",
    responsibilities: [
      "Developed scalable backend and frontend applications using Node.js and React",
      "Worked on AI chatbot systems and backend integrations",
      "Integrated payment gateways and implemented secure transaction handling",
      "Deployed and maintained applications on cloud infrastructure",
      "Optimized application performance and resolved production issues"
    ],
    techBadges: [
      "Node.js",
      "React",
      "MongoDB",
      "AWS",
      "Deployment"
    ],
  },
],
  projects: [
    {
      id: "1",
      name: "Glamourhall – AI Fashion Assistant",
      description:
        "AI-powered fashion recommendation platform that allows users to upload images and receive intelligent styling recommendations using generative AI.",
      techBadges: [
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "Supabase",
        "REST API",
        "Generative AI",
      ],
      github: "https://github.com/avisekhgurung/Glamourhall_v2_fe",
      liveDemo: "https://glamourhall-v2-fe.vercel.app/",
      image: "/featureImage.png",
    },
    {
  id: "2",
  name: "Transport Management System (TMS)",
  description:
    "Enterprise Transport Management System for managing shipments, vehicle tracking, trip planning, and logistics operations with real-time dashboards and analytics.",
  techBadges: ["Node.js", "Express", "React", "PostgreSQL"],
  github: "https://github.com/avisekhgurung",
  liveDemo: "https://tms-k7nd.onrender.com/login",
  image: "/tms.png",
},
    {
      id: "3",
    name: "Educational Excellence Center (EEC)",
description:
  "Scalable microservices-based school management system for handling student records, attendance, exams, fees, and parent-teacher communication, with Redis caching and RabbitMQ for high performance and reliable messaging.",
techBadges: [
  "Node.js",
  "Microservices",
  "Redis",
  "RabbitMQ",
  "PostgreSQL",
  "Express.js",
  "REST API",
],
      github: "https://github.com/avisekhgurung/eec-2",
      liveDemo: "https://eec-2.vercel.app/",
      image: "/eec.png",
    },
    {
      id: "4",
      name: "Sungava Resort - Online Resort Booking",
      description:
        "Online resort booking platform where users can browse rooms, check availability, and complete reservations through a clean booking flow.",
      techBadges: [
        "Node.js",
        "Next.js",
        "React",
        "PostgreSQL",
        "Booking System",
        "REST API",
      ],
      github: "https://github.com/avisekhgurung/sungava",
      liveDemo: "https://sungava.vercel.app/",
      image: "/sungava.png",
    },
  ],
  skills: {
    backend: [
      "Node.js",
      "Express.js",
      "REST API",
      "Microservices",
      "JWT Authentication",
      "Redis",
      "RabbitMQ",
      "Docker",
    ],
    database: ["PostgreSQL", "MongoDB", "MySQL"],
    frontend: ["React.js", "Angular", "HTML", "CSS", "SCSS"],
    ai: ["Generative AI", "API Integration", "Python"],
  },
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Maulana Abul Kalam Azad University",
    duration: "2016 – 2020",
    specialization: [
      "Electronics and Communication Systems",
      "Embedded Systems",
    ],
  },
};
