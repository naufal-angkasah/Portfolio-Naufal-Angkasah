import type { Certificate } from "@/data/certificates";
import type { Language } from "@/context/LanguageContext";

type CertificateTranslation = {
  title?: string;
  desc: string;
};

export const certificatesEn: Record<string, CertificateTranslation> = {
  "sib-dicoding-cycle-4-front-end-back-end": {
    title: "SIB Dicoding Cycle 4 — Front-End & Back-End",
    desc: "Certified Independent Study (SIB) Batch 4 certificate from Dicoding Indonesia, specializing intensively in Front-End and Back-End Web Development.",
  },
  "mentor-dicoding-batch-6": {
    title: "Dicoding Mentor — Batch 6",
    desc: "Official mentor certificate for Dicoding Batch 6, guiding participants through web development, programming fundamentals, and weekly capstone consultations.",
  },
  "menjadi-front-end-web-developer-expert": {
    title: "Front-End Web Developer Expert",
    desc: "Expert-level Dicoding certification covering Progressive Web Apps (PWA), web accessibility, performance optimization, automated testing, and production deployment.",
  },
  "belajar-fundamental-front-end-web-development": {
    title: "Front-End Web Development Fundamentals",
    desc: "Core Front-End engineering covering DOM manipulation, Web Components, NPM ecosystem, module bundlers, asynchronous requests, and clean architecture.",
  },
  "belajar-dasar-pemrograman-web": {
    title: "Web Programming Basics",
    desc: "Foundations of semantic HTML5, modern CSS layout (Flexbox/Grid), and JavaScript to build responsive and interactive web interfaces.",
  },
  "belajar-dasar-pemrograman-javascript": {
    title: "JavaScript Programming Fundamentals",
    desc: "Industry-standard JavaScript competency for Web & Back-End Node.js development covering core syntax, OOP, functional programming, asynchronous workflows, and automated testing (ID: N9ZO4886DZG5).",
  },
  "dicoding-certificate-collection": {
    title: "Cloud Practitioner Essentials (AWS Cloud Basics)",
    desc: "Cloud Computing competency certificate aligned with Amazon Web Services (AWS) global standards covering cloud architecture, compute, networking, AWS security, and pricing models (ID: 6RPN64KL8P2M).",
  },
  "junior-cyber-security": {
    title: "Junior Cyber Security",
    desc: "Comprehensive training on cyber-attack vectors (SQL injection, brute force, phishing), defensive strategies, ethical hacking basics, and security awareness.",
  },
  "junior-network-administrator": {
    title: "Junior Network Administrator",
    desc: "Network architecture, OSI model, TCP/IP addressing, routing & switching, firewall configuration, and network simulation labs using Cisco Packet Tracer.",
  },
  "fga-datacom-x-huawei-ict": {
    title: "FGA Datacom x Huawei ICT",
    desc: "Huawei ICT Academy Fresh Graduate Academy program covering networking fundamentals, data communications, VLANs, routing protocols, and Huawei enterprise equipment.",
  },
  "datacom-november-training": {
    title: "Datacom Advanced Networking Training",
    desc: "Advanced Datacom training covering enterprise networking troubleshooting, topology optimization, and Huawei enterprise router/switch configuration.",
  },
  "huawei-hcia-security": {
    title: "Huawei Certified ICT Associate (HCIA) — Security",
    desc: "Official Huawei HCIA-Security certification validating enterprise network security, firewall policies, VPN, cryptography, intrusion prevention, and infrastructure security management (No: 010100301397808862131999958).",
  },
  "huawei-certified-network-associate": {
    title: "Huawei Certified ICT Associate (HCIA) — Datacom",
    desc: "Official Huawei HCIA-Datacom certification covering enterprise networking, datacom architecture, router & switch configuration, routing protocols, and large-scale network management (No: 010103901397808839251734998).",
  },
  "huawei-hcia-routing-switching": {
    title: "Huawei Certified ICT Associate (HCIA) — Routing & Switching",
    desc: "Official Huawei HCIA-Routing & Switching certification covering OSPF, RIP, static routing, VLAN switching, STP, ACL security policies, and enterprise troubleshooting (No: 010100101808454691250902).",
  },
  "network-security-informatika-usk": {
    title: "Network Security — Informatics USK",
    desc: "Certificate of competency in Network Security awarded by the Department of Informatics, Universitas Syiah Kuala.",
  },
  "belajar-jaringan-komputer-untuk-pemula": {
    title: "Computer Networking for Beginners",
    desc: "Foundational computer networking covering topologies, IP addressing, subnetting, DNS, DHCP, and core network administration concepts.",
  },
  "prompt-engineering-untuk-software-developer": {
    title: "Prompt Engineering for Software Developers",
    desc: "Prompt Engineering competency certificate (16 hours). Covers adaptive prompt patterns, best practices for integrating GenAI into development workflows, and AI limitations & ethics (ID: 2VX3VY5YQPYQ).",
  },
  "belajar-machine-learning-untuk-pemula": {
    title: "Machine Learning for Beginners",
    desc: "Machine Learning competency certificate (90 hours). Covers end-to-end ML workflows, Supervised Learning (KNN, Decision Tree, Linear Regression), Unsupervised Clustering (K-Means), feature engineering, and hyperparameter tuning (ID: JMZVL90QQXN9).",
  },
  "belajar-dasar-ai": {
    title: "Artificial Intelligence Fundamentals",
    desc: "AI Fundamentals completion certificate (10 hours). Covers core Artificial Intelligence concepts, data utilization for AI systems, Machine Learning introduction, and Deep Learning fundamentals (ID: GRX509302Z0M).",
  },
  "data-ai-agent-for-data-analysis": {
    title: "Data — AI Agent for Data Analysis",
    desc: "IBM SkillsBuild University Education graduation certificate for Data — AI Agent for Data Analysis & end-to-end AI workflow capstone completion (ID: 02055/H8/CSR/ISUE/V/2026).",
  },
  "transcript-score-ai-agent-for-data-analysis-8715100": {
    title: "Transcript & Score: AI Agent for Data Analysis (87.15/100)",
    desc: "Official project building transcript (Score: 87.15/100) covering AI Foundations (IBM Granite, Vibe Coding), AI Agent Development (IBM Bob), and Langflow workflow orchestration (ID: 03560/H8/CSR/ISUE/V/2026).",
  },
  "classifying-data-using-ibm-granite": {
    title: "Classifying Data Using IBM Granite",
    desc: "Hands-on credential applying IBM Granite foundation models for automated data classification, labeling, and evaluation workflows.",
  },
  "data-science-landscape": {
    title: "Data Science Landscape",
    desc: "Overview of the modern Data Science ecosystem including methodologies, core tooling, career tracks, and enterprise industry use cases.",
  },
  "getting-started-with-data": {
    title: "Getting Started with Data",
    desc: "IBM credential validating data fundamentals including data structures, collection pipelines, cleaning strategies, and exploratory analytics.",
  },
  "introduction-to-data-concepts": {
    title: "Introduction to Data Concepts",
    desc: "Foundational introduction to structured vs. unstructured data, database systems, data governance, and data-driven decision making.",
  },
  "introduction-to-tableau-desktop": {
    title: "Introduction to Tableau Desktop",
    desc: "Data visualization training with Tableau Desktop covering dashboard design, chart selection, live data connectors, and interactive executive reporting.",
  },
  "unleashing-the-power-of-ai-agents": {
    title: "Unleashing the Power of AI Agents",
    desc: "Deep dive into autonomous AI Agents, tool-calling architectures, prompt orchestration, LLM integration, and real-world enterprise deployments.",
  },
  "ibm-skillsbuild-achievement": {
    title: "IBM SkillsBuild Achievement",
    desc: "IBM SkillsBuild achievement badge recognizing completion of the Data Science and Artificial Intelligence fundamentals learning track.",
  },
  "getting-started-with-data-credly-badge": {
    title: "Getting Started with Data — Credly Verified Badge",
    desc: "Verified Credly digital credential issued by IBM SkillsBuild confirming foundational competency in data analytics.",
  },
  "memulai-pemrograman-dengan-python": {
    title: "Getting Started with Python Programming",
    desc: "Industry-standard Python programming competency certificate (60 hours) covering control flow, arrays & matrices, functions, OOP, PEP8 style, unit testing, and popular libraries (ID: 0LZ0JGJ80X65).",
  },
  "pengenalan-ke-logika-pemrograman": {
    title: "Introduction to Programming Logic (Logic 101)",
    desc: "Programming Logic 101 covering flowcharts, pseudocode, variables, conditional branching, iteration, and algorithmic problem-solving.",
  },
  "memulai-dasar-pemrograman-untuk-menjadi-pengembang-software": {
    title: "Programming Basics for Software Developers",
    desc: "Core software engineering foundations covering OOP paradigms, version control, software development lifecycle, and clean code principles.",
  },
  "memulai-pemrograman-dengan-java": {
    title: "Getting Started with Java Programming",
    desc: "Java programming fundamentals covering core syntax, object-oriented design, collections framework, exception handling, and practical projects.",
  },
  "belajar-dasar-git-dengan-github": {
    title: "Git & GitHub Fundamentals",
    desc: "Version control mastery using Git & GitHub including branching strategies, merging, pull requests, team collaboration workflows, and CI/CD basics.",
  },
  "belajar-dasar-dasar-devops": {
    title: "DevOps Fundamentals",
    desc: "Core DevOps concepts including CI/CD automation pipelines, containerization, cloud deployment strategies, observability, and Infrastructure as Code.",
  },
  "belajar-strategi-pengembangan-diri": {
    title: "Personal Development Strategy",
    desc: "Professional growth certification covering growth mindset cultivation, time management, adaptability, and designing a structured Personal Development Plan (ID: NVP7WO3G4ZR0).",
  },
  "introduction-to-financial-literacy": {
    title: "Introduction to Financial Literacy",
    desc: "Financial literacy certificate from Coding Camp powered by DBS Foundation 2026 (6 hours), covering daily finance principles, long-term investment strategies, and smart borrowing (ID: 53XEMJD40PRN).",
  },
  "kampus-merdeka-telkom-indonesia": {
    title: "Kampus Merdeka Internship — Telkom Indonesia",
    desc: "Official Kampus Merdeka Batch 5 internship certificate at PT Telkom Indonesia as a Full Stack Engineer working with Vue 3, JavaScript, and enterprise API integration.",
  },
  "mengoptimalkan-linkedin-untuk-personal-branding": {
    title: "Optimizing LinkedIn for Personal Branding",
    desc: "Professional personal branding workshop covering LinkedIn profile optimization, strategic networking, technical content creation, and career positioning.",
  },
  "hmif-kabinet-infinity-2024": {
    title: "HMIF Infinity Cabinet 2024",
    desc: "Organizational leadership certificate for serving in the Informatics Student Association (HMIF) Infinity Cabinet 2024 at Universitas Syiah Kuala.",
  },
};

export function getLocalizedCertificate(
  cert: Certificate,
  language: Language
): Certificate {
  if (language === "id") return cert;
  const tr = certificatesEn[cert.slug];
  if (!tr) return cert;
  return {
    ...cert,
    title: tr.title ?? cert.title,
    desc: tr.desc,
  };
}
