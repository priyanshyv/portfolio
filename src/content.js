export const links = {
  email: "mailto:priyansh.yv7@gmail.com",
  github: "https://github.com/priyanshyv",
  linkedin: "https://www.linkedin.com/in/priyanshyv",
  x: "https://x.com/priyansh_yv",
  call: "https://cal.com/priyanshyv"
};

export const projects = [
  {
    title: "quickcom",
    metrics: [
      { before: "190", after: "0", label: "oversold units in a flash-sale test" },
      { before: "0.99", after: "0.04", label: "PostgreSQL hits per serviceability request" },
      { after: "< 5 ms", label: "p95 latency under load test" }
    ],
    link: "https://github.com/priyanshyv/quickcom",
    description: "A delivery backend with serviceability checks, flash-sale stock control and checkout recovery.",
    technologies: "(NestJS, PostgreSQL, PostGIS, Redis, Lua, k6)",
    date: "2026 – Ongoing",
    details: [
      "Eliminated overselling in a flash-sale test, reducing oversold units from 190 to 0 through conditional SQL updates, an atomic Redis Lua stock gate and cart-hold cleanup using SKIP LOCKED.",
      "Reduced PostgreSQL hits per serviceability request from 0.99 to 0.04 using PostGIS and geohash caching; load tests reached approximately 15,800–19,200 requests per second with p95 latency below 5 ms.",
      "Implemented checkout recovery using idempotency keys, signed and deduplicated payment webhooks, reconciliation and a transactional outbox.",
      "Exercised duplicate, delayed and lost webhook scenarios in a chaos-testing lab."
    ]
  },
  {
    title: "TwitterMF",
    metrics: [
      { before: "18.6", after: "0.45 ms", label: "timeline query on one million tweets" },
      { after: "~12,600/s", label: "timeline reads in benchmarks" },
      { after: "0.95%", label: "Bloom filter false positives, in 117 KB" }
    ],
    link: "https://github.com/priyanshyv/TwitterMF",
    description: "A distributed social application with hybrid timeline fan-out.",
    technologies: "(NestJS, Next.js, PostgreSQL, Redis, BullMQ, Meilisearch)",
    date: "2026 – Ongoing",
    details: [
      "Reduced timeline query execution time from 18.6 ms to 0.45 ms on a one-million-tweet dataset by rewriting the PostgreSQL query.",
      "Achieved approximately 12,600 timeline reads per second in benchmarks using hybrid fan-out with capped Redis timelines and celebrity-feed merging on read.",
      "Built a Redis Bloom filter with a measured 0.95% false-positive rate using 117 KB.",
      "Implemented single-flight cache locks, Lua rate limiters and a circuit breaker."
    ]
  },
  {
    title: "kafka-order-stream",
    metrics: [
      { after: "5", label: "independent consumer groups fed by one event append" }
    ],
    link: "https://github.com/priyanshyv/kafka-order-stream",
    description: "Event-driven order processing built on a keyed event log.",
    technologies: "(TypeScript, KafkaJS, Redpanda)",
    date: "2026",
    details: [
      "Decoupled checkout from five downstream workflows by replacing direct fan-out with a keyed event-log append consumed independently by email, analytics, inventory, ERP and fraud consumer groups.",
      "Implemented fault tolerance through idempotent inventory processing, retries, a dead-letter queue and full event replay.",
      "Added consumer-lag tooling."
    ]
  }
];

export const skills = [
  { title: "Languages", description: "C++, Java, TypeScript, JavaScript, SQL" },
  { title: "Core Fundamentals", description: "Data Structures and Algorithms, Object-Oriented Design, Complexity Analysis" },
  { title: "Systems", description: "Distributed Systems, Multi-Tiered Systems, Query Systems, Scalability, Fault Tolerance" },
  { title: "Backend and Data", description: "Node.js, NestJS, Express, PostgreSQL, MongoDB, Redis, Elasticsearch, Kafka, BullMQ" },
  { title: "Frontend and Tooling", description: "React, Next.js, Docker, AWS, GitHub Actions, k6" }
];

export const education = [
  {
    title: "Manipal University",
    date: "Nov 2022 – May 2026",
    description: "Bachelor of Technology in Information Technology, CGPA 9.17/10"
  }
];

export const achievements = [
  { title: "Dean's List", description: "Seven consecutive semesters" },
  { title: "Winner, GeekStreak 2024", description: "GeeksforGeeks" },
  { title: "Top 2, Hack2Hire Hackathon", description: "Dell" }
];

export const earlierProjects = [
  {
    title: "StudyNotion",
    link: "https://padhaicrow.vercel.app/",
    description: "An ed-tech platform built on the MERN stack for course creation, consumption, and rating.",
    technologies: "(MongoDB, ExpressJS, ReactJS, NodeJS, WebRTC, Socket.IO)",
    date: "Mar 2024 – Sept 2024",
    details: [
      "Developed student and instructor-specific pages.",
      "Integrated user authentication with OTP verification and password recovery.",
      "Implemented secure payment processing using Razorpay API.",
      "Enabled course management with CRUD operations and media handling.",
      "Added live video classes using WebRTC and Socket.IO.",
      "Integrated an online code compiler supporting multiple programming languages."
    ]
  },
  {
    title: "Reposheet",
    link: "https://reposheet.onrender.com/",
    description: "A GitHub-like app, allowing users to manage repositories and host their own Git server on AWS.",
    technologies: "(ExpressJS, ReactJS, NodeJS, AWS)",
    date: "Jul 2024 – Aug 2024",
    details: [
      "Implemented SSH key integration for secure repository access and management.",
      "Provided a detailed in-app guide for launching and configuring an AWS Git server.",
      "Enabled version control through the creation and management of bare Git repositories.",
      "Integrated user authentication for a personalized experience with Git accounts using Passport.js."
    ]
  },
  {
    title: "Musical Showcase",
    link: "https://github.com/priyanshyv/SM-project",
    description: "A fan webpage for SEEDHEMAUT, featuring hip-hop content and wishlist functionality.",
    technologies: "(ReactJS, Tailwind, CSS, JavaScript, HTML, XAMPP, MySQL)",
    date: "Dec 2023 – Mar 2024",
    details: [
      "Enhanced user experience with a secure routing system and a visually appealing interface, resulting in increased engagement.",
      "The webpage provides comprehensive information about hip-hop and allows users to explore and interact with content."
    ]
  },
  {
    title: "Video Call App",
    link: "https://video-call-mern-front.onrender.com/",
    description: "A real-time video call application using WebRTC and Socket.IO.",
    technologies: "(ReactJS, WebRTC, Socket.IO)",
    date: "Aug 2024 – Sept 2024",
    details: [
      "Implemented peer-to-peer video and audio communication.",
      "Enabled group video calls with dynamic user management.",
      "Integrated chat functionality for text communication during calls."
    ]
  },
  {
    title: "Online Code Compiler",
    link: "https://onlinecoderunner.onrender.com/",
    description: "An online code compiler using the Monaco editor, supporting multiple programming languages.",
    technologies: "(ReactJS, Monaco Editor, WebAssembly)",
    date: "Oct 2024 – Nov 2024",
    details: [
      "Implemented live code execution for multiple programming languages.",
      "Provided syntax highlighting and IntelliSense features.",
      "Enabled user collaboration through real-time editing."
    ]
  }
];
