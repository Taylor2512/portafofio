import { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const titles = [
    'Desarrollador Full Stack',
    'Especialista en .NET',
    'Experto en Azure',
    'Arquitecto de Software'
  ];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    let currentIndex = 0;
    const currentTitle = titles[currentTitleIndex];
    
    const typingInterval = setInterval(() => {
      if (currentIndex <= currentTitle.length) {
        setDisplayText(currentTitle.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [currentTitleIndex]);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero" data-reveal>
      <div className="hero__background">
        <div className="hero__background-gradient"></div>
        <div className="hero__particles" aria-hidden="true">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="hero__particle"></div>
          ))}
        </div>
      </div>

      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__greeting">
            <span className="hero__greeting-icon">👋</span>
            <span className="hero__greeting-text">Hola, soy</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__title-name">Jhonn Taylor</span>
            <span className="hero__title-last">Montenegro Arellano</span>
          </h1>

          <div className="hero__subtitle">
            <span className="hero__subtitle-text">{displayText}</span>
            <span className="hero__subtitle-cursor">|</span>
          </div>

          <p className="hero__description">
            Transformando ideas en soluciones tecnológicas escalables. 
            Especializado en crear software de alto impacto que optimiza 
            procesos empresariales y genera valor en cada línea de código.
          </p>

          <div className="hero__cta">
            <button onClick={scrollToContact} className="hero__cta-button hero__cta-button--primary">
              Contáctame
            </button>
            <a 
              href="https://github.com/jhonmontenegro" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hero__cta-button hero__cta-button--secondary"
            >
              Ver GitHub
            </a>
          </div>

          <div className="hero__social">
            <a 
              href="https://www.linkedin.com/in/jhonn-taylor-montenegro-arellano-28621a1bb/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn"
            >
              <svg className="hero__social-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a 
              href="https://github.com/Taylor2512" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="GitHub"
            >
              <svg className="hero__social-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a 
              href="mailto:jhonmontenegro2512@gmail.com" 
              className="hero__social-link"
              aria-label="Email"
            >
              <svg className="hero__social-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__avatar">
            <div className="hero__avatar-circle"></div>
            <div className="hero__avatar-content">
              <span className="hero__avatar-text">JM</span>
            </div>
          </div>
          <div className="hero__tech-orbit">
            <div className="hero__tech-item hero__tech-item--1">.NET</div>
            <div className="hero__tech-item hero__tech-item--2">Azure</div>
            <div className="hero__tech-item hero__tech-item--3">React</div>
            <div className="hero__tech-item hero__tech-item--4">SQL</div>
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <span className="hero__scroll-text">Scroll</span>
        <div className="hero__scroll-indicator"></div>
      </div>
    </section>
  );
};

export default Hero;
