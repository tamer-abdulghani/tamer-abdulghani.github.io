export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  field?: string;
  institution: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer?: string;
  url?: string;
  vendor?: 'microsoft' | 'databricks' | 'cncf' | 'edx' | 'maven' | 'credly';
}

export interface Publication {
  title: string;
  url?: string;
  venue?: string;
}

export interface Award {
  title: string;
  detail?: string;
  date: string;
}

export const profile = {
  name: 'Tamer Abdulghani',
  title: 'Tech Lead & AI Domain Architect',
  location: 'Paris, France',
  github: 'https://github.com/tamer-abdulghani',
  linkedin: 'https://www.linkedin.com/in/tamer-abdulghani',
  credentials: ['MSc · Innovative Information Systems', 'Azure Solutions Architect Expert', 'CKAD'],
  bio: `+14 years of experience across software engineering and system architecture, specializing in enterprise AI and GenAI platforms in EU-regulated financial services.

Practical experience building agentic and multi-agent systems, RAG and MCP integrations, with AI security, governance and compliance built in. Strong background in cloud-native architecture, data engineering pipelines and DevSecOps on Azure, and in owning AI domain architecture.

MSc in Innovative Information Systems; Azure Solutions Architect Expert and CKAD certified.`,
};

export const skills: SkillGroup[] = [
  {
    category: 'Architecture & Governance',
    items: [
      'AI Domain Architecture',
      'Technology Roadmap',
      'Architecture Standards',
      'Design Authority',
      'Technology Assessments',
      'TOGAF',
      'AI Governance',
      'EU AI Act · DORA · GDPR',
      'Compliance by Design',
    ],
  },
  {
    category: 'Leadership & Delivery',
    items: [
      'Technical Leadership',
      'Stakeholder Management',
      'Vendor Management',
      'Communities of Practice',
      'Platform as Product',
      'Agile Delivery',
      'Innovation',
    ],
  },
  {
    category: 'AI & GenAI',
    items: [
      'RAG',
      'Agentic AI',
      'Multi-Agent Systems',
      'Agent Harness',
      'Agent Frameworks',
      'MCP',
      'A2A',
      'Agent Skills',
      'AI Control Plane',
      'Vector Databases & Indexes',
      'Ontology & Semantic Models',
      'AI Evaluation',
      'MLOps · MLflow',
    ],
  },
  {
    category: 'AI Security',
    items: [
      'AI Guardrails',
      'AI Threat Protection',
      'Agent Identity & Access',
      'Secure Agent Runtime',
      'AI Auditability',
    ],
  },
  {
    category: 'Cloud & Platform',
    items: ['Azure', 'Kubernetes', 'AKS', 'Databricks', 'Data Lake', 'Redis Cache', 'Azure Functions'],
  },
  {
    category: 'Engineering',
    items: ['C#', '.NET', 'Python', 'Java', 'TypeScript', 'React', 'ASP.NET MVC', 'Domain-Driven Design'],
  },
  {
    category: 'Data',
    items: [
      'Apache Spark',
      'Data Ingestion',
      'Transformation',
      'Data Quality',
      'Orchestration',
      'Storage & Serving',
    ],
  },
  {
    category: 'DevSecOps',
    items: [
      'GitHub Actions',
      'Azure DevOps',
      'Docker',
      'Terraform',
      'JFrog (Supply Chain)',
      'Datadog (Observability)',
    ],
  },
  {
    category: 'Languages',
    items: [
      'English (native or bilingual)',
      'French (professional working)',
      'Arabic (native)',
      'Turkish (limited working)',
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'VP · Tech Lead & AI Domain Architect',
    company: 'Allianz Global Investors',
    period: 'Feb 2025 - Present',
    location: 'Paris, France',
    highlights: [
      'Own the AllianzGI AI domain architecture end to end: target architecture, building blocks, standards, the change process, and the technical roadmap of the AI Platform and AI Hub.',
      'Set AI standards, component design and release priorities, decide which architecture gaps to close first, and set the engineering way of working.',
      'Chair the AI design authority, which reviews solution designs and decides on exceptions; maintain the reference architectures for RAG, agentic and multi-agent systems, and standards such as MCP.',
      'Lead internal, offshore and external engineers building the AI foundation; turn the roadmap into epics, review designs and code, remove blockers and own L3 escalations.',
      'Stay hands-on with the critical components (AI gateway, MCP, agents, orchestration and sandboxes), and build golden-path templates for RAG and agentic AI with governance and security scanning built in.',
      'Keep the domain secure and compliant by design: zero-trust principles, guardrails against prompt injection, data exfiltration and agent tool misuse, policy as code (OPA), DSPM / AI-SPM, and audit-ready evidence for the EU AI Act, DORA and GDPR.',
      'Work as technical counterpart to Allianz Group architecture, information security and risk, and steer vendors and consultants through requirements, reviews and build-vs-buy decisions; shape the delivery mix of internal skills, partners and cross-team synergies.',
      'Grow AI adoption through communities of practice and forums, mentor AI teams, offshore developers and interns, and turn emerging trends (agentic frameworks, coding agents, DevOps agents) into standards.',
    ],
  },
  {
    role: 'AVP · Cloud Solution Architect',
    company: 'Allianz Global Investors',
    period: 'Jun 2022 - Feb 2025',
    location: 'Paris, France',
    highlights: [
      'Delivered GenAI use cases on Azure OpenAI, AI Search, Functions and Cosmos DB, including production Semantic Kernel apps.',
      "Helped define the company's GenAI strategy and target operating model.",
      'Designed the MLOps reference framework on Databricks, Data Lake, MLflow and GitHub Enterprise, used company-wide.',
      'Built a central data-delivery service for Azure data solutions and contributed to shared xOps workflows.',
      'Defined enterprise-wide SDLC standards for collaboration workflow, release and test management.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Capgemini · Clients: Allianz Global Investors, Airbus',
    period: 'Oct 2019 - Jun 2022',
    location: 'Toulouse, France',
    highlights: [
      'Built the Cloud Center of Excellence MLOps platform with Azure Databricks, MLflow and Azure DevOps.',
      'Delivered data release pipelines with Azure Data Factory and Databricks, and microservices on Kubernetes.',
      'Connected on-premises systems through Azure DevOps and GitHub Enterprise self-hosted runners, and onboarded Windows and Linux containers to AKS.',
      'For Airbus, built .NET platforms: PCs XCheck, File Transfer Service (FTS+), Workstation Monitoring (AWM) and Tools Compliance.',
    ],
  },
  {
    role: 'Big Data Engineer',
    company: 'Gisaïa',
    period: 'May 2018 - Sep 2019',
    location: 'Toulouse, France',
    highlights: [
      'Designed pipelines to ingest, enrich and store geospatial big data with Spark, Java/Scala, Cassandra, Dataproc and Docker.',
      'Wrote Bash and Python CLIs to automate GCP deployments (Dataproc, Elasticsearch, ScyllaDB).',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Tursys Travel Technologies',
    period: 'Dec 2014 - Aug 2017',
    location: 'Istanbul, Turkey',
    highlights: [
      'Built B2C airline solutions and B2B / B2S platforms for tour operators with ASP.NET MVC, Web API, SQL Server and Redis.',
      'Built template-based ticket generation on MongoDB, real-time chat and notifications with SignalR, and a localization platform.',
    ],
  },
  {
    role: 'Value Added Services Engineer',
    company: 'MTN Syria',
    period: 'Jun 2014 - Nov 2014',
    location: 'Damascus, Syria',
    highlights: [
      'Administered telecom platforms (SMSC, MMSC, CBS, voice mail, voice SMS, anti-spam and ADD) and automated archiving, backups and reporting with Bash.',
      'Maintained Oracle, SQL Server and MySQL databases.',
    ],
  },
  {
    role: 'Teaching Assistant',
    company: 'Vocational High School',
    period: 'Oct 2012 - Dec 2013',
    location: 'Damascus, Syria',
    highlights: [
      'Taught algorithms and programming (C#, VB.NET, Pascal, Delphi) and ran the computer lab.',
      'Contributed to a collaborative grading system in C# and SQL Server.',
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Master 2IS',
    field: 'Innovative Information Systems',
    institution: 'Université Toulouse 1 Capitole',
    period: '2017 - 2019',
  },
  {
    degree: 'Diploma',
    field: 'Management, Department of Training Management',
    institution: 'Damascus University',
    period: '2013 - 2014',
  },
  {
    degree: 'Bachelor of Information Technology Engineering',
    field: 'Software Engineering and Information Systems',
    institution: 'Damascus University',
    period: '2007 - 2013',
  },
];

export const certifications: Certification[] = [
  {
    name: 'Azure Solutions Architect Expert',
    issuer: 'Microsoft',
    vendor: 'microsoft',
    url: 'https://learn.microsoft.com/en-us/users/tamer-abdulghani/credentials/606295308acfb318',
  },
  {
    name: 'Certified Kubernetes Application Developer (CKAD)',
    issuer: 'CNCF · Linux Foundation',
    vendor: 'cncf',
    url: 'https://www.credly.com/badges/4a832812-18ee-4019-b2dc-500f31f9e2b7',
  },
  {
    name: 'Azure Administrator Associate',
    issuer: 'Microsoft',
    vendor: 'microsoft',
    url: 'https://learn.microsoft.com/api/credentials/share/en-us/tamer-abdulghani/A678B06114FD2CC5?sharingId',
  },
  {
    name: 'Generative AI Fundamentals',
    issuer: 'Databricks Academy',
    vendor: 'databricks',
    url: 'https://credentials.databricks.com/43a397ef-735a-4346-a093-7c4ace9eab09',
  },
  {
    name: 'LLM102x · Large Language Models: Foundation Models from the Ground Up',
    issuer: 'edX',
    vendor: 'edx',
    url: 'https://courses.edx.org/certificates/38bb07a44eda4461bcd0d7726641f400',
  },
  {
    name: 'LLM101x · Large Language Models: Application through Production',
    issuer: 'edX',
    vendor: 'edx',
    url: 'https://courses.edx.org/certificates/7865104049194d4793a9d3f877b6d21f',
  },
  {
    name: 'AI Software Development: From First Prompt to Production Code',
    issuer: 'Maven',
    vendor: 'maven',
    url: 'https://maven.com/wrap-up/b26bdae8',
  },
  {
    name: 'Microsoft Certified Solutions Developer (MCSD): App Builder',
    issuer: 'Microsoft',
    vendor: 'microsoft',
  },
  {
    name: 'MCSA: Web Applications',
    issuer: 'Microsoft',
    vendor: 'microsoft',
  },
  {
    name: 'Microsoft Certified Professional (MCPS)',
    issuer: 'Microsoft',
    vendor: 'microsoft',
  },
  {
    name: 'Programming in HTML5 with JavaScript and CSS3',
    issuer: 'Microsoft',
    vendor: 'microsoft',
  },
];

export const awards: Award[] = [
  {
    title: 'Allianz GenAI Hackathon Winner',
    detail: 'Most Creative and Innovative Solution',
    date: 'Nov 2023',
  },
];

export const publications: Publication[] = [
  {
    title: 'Browsing Information Retrieval System Results',
    url: 'https://hal.science/hal-02319694v1',
    venue: 'HAL · Open Archive',
  },
];
