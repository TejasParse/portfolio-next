export type ContactLink = {
  href: string;
  label: string;
  value: string;
};

export type Stat = {
  label: string;
  value: string;
  note: string;
};

export type Experience = {
  company: string;
  companyType: string;
  dates: string;
  location: string;
  role: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export type Project = {
  category: string;
  description: string;
  highlights: string[];
  href?: string;
  label?: string;
  name: string;
  stack: string[];
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type Spotlight = {
  title: string;
  description: string;
  eyebrow: string;
  href?: string;
  label?: string;
};

export type Education = {
  degree: string;
  school: string;
  dates: string;
  coursework: string;
  gpa: string;
};

export const contactLinks: ContactLink[] = [
  {
    href: "mailto:tparse21@gmail.com",
    label: "Email",
    value: "tparse21@gmail.com",
  },
  {
    href: "https://www.linkedin.com/in/tejasparse/",
    label: "LinkedIn",
    value: "linkedin.com/in/tejasparse",
  },
  {
    href: "https://github.com/TejasParse",
    label: "GitHub",
    value: "github.com/TejasParse",
  },
  {
    href: "https://leetcode.com/u/IamSPEED21/",
    label: "LeetCode",
    value: "leetcode.com/u/IamSPEED21",
  },
  {
    href: "https://www.worldcubeassociation.org/persons/2017PARS06",
    label: "Cubing",
    value: "worldcubeassociation.org/persons/2017PARS06",
  },
];

export const principles: Spotlight[] = [
  {
    eyebrow: "Pattern Recognition",
    title: "I like untangling messy systems until the right abstraction appears.",
    description:
      "Speedcubing trains you to recognize structure quickly. That same instinct shows up in how I refactor APIs, design component systems, and streamline delivery pipelines.",
  },
  {
    eyebrow: "Calm Under Pressure",
    title: "Fast decisions matter most when the system is already moving.",
    description:
      "I enjoy environments where product expectations are high and the execution window is short, whether that means shipping UI workflows, test automation, or streaming infrastructure.",
  },
  {
    eyebrow: "Layer-by-Layer Thinking",
    title: "Good software is solved in layers, not with chaos.",
    description:
      "I move from user experience to data flow to infrastructure intentionally, which helps me ship work that feels polished in the browser and reliable in production.",
  },
];

export const experienceList: Experience[] = [
  {
    company: "Psych for Life",
    companyType: "Arizona State University",
    dates: "Dec 2024 - Present",
    location: "Phoenix, AZ",
    role: "Software Engineer",
    summary:
      "Owning product-facing workflows and backend performance improvements for a customer-facing mental health platform.",
    bullets: [
      "Overhauled a manual image update process with a React asset dashboard and a Node.js plus MongoDB AWS S3 resolution flow, reducing update time from 1 hour to 5 minutes.",
      "Engineered a reusable React and TypeScript content component library with a WYSIWYG editor, calendar, and priority modules that helped non-technical managers assemble structured content 2.4x faster.",
      "Refactored multi-query backend joins into MongoDB aggregation pipelines, reducing average API latency by 40 percent.",
      "Implemented role-based access control with AWS DocumentDB and Cognito for a system serving 1,000 plus customers.",
    ],
    stack: ["React", "TypeScript", "Node.js", "MongoDB", "DocumentDB", "AWS S3", "Cognito"],
  },
  {
    company: "Master Electronics",
    companyType: "Enterprise Commerce",
    dates: "Sep 2025 - Present",
    location: "Phoenix, AZ",
    role: "Software Engineer Intern",
    summary:
      "Working across quality, data pipelines, search freshness, and AI-assisted operations inside a production Next.js environment.",
    bullets: [
      "Developed 200 plus end-to-end and component tests with Playwright, Jest, and React Testing Library for a Next.js application.",
      "Built a Kafka-based ETL pipeline to process roughly 14.4 million daily ERP changes with streaming transformations into PostgreSQL.",
      "Designed a Python-based Databricks PySpark batch replication pipeline to rehydrate PostgreSQL from ERP during failures, processing more than 1 billion rows per run to ensure data integrity.",
      "Replaced a weekly Elasticsearch indexing flow with a two-hour refresh pipeline, improving search freshness by 84x.",
      "Contributed to PO-Miner, an LLM-powered purchase order extraction system on FastAPI using GPT-4o and Claude that reached 88 percent structured data accuracy.",
    ],
    stack: [
      "Next.js",
      "Node.js",
      "Python",
      "Playwright",
      "Databricks",
      "Kafka",
      "PySpark",
      "PostgreSQL",
      "Elasticsearch",
      "FastAPI",
    ],
  },
  {
    company: "Walnutech PBC",
    companyType: "ML Platform",
    dates: "Jun 2025 - Aug 2025",
    location: "Phoenix, AZ",
    role: "Software Engineer Intern",
    summary:
      "Focused on cloud delivery and backend efficiency for a machine-learning product team.",
    bullets: [
      "Automated CI/CD for a Python FastAPI backend with GitHub Actions and AWS Copilot, reducing manual release effort by 70 percent.",
      "Redesigned the database schema, cutting table count by 30 percent and reducing join-heavy query paths.",
    ],
    stack: ["React", "Next.js", "Python", "FastAPI", "Supabase", "GitHub Actions", "AWS Copilot", "SQL"],
  },
  {
    company: "Datstek",
    companyType: "Product Engineering",
    dates: "Jan 2024 - Jun 2024",
    location: "Remote",
    role: "Software Engineer Intern",
    summary:
      "Built internal tooling and mobile-first workflows that served both business operations and field teams.",
    bullets: [
      "Saved 12,000 dollars annually by building an in-house legal document templating and signing system using Node.js, React, and PostgreSQL.",
      "Built a React Native electoral campaign app backed by FastAPI and PostgreSQL that supported more than 2,000 party members.",
    ],
    stack: ["React", "React Native", "Node.js", "FastAPI", "PostgreSQL"],
  },
  {
    company: "Settyl Tech",
    companyType: "Supply Chain Systems",
    dates: "May 2023 - Sep 2023",
    location: "Remote",
    role: "Software Engineer Intern",
    summary:
      "Worked on distributed event systems and micro-frontend ownership in a supply chain product.",
    bullets: [
      "Migrated inter-database event streaming from Kafka to Azure Event Hubs across a Node.js system, reducing sync latency by 19 percent.",
      "Owned 2 of 12 React micro-frontend modules, coordinated releases, and mentored a junior intern.",
    ],
    stack: ["React", "Node.js", "Kafka", "Azure Event Hubs", "Micro-frontends"],
  },
  {
    company: "Appscms Technologies",
    companyType: "Consumer Web Tools",
    dates: "Jul 2022 - Nov 2022",
    location: "Remote",
    role: "Software Engineer Intern",
    summary:
      "Shipped high-volume browser tooling for a consumer audience at scale.",
    bullets: [
      "Built 50 plus browser-side GIF processing tools with JavaScript and HTML Canvas for a platform serving more than 700,000 monthly sessions.",
    ],
    stack: ["JavaScript", "HTML Canvas", "Web Performance", "Product UI"],
  },
];

export const featuredProjects: Project[] = [
  {
    category: "Data Storytelling",
    description:
      "A scrollytelling experience that turns higher education outcomes into a progressive narrative instead of a static chart dump.",
    href: "https://tejasparse.github.io/is-college-worth/index.html",
    highlights: [
      "Served as software architect for the team project.",
      "Designed a tassel-based sunburst interaction for progressive data disclosure.",
    ],
    label: "Live Site",
    name: "Is College Worth It?",
    stack: ["D3.js", "JavaScript", "HTML", "CSS", "Narrative Visualization"],
  },
  {
    category: "Edge + Cloud ML",
    description:
      "Simulated an IoT deployment where detection happens at the edge and recognition happens in the cloud through decoupled services.",
    href: "https://github.com/TejasParse/iot-cloud-recognition",
    highlights: [
      "Configured AWS IoT Greengrass Core and Client on EC2-simulated devices.",
      "Integrated Python MTCNN, SQS, and Lambda for split inference responsibilities.",
    ],
    label: "GitHub",
    name: "Scalable Edge-Cloud ML Pipeline",
    stack: ["Python", "AWS IoT Greengrass", "AWS Lambda", "SQS", "MTCNN"],
  },
  {
    category: "LLM Evaluation",
    description:
      "A reasoning benchmark workflow designed to diagnose how large language models fail, not just whether they fail.",
    href: "https://drive.google.com/file/d/1nX9JLAeOJw6r0ApDnVk91uGNOcCNQRwH/view?usp=sharing",
    highlights: [
      "Evaluated LLaMA and ChatGPT on logical reasoning tasks.",
      "Built an auto-evaluator agent that classified reasoning failures with 81.98 percent accuracy.",
    ],
    label: "Report",
    name: "Auto-Evaluator for LLM Logical Reasoning",
    stack: ["Python", "LLMs", "Evaluation", "Taxonomy Design", "Agents"],
  },
  {
    category: "Mobile App",
    description:
      "A native Android Misere Tic Tac Toe app with AI, local multiplayer, and Bluetooth-based play.",
    href: "https://github.com/TejasParse/misere-tic-tac-toe",
    highlights: [
      "Developed a Kotlin-based Android app with AI, local, and Bluetooth multiplayer modes.",
      "Implemented bidirectional Bluetooth socket sync with a JSON-based protocol for real-time state updates.",
      "Built an AI opponent using Minimax with alpha-beta pruning and three adaptive difficulty levels.",
    ],
    name: "Misere Tic Tac Toe App",
    label: "GitHub",
    stack: ["Kotlin", "Android", "Bluetooth", "JSON", "Minimax", "Alpha-Beta Pruning"],
  },
  {
    category: "Realtime Multiplayer",
    description:
      "A real-time UNO multiplayer game built with a React frontend and Node.js backend.",
    href: "https://visionary-bavarois-a68d02.netlify.app/",
    highlights: [
      "Developed a multiplayer UNO experience with chat room support and robust socket-based realtime updates.",
      "Designed a centralized game server with dynamic rooms and turn-based game logic.",
      "Built the realtime interface with Tailwind CSS and Framer Motion.",
    ],
    name: "UNO Multiplayer",
    label: "Live Site",
    stack: ["React", "Node.js", "Socket.IO", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Video Search + ML",
    description:
      "A PyTorch-based HMDB51 system for video classification and similarity search.",
    href: "https://github.com/TejasParse/multimedia-retrieval/tree/master",
    highlights: [
      "Built a video classification and retrieval pipeline with feature extraction and dimensionality reduction.",
      "Used K-NN, SVM, and relevance feedback to improve classification and iterative search quality.",
      "Optimized similarity retrieval with LSH and clustering for faster, more accurate results.",
    ],
    name: "Video Classification and Search",
    label: "GitHub",
    stack: ["Python", "PyTorch", "K-NN", "SVM", "LSH", "Clustering"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    items: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Java",
      "Kotlin",
      "HTML",
      "CSS",
    ],
  },
  {
    name: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "Bootstrap",
      "Redux",
      "TanStack Query",
    ],
  },
  {
    name: "Backend & APIs",
    items: [
      "Node.js",
      "FastAPI",
      "NestJS",
      "GraphQL",
      "REST APIs",
      "Socket.IO",
    ],
  },
  {
    name: "Testing",
    items: [
      "Pytest",
      "React Testing Library",
      "Playwright",
      "Jest",
    ],
  },
  {
    name: "AI & ML",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "spaCy",
      "Jupyter",
      "LangChain",
    ],
  },
  {
    name: "Databases",
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
      "SQLite",
      "DynamoDB",
      "DocumentDB",
      "Elasticsearch",
    ],
  },
  {
    name: "Cloud & Infrastructure",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "GitHub Actions",
      "AWS",
      "Azure",
      "Apache Kafka",
      "KafkaJS",
      "Spark",
      "PySpark",
      "Databricks",
      "Debezium",
      "Spark SQL",
    ],
  },
];

export const spotlightItems: Spotlight[] = [
  {
    eyebrow: "Leadership",
    title: "President, Projects Club (IOTA)",
    description:
      "Organized bootcamps and hackathons that impacted 1,000 plus students during my B.Tech.",
  },
  {
    eyebrow: "Research",
    title: "IEEE Author, QAAD: Quality Aware Adaptive Denoising",
    description:
      "Published research in 2024 proposing a novel metric for choosing the right image denoising algorithm.",
    href: "https://ieeexplore.ieee.org/document/10511652",
    label: "Read paper",
  },
  {
    eyebrow: "Achievement",
    title: "Winner, Smart India Hackathon 2023",
    description:
      "Won among 200 plus teams and also placed at global rank 3425 in Google Hash Code 2022.",
  },
  {
    eyebrow: "Recognition",
    title: "New American University Merit Scholarship",
    description:
      "Awarded 9,000 dollars for outstanding academic performance at Arizona State University.",
  },
];

export const educationList: Education[] = [
  {
    degree: "MS in Computer Science",
    school: "Arizona State University",
    dates: "Aug 2024 - May 2026",
    coursework:
      "Cloud Computing, Mobile Computing, Software Testing, Multimedia and Web Databases",
    gpa: "4.0 GPA",
  },
  {
    degree: "B.Tech in Computer Science and Engineering",
    school: "Indian Institute of Information Technology",
    dates: "Aug 2020 - May 2024",
    coursework:
      "Distributed Computing, Database Systems, Data Structures and Algorithms, Object-Oriented Programming",
    gpa: "3.8 GPA",
  },
];
