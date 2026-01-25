import './Experience.css';

const experiences = [
  {
    period: "09/2024 – 12/2025",
    title: "Software Development Engineer",
    company: "Jio Platforms Limited",
    location: "Mumbai",
    description: "Building production-grade conversational AI systems and scalable backend services for AI-powered applications.",
    achievements: [
      "Built and maintained scalable Python backend services for AI-powered conversational and voice-based applications used across smart devices.",
      "Designed and integrated real-time Speech-to-Text (STT) and Text-to-Speech (TTS) pipelines enabling natural voice interactions with LLM-based systems.",
      "Developed a ChatGPT-like conversational web interface using React.js for AI testing and experimentation.",
      "Implemented AI-driven home automation solutions integrating LLMs, IoT devices, and voice assistants.",
      "Designed observability dashboards using SigNoz and SQL to monitor logs, latency, system health, and error rates.",
      "Optimized backend performance and API response times for real-time conversational workloads."
    ],
    tech: ["Python", "FastAPI", "LLMs", "STT/TTS", "React", "Docker", "SigNoz", "PostgreSQL"]
  },
  {
    period: "09/2023 – 10/2023",
    title: "Java Developer Intern",
    company: "Internpe",
    location: "Remote",
    description: "Built Java-based applications while learning object-oriented programming and backend fundamentals.",
    achievements: [
      "Built Java-based applications while learning object-oriented programming, data structures, and backend fundamentals.",
      "Implemented real-world programming assignments and mini-projects."
    ],
    tech: ["Java", "OOP", "Data Structures"]
  }
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="experience-wrapper">
      <h2 className="section-heading">
        Experience
      </h2>
      
      <div className="experience-timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-item">
            <div className="experience-header">
              <div className="experience-period">{exp.period}</div>
              <h3 className="experience-title">
                {exp.title} <span className="experience-company">@ {exp.company}</span>
              </h3>
              <div className="experience-location">{exp.location}</div>
            </div>
            
            <div className="experience-content">
              <p className="experience-description">{exp.description}</p>
              
              <div className="experience-achievements">
                <ul>
                  {exp.achievements.map((achievement, i) => (
                    <li key={i}>
                      <span className="achievement-bullet">▹</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="experience-tech">
                {exp.tech.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}