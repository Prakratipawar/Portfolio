import { motion } from "framer-motion";
import './Projects.css';

const projects = [
  {
    title: "AI Resume Analyzer",
    description: "AI-powered web application that analyzes resumes and matches them with job descriptions using NLP and LLMs.",
    highlights: [
      "Resume upload support (PDF / DOCX)",
      "Skill extraction using NLP pipelines",
      "JD-to-resume similarity scoring",
      "FastAPI backend with PostgreSQL"
    ],
    tech: ["React", "FastAPI", "PostgreSQL", "LLMs"],
    github: "https://github.com/Prakratipawar/resume-analyzer",
    demo: "#"
  },
  {
    title: "Jio AI Real-Time Conversational Assistant",
    description: "Backend services for real-time conversational AI assistant supporting voice-to-voice and text-to-text interactions across smart devices.",
    highlights: [
      "Integrated STT, TTS, and LLM pipelines for natural conversations",
      "Enabled AI interactions across headphones, speakers, and smart glasses",
      "Built session management and conversation orchestration services",
      "Optimized for real-time performance and low-latency responses"
    ],
    tech: ["Python", "FastAPI", "LLMs", "STT/TTS", "Docker"],
    demo: "#"
  },
  {
    title: "AI-Based Home Automation System",
    description: "Voice-controlled home automation system powered by LLMs for real-time device interaction.",
    highlights: [
      "Voice-driven control using STT/TTS",
      "LLM-based intent understanding",
      "Real-time communication with IoT devices",
      "Scalable backend APIs"
    ],
    tech: ["Python", "FastAPI", "LLMs", "IoT"],
  }
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="projects-wrapper">
      <h2 className="section-heading">
        Projects
      </h2>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="project-card"
          >
            <div className="project-header">
              <div className="project-title-wrapper">
                <h3 className="project-title">{project.title}</h3>
              </div>
            </div>
            
            <div className="project-content">
              <p className="project-description">{project.description}</p>
              
              <div className="project-highlights">
                <ul>
                  {project.highlights.map((item, i) => (
                    <li key={i}>
                      <span className="highlight-bullet"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
              
              {(project.github || project.demo) && (
  <div className="project-links">
    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="project-link"
        aria-label="GitHub"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
        </svg>
      </a>
    )}

    {/* {project.demo && (
      <a
        href={project.demo}
        target="_blank"
        rel="noreferrer"
        className="project-link"
        aria-label="Live Demo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
          <polyline points="15 3 21 3 21 9"></polyline>
          <line x1="10" y1="14" x2="21" y2="3"></line>
        </svg>
      </a>
    )} */}
  </div>
)}

            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
}