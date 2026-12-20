export type Service = {
  slug: string;
  short: string;
  title: string;
  headline: string;
  intro: string;
  groups: { name: string; text?: string; items: string[] }[];
};

export const services: Service[] = [
  {
    slug: "ai-development",
    short: "AI Development",
    title: "AI Solutions",
    headline: "Artificial Intelligence That Works for Your Business.",
    intro:
      "We help organisations integrate artificial intelligence into products, workflows and business operations — practical solutions that improve productivity, simplify information access and enable intelligent automation.",
    groups: [
      { name: "Generative AI Applications", text: "Applications that use large language models to generate, analyse, summarise and transform information.", items: ["OpenAI API integration", "Gemini API integration", "Custom LLM-powered applications", "AI content generation", "Intelligent document processing", "AI-assisted reporting"] },
      { name: "AI Assistants & Chatbots", text: "Intelligent assistants that understand queries and respond using business knowledge and connected sources.", items: ["Customer support assistants", "Internal knowledge assistants", "Website AI chatbots", "Educational AI assistants", "Context-aware conversations", "Business workflow assistants"] },
      { name: "Retrieval-Augmented Generation", text: "Connect language models to your structured and unstructured knowledge so answers draw on your own data.", items: ["Document ingestion", "Text extraction and processing", "Intelligent chunking", "Embedding generation", "Vector database integration", "Semantic search", "Context retrieval", "LLM response generation"] },
      { name: "AI Automation", text: "Reduce repetitive work by integrating intelligent models into existing applications and workflows.", items: ["Automated content creation", "Document processing", "Workflow assistance", "Data extraction", "Intelligent classification", "AI-powered recommendations"] },
      { name: "Local AI & LLM Infrastructure", text: "Private and self-hosted AI environments using local language models and supporting infrastructure.", items: ["Ollama-based model deployment", "Model integration", "Local inference workflows", "Embedding infrastructure", "Qdrant vector search", "AI application architecture"] },
    ],
  },
  {
    slug: "software-development",
    short: "Software Engineering",
    title: "Software Development",
    headline: "Software Engineered for Real-World Business Needs.",
    intro: "We design and develop modern applications that combine performance, scalability and intuitive functionality.",
    groups: [
      { name: "Full-Stack Web Development", text: "Complete web applications with responsive interfaces, secure backend services and structured databases.", items: ["Responsive interfaces", "Secure backends", "Structured databases"] },
      { name: "MERN Stack Development", text: "Dynamic applications, dashboards, business portals and custom software using modern JavaScript.", items: ["MongoDB", "Express.js", "React.js", "Node.js"] },
      { name: "Enterprise Applications", text: "Business applications supporting complex workflows, permissions, reporting and integrations.", items: ["Complex workflows", "User permissions", "Operational reporting", "Integrations"] },
      { name: "API Development & Integration", text: "REST APIs connecting frontends, backend services, databases and third-party platforms.", items: ["REST APIs", "Third-party integrations", "Service connectivity"] },
      { name: "Database Engineering", text: "Design and management of structured and unstructured data systems.", items: ["MySQL", "MongoDB", "PostgreSQL"] },
    ],
  },
  {
    slug: "saas-development",
    short: "SaaS Development",
    title: "SaaS & Enterprise Platforms",
    headline: "Products Built to Scale With You.",
    intro: "We build subscription-based platforms, multi-user systems, business dashboards and scalable software products.",
    groups: [
      { name: "Custom SaaS Development", items: ["Subscription-based platforms", "Multi-user systems", "Business dashboards", "Scalable software products"] },
      { name: "Platform Foundations", items: ["User permissions", "Operational reporting", "API integrations", "Scalable architecture"] },
    ],
  },
  {
    slug: "ui-ux-design",
    short: "UI/UX Design",
    title: "UI/UX & Digital Product Design",
    headline: "Experiences Designed Around People.",
    intro: "We create digital experiences that combine visual quality, usability and business objectives — intuitive, consistent, accessible and visually engaging.",
    groups: [
      { name: "Services", items: ["User research and discovery", "User flows and journey mapping", "Information architecture", "Wireframing", "Interactive prototyping", "High-fidelity UI design", "Responsive interface design", "Design systems", "Usability improvements", "UX audits"] },
    ],
  },
  {
    slug: "ecommerce-development",
    short: "E-commerce",
    title: "E-commerce & Digital Platforms",
    headline: "Digital Commerce Built for Growth.",
    intro: "We develop commerce platforms and industry-specific digital products that simplify business transactions and customer experiences.",
    groups: [
      { name: "Services", items: ["B2B marketplace development", "B2C e-commerce development", "Product catalogue management", "Vendor and retailer portals", "Inventory management", "Order management", "Payment gateway integration", "Custom ordering workflows", "Subscription-based platforms", "Customer management systems"] },
    ],
  },
  {
    slug: "cloud-deployment",
    short: "Cloud & Deployment",
    title: "Cloud & Deployment",
    headline: "From Development to Production.",
    intro: "A successful application needs more than good development. It needs a reliable production environment — maintainable and appropriate for each application's requirements.",
    groups: [
      { name: "Deployment lifecycle", items: ["VPS and cloud server configuration", "Linux server setup", "Application deployment", "Domain and DNS configuration", "SSL certificate setup", "Backend process management", "Database deployment", "Environment configuration", "Performance optimisation", "Maintenance and monitoring"] },
    ],
  },
];

export const whatWeDo = [
  { t: "AI & Intelligent Systems", d: "AI-powered solutions that help organisations automate workflows, process information, generate content and make smarter decisions.", slug: "ai-development" },
  { t: "Custom Software Engineering", d: "Scalable web applications, enterprise systems, SaaS platforms and custom business software tailored to operational requirements.", slug: "software-development" },
  { t: "Digital Product Design", d: "Complex ideas turned into intuitive experiences through research, UX strategy, interface design and interactive prototypes.", slug: "ui-ux-design" },
  { t: "Digital Commerce & Platforms", d: "E-commerce solutions, B2B marketplaces and industry-specific platforms connecting customers, businesses and operations.", slug: "ecommerce-development" },
  { t: "Cloud & Deployment", d: "From development to production: server configuration, deployment, database setup and infrastructure management.", slug: "cloud-deployment" },
  { t: "Business Automation", d: "We connect systems, streamline repetitive workflows and build intelligent automation that improves efficiency.", slug: "ai-development" },
] as const;

export const capabilities = [
  "Artificial Intelligence & Generative AI",
  "Custom Software Development",
  "Full-Stack MERN Development",
  "UI/UX & Digital Product Design",
  "SaaS & Enterprise Platforms",
  "Cloud Deployment & Engineering",
];

export type Project = { slug: string; name: string; kind: string; description: string; focus: string[]; url: string };
export const projects: Project[] = [
  { slug: "flux-corporation", name: "Flux Corporation", kind: "Corporate Website & Digital Experience", description: "A corporate digital presence designed to communicate business capabilities, establish brand credibility and provide a professional online experience.", focus: ["Corporate website experience", "Responsive frontend implementation", "Business-focused content presentation", "Digital presence and deployment"], url: "https://www.fluxcorporation.in/" },
  { slug: "cottonunique", name: "Cottonunique", kind: "E-commerce & Sustainable Product Platform", description: "An e-commerce experience for a sustainable textile and tote bag brand, designed to present products professionally and support an online shopping journey.", focus: ["E-commerce experience", "Product catalogue presentation", "Responsive interface", "Brand-focused digital experience", "Online shopping functionality"], url: "https://cottonunique.com/" },
  { slug: "kalkata-jewels", name: "Kalkata Jewels", kind: "B2B Jewellery Sourcing Platform", description: "A digital jewellery sourcing experience connecting retailers and manufacturers through product discovery, business-oriented functionality and streamlined sourcing workflows.", focus: ["B2B digital platform", "Retailer and manufacturer experiences", "Jewellery product discovery", "Gold-rate calculation functionality", "Custom-order workflows", "Digital business experience"], url: "https://kalkatta-jewels.netlify.app/" },
];

export const process = [
  ["Discover", "We understand your business, goals, target audience, requirements and challenges."],
  ["Strategise", "We define the solution, technology stack, architecture, project scope and delivery roadmap."],
  ["Design", "We create user journeys, wireframes, visual designs and prototypes to establish the product experience."],
  ["Engineer", "We develop frontend interfaces, backend services, databases, integrations and AI capabilities."],
  ["Validate", "We test functionality, responsiveness, performance, integrations and important user workflows."],
  ["Deploy", "We configure production infrastructure, deploy the application and prepare it for real-world use."],
  ["Evolve", "Improvements, maintenance, feature development and ongoing optimisation."],
] as const;

export const stack: [string, string[]][] = [
  ["Frontend", ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]],
  ["Backend", ["Node.js", "Express.js", "PHP", "Python"]],
  ["Databases", ["MongoDB", "MySQL", "PostgreSQL"]],
  ["Artificial Intelligence", ["OpenAI API", "Gemini", "Ollama", "Large Language Models", "Prompt Engineering"]],
  ["RAG & Vector Infrastructure", ["Qdrant", "Embeddings", "Semantic Search", "Retrieval-Augmented Generation"]],
  ["Design & Prototyping", ["Figma", "Wireframing", "Prototyping", "Design Systems"]],
  ["Infrastructure & Deployment", ["Linux", "VPS", "Hostinger", "cPanel", "PM2", "Git", "API Integrations"]],
];

export const whyUs = [
  ["End-to-End Development", "From discovery and design to engineering and deployment, we understand the complete digital product lifecycle."],
  ["AI-First Thinking", "We identify meaningful opportunities to integrate AI into applications and business operations."],
  ["Custom-Built Solutions", "We focus on business-specific requirements instead of forcing every project into the same template."],
  ["Modern Technology", "We work with contemporary development frameworks, databases and AI technologies."],
  ["Business-Oriented Engineering", "Solutions designed around usability, operational requirements and long-term product growth."],
  ["Scalable Architecture", "We consider maintainability, future features, integrations and performance during development."],
] as const;

export const industries = ["Education & EdTech", "E-commerce & Retail", "Jewellery & Fashion", "Healthcare technology", "Financial technology", "Real estate", "Logistics & Supply Chain", "Professional Services", "SaaS & Technology Startups", "Manufacturing & Enterprise"];

export const values = [
  ["Innovation", "We continuously explore emerging technologies and new approaches to solving problems."],
  ["Engineering Excellence", "We prioritise clean architecture, maintainability, performance and reliability."],
  ["Intelligence", "We use AI to make products and workflows smarter and more useful."],
  ["Transparency", "We value honest communication, clear expectations and collaborative development."],
  ["Ownership", "We focus on delivering complete solutions, from initial concept through deployment."],
  ["Evolution", "We believe technology must continuously improve to remain relevant."],
] as const;

export const faqs = [
  ["What does KRAFTIC-AI do?", "KRAFTIC-AI provides AI development, custom software engineering, full-stack web development, UI/UX design, digital platform development and deployment services."],
  ["Do you develop custom AI applications?", "Yes. We can develop AI-powered applications using LLM APIs, custom workflows, document processing, RAG architecture, vector search and other AI technologies based on project requirements."],
  ["Can you build a complete web application?", "Yes. We can support the complete lifecycle, including discovery, UI/UX, frontend development, backend development, database integration, testing and deployment."],
  ["Do you develop MERN stack applications?", "Yes. We work with MongoDB, Express.js, React.js and Node.js to develop modern web applications, business platforms and custom software."],
  ["Can you redesign an existing application?", "Yes. Existing applications can be assessed for user experience, architecture, performance and functionality, followed by a redesign or modernisation plan."],
  ["Do you provide deployment services?", "Yes. We support production deployment, server configuration, domain setup, SSL, database configuration and application maintenance."],
  ["Can you work with startups?", "Yes. We work with startups and businesses at different stages, from early product discovery and MVP development to established application expansion."],
  ["How can I start a project?", "Contact our team with your idea, requirements and expected timeline. We will review the project and discuss the appropriate next steps."],
] as const;
