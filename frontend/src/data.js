import c1Img from "./images/C1.png";
import c2Img from "./images/C2.png";

export const profile = {
  name: "Ankana Chowdhury",
  role: "·AI Engineer · Data Engineer ·Software Engineer",
  location: "India",
  email: "choudharyankana@gmail.com", // Replace with your preferred public contact email.
  linkedin: "https://www.linkedin.com/in/ankana-chowdhury-b39537246/",
  github: "https://github.com/ankana26", // Replace with your GitHub profile.
  intro: "I build practical AI experiences and data solutions that turn complex problems into useful outcomes.",
  about: [
    "I have done my BTech. in Computer Science and Engineering from IIT Jodhpur with experience across AI application development and data engineering.",
    "My work experience consists of building retrieval-augmented generation and agentic AI experiences, evaluating AI agents, and developing data workflows with Microsoft Copilot Studio, Azure, Power Automate, Microsoft Fabric, PySpark and SQL.",
    "I'm interested in thoughtful engineering: understanding the problem, choosing the right tools, and building solutions that are reliable and useful."
  ]
};

export const skills = [
  { title: "AI & intelligent applications", items: ["LLMs", "Retrieval-Augmented Generation (RAG)", "Agentic AI", "Prompt Engineering", "Microsoft Copilot Studio", "Azure AI Foundry", "Power Automate"] },
  { title: "Data engineering", items: ["Python", "PySpark", "SQL", "Microsoft Fabric", "Lakehouse & Data Warehouse", "Snowflake", "ETL pipelines"] },
  { title: "Development & tools", items: ["JavaScript", "React", "Flask", "REST APIs", "Git", "Power BI", "Azure"] }
];

export const experience = [
  {
    company: "MAQ Software",
    role: "Software Engineer 1",
    period: "August 2025 – October 2026",
    location: "Noida, India",
    points: [
      "Built and deployed AI/ML solutions with hands-on experience in machine learning algorithms, Large Language Models (LLMs), prompt engineering, and Retrieval-Augmented Generation (RAG)-based chatbot systems.",
      "Designed and implemented RAG and Agentic AI systems using Copilot Studio to build context-aware intelligent applications.",
      "Developed and integrated a chatbot using GitHub Copilot SDK with Microsoft Teams.",
      "Evaluated and optimised AI agents  using the Copilot Studio evaluation framework and Azure AI Foundry SDK, improving response accuracy while supporting experimentation, validation, and deployment readiness.",
      "Engineered scalable ETL pipelines using PySpark to ingest, transform, and load 100K+ records into Microsoft Fabric Lakehouse and Data Warehouse architectures, improving analytics and reporting efficiency."
    ]
  }
];

export const projects = [
  {
    number: "01",
    type: "GENERATIVE AI",
    title: "Agentic RAG experiences",
    description: "Explored retrieval-augmented and agentic workflows to connect language models with relevant enterprise knowledge and task-oriented experiences.",
    stack: ["RAG", "LLMs", "Copilot Studio", "Azure AI"],
    //detail: "Add a public demo, architecture diagram or GitHub repository if you are able to share one."
  },
  {
    number: "02",
    type: "AI EVALUATION",
    title: "AI agent evaluation & optimisation",
    description: "Worked on evaluating AI agents and improving their responses using structured evaluation workflows and Azure AI Foundry SDK.",
    stack: ["Azure AI Foundry SDK", "Python", "Evaluation"],
  //detail: "Add evaluation dimensions, your exact contribution and measurable outcomes where disclosure is permitted."
  },
  {
    number: "03",
    type: "DATA ENGINEERING",
    title: "Fabric data processing workflows",
    description: "Built PySpark workflows to process 100K+ records and work with Microsoft Fabric Lakehouse and Data Warehouse components.",
    stack: ["PySpark", "Microsoft Fabric", "SQL"],
    //detail: "Add a simplified data-flow diagram and a sample dataset if you can share a non-confidential version."
  },
  {
    number: "04",
    type: "DATA PLATFORM",
    title: "Snowflake data workflows",
    description: "Hands-on exposure to Snowflake concepts and workflows involving S3, Snowpipe, streams, tasks, Streamlit, RBAC and masking.",
    stack: ["Snowflake", "S3", "Snowpipe", "SQL"],
    //detail: "Clarify which parts were hands-on project work versus training before publishing."
  }
];

export const certifications = [
  {
    name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    issuer: "Microsoft",
    year: "2026",
    image: c1Img
  },
  {
    name: "Microsoft Certified: AI Agent Builder Associate",
    issuer: "Microsoft",
    year: "2026",
    image: c2Img
  }
];
