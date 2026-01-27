import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    document.body.style.overflow = !menuOpen ? 'hidden' : 'unset';
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Work', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Footer', href: '#footer' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-logo">
            <a href="/" aria-label="home" onClick={closeMenu}>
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

          <button 
            className={`hamburger-menu ${menuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu-overlay ${menuOpen ? 'active' : ''}`}>
        <div className="mobile-menu">
          <ol className="mobile-nav-links">
            {navLinks.map((link, i) => (
              <li key={link.name} className="mobile-nav-item">
                <a 
                  href={link.href} 
                  className="mobile-nav-link"
                  onClick={closeMenu}
                >
                  <span className="link-number">0{i + 1}.</span> {link.name}
                </a>
              </li>
            ))}
          </ol>
          
          <a 
            href="/resume.pdf" 
            className="mobile-resume-button"
            target="_blank" 
            rel="noreferrer"
            onClick={closeMenu}
          >
            Resume
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;