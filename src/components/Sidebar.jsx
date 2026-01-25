import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-container">
        <div className="sidebar-profile">
          <h1 className="profile-name">Prakrati Pawar</h1>
          <h2 className="profile-title">AI Engineer & Full-Stack Developer</h2>
          <p className="profile-tagline">
            Building AI-powered backend systems and clean, user-focused web applications
          </p>
        </div>
        <nav className="sidebar-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name} className="nav-item">
                <a href={link.href} className="nav-link">
                  <span className="nav-text">{link.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      
        <div className="social-links">
          <a 
            href="https://github.com/Prakratipawar" 
            target="_blank" 
            rel="noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </a>
          
          <a 
            href="https://www.linkedin.com/in/prakrati-pawar-9b653a259" 
            target="_blank" 
            rel="noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          
          <a 
            href="mailto:pawarprakrati@gmail.com" 
            className="social-link"
            aria-label="Email"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </a>
          
          <a 
            href="tel:+918305519686" 
            className="social-link"
            aria-label="Call"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 
                19.79 19.79 0 0 1-8.63-3.07 
                19.5 19.5 0 0 1-6-6 
                19.79 19.79 0 0 1-3.07-8.67 
                A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 
                12.84 12.84 0 0 0 .7 2.81 
                2 2 0 0 1-.45 2.11L8.09 9.91 
                a16 16 0 0 0 6 6l1.27-1.27 
                a2 2 0 0 1 2.11-.45 
                12.84 12.84 0 0 0 2.81.7 
                A2 2 0 0 1 22 16.92z">
              </path>
            </svg>
          </a>
        </div>
        
        <div className="sidebar-resume">
          <a 
            href="/Prakrati_Pawar_CV.pdf" 
            className="resume-button"
            download
          >
            View Resume
          </a>
        </div> 
      </div>
    </aside>
  );
};

export default Sidebar;