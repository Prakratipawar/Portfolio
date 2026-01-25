import About from "./About";
import Experience from "./Experience";
import Projects from "./Projects";
import Education from "./Education"
import Skills from "./Skills";
import Footer from "./Footer";
import './MainContent.css';

const MainContent = () => {
  return (
    <main className="main-content">
      <div className="content-container">
        <About />
        <Experience />
        <Education/>
        <Projects />
        <Skills />
        <Footer/>
      </div>
    </main>
  );
};

export default MainContent;