import './About.css';

const About = () => {
  return (
   <section id="about">
  <div className="section-wrapper">
    <h2 className="section-heading">About</h2>
    <div className="about-content">
        <p>
          I'm a <span className="highlight">Software Development Engineer</span>{" "} focused on building scalable, production-ready applications across backend, frontend, and AI-powered systems. I enjoy working at the intersection of solid engineering and intelligent solutions, where clean architecture meets real-world usability.</p>
        <p>
          My experience includes developing robust backend services, responsive frontend interfaces, and AI-integrated features with an emphasis on performance, scalability, and maintainability. I enjoy taking ownership of features end-to-end from system design and APIs to user facing experiences.
        </p>
        
        <p>
          I’ve worked on projects ranging from resume analyzers and campus recruitment platforms to conversational AI and smart automation systems. These experiences have shaped my approach to building thoughtful, user-centric products with clean, reliable code. I’m driven by continuous learning and enjoy contributing to teams that build impactful, well-engineered software.
        </p>
      </div>
     </div>
    </section>
  );
};

export default About;