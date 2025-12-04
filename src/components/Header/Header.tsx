import { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (isMobileMenuOpen) document.body.classList.add('no-scroll');
    else document.body.classList.remove('no-scroll');
  }, [isMobileMenuOpen]);

  // Scrollspy: observe sections and set active link
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const sections = Array.from(document.querySelectorAll('section[id]')) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('id');
          const link = document.querySelector(`.header__nav-link[data-target="${id}"]`) as HTMLElement | null;
          if (link) {
            if (entry.isIntersecting) link.classList.add('header__nav-link--active');
            else link.classList.remove('header__nav-link--active');
          }
        });
      },
      { threshold: 0.55 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="header__container">
        <div className="header__logo">
          <a href="#hero" className="header__logo-link" aria-label="Ir al inicio">
            <span className="header__logo-text">JM</span>
          </a>
        </div>

        <button 
          className={`header__menu-toggle ${isMobileMenuOpen ? 'header__menu-toggle--active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`header__nav ${isMobileMenuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__nav-list">
            <li className="header__nav-item">
              <button data-target="hero" onClick={() => scrollToSection('hero')} className="header__nav-link">
                Inicio
              </button>
            </li>
            <li className="header__nav-item">
              <button data-target="about" onClick={() => scrollToSection('about')} className="header__nav-link">
                Sobre Mí
              </button>
            </li>
            <li className="header__nav-item">
              <button data-target="experience" onClick={() => scrollToSection('experience')} className="header__nav-link">
                Experiencia
              </button>
            </li>
            <li className="header__nav-item">
              <button data-target="projects" onClick={() => scrollToSection('projects')} className="header__nav-link">
                Proyectos
              </button>
            </li>
            <li className="header__nav-item">
              <button data-target="skills" onClick={() => scrollToSection('skills')} className="header__nav-link">
                Habilidades
              </button>
            </li>
            <li className="header__nav-item">
              <a href="/resume.html" target="_blank" rel="noopener noreferrer" className="header__nav-link">
                Descargar CV
              </a>
            </li>
            <li className="header__nav-item">
              <button onClick={() => scrollToSection('contact')} className="header__nav-link header__nav-link--cta">
                Contacto
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
