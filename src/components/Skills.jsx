import './Skills.css';

export default function Skills() {
  // Update the skills object in Skills.jsx:
  const skills = {
  "Languages & Frameworks": ["Python", "JavaScript", "TypeScript", "Java", "FastAPI", "React", "Node.js"],
  "AI & Conversational Systems": ["LLMs", "Conversational AI", "Speech-to-Text", "Text-to-Speech", "Prompt Engineering", "NLP"],
  "Backend & Databases": ["PostgreSQL", "MySQL", "REST APIs", "Microservices", "SQLAlchemy"],
  "Cloud & DevOps": ["Docker", "CI/CD", "Git & GitHub", "Linux", "System Monitoring"],
  "Frontend": ["React.js", "Next.js", "HTML5", "CSS3", "Responsive Design", "Web Accessibility"],
  "Core Concepts": ["Data Structures", "Algorithms", "System Design", "API Design", "OOP", "Software Architecture"]
   };

  return (
    <section id="skills">
    <div className="projects-wrapper">
      <h2 className="section-heading">  {/* ← Changed to h2 */}
      Skills
      </h2>
      
      <div className="skills-container">
        <div className="skills-description">
          <p>
            Here are some of the technologies and tools I've been working with recently. 
            I'm always eager to learn new technologies and stay up-to-date with the latest 
            developments in the AI and web development space.
          </p>
        </div>
        
        <div className="skills-grid">
          {Object.entries(skills).map(([category, items], index) => (
            <div key={category} className="skill-category">
              <h3 className="skill-category-title">
              {category}
              </h3>
              
              <div className="skill-items">
                {items.map((skill) => (
                  <div key={skill} className="skill-item">
                    <span className="skill-bullet">▹</span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}