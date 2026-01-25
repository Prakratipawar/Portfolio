import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Work', href: '#projects' },
    {name: 'Education', href: '#education'},
    { name: 'Skills', href: '#skills' },
    { name: 'Footer', href: '#footer' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/" aria-label="home">
            <div className="logo-symbol">P</div>
          </a>
        </div>
        
        <div className="navbar-content">
          <ol className="navbar-links">
            {navLinks.map((link, i) => (
              <li key={link.name} className="navbar-link-item">
                <a href={link.href} className="navbar-link">
                  <span className="link-number">0{i + 1}.</span> {link.name}
                </a>
              </li>
            ))}
          </ol>
          
          <div className="navbar-resume">
            <a 
              href="/resume.pdf" 
              className="resume-button"
              target="_blank" 
              rel="noreferrer"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;