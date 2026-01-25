import './Education.css';

const educations = [
  {
    period: "08/2022 – 06/2024",
    title: "Master of Computer Applications (MCA)",
    institution: "Ajeenkya DY Patil University",
    location: "Pune, Maharashtra"
  },
  {
    period: "08/2019 – 06/2022",
    title: "Bachelor of Science in Computer Science",
    institution: "Shri Arihant College of Professional Education",
    location: "Ratlam, Madhya Pradesh"
  }
];

export default function Education() {
  return (
    <section id="education">
      <div className="education-wrapper">
        <h2 className="section-heading">
          Education
        </h2>
        
        <div className="education-timeline">
          {educations.map((edu, index) => (
            <div key={index} className="education-item">
              <div className="education-header">
                <div className="education-period">{edu.period}</div>
                <h3 className="education-title">{edu.title}</h3>
                <div className="education-institution">{edu.institution}</div>
                <div className="education-location">{edu.location}</div>
              </div>
              {edu.description && (
                <p className="education-description">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}