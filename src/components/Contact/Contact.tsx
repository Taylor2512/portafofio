import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envío del formulario
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'jhonmontenegro2512@gmail.com',
      link: 'mailto:jhonmontenegro2512@gmail.com'
    },
    {
      icon: '📱',
      label: 'Teléfono',
      value: '+593 979874675',
      link: 'tel:+593979874675'
    },
    {
      icon: '📱',
      label: 'Teléfono 2',
      value: '+593 996757178',
      link: 'tel:+593996757178'
    },
    {
      icon: '📍',
      label: 'Ubicación',
      value: 'Guayaquil, Ecuador',
      link: null
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'jhonn-taylor-montenegro-arellano',
      link: 'https://www.linkedin.com/in/jhonn-taylor-montenegro-arellano-28621a1bb/'
    },
    {
      icon: '🐱',
      label: 'GitHub',
      value: 'Taylor2512',
      link: 'https://github.com/Taylor2512'
    }
  ];

  return (
    <section id="contact" className="contact" data-reveal>
      <div className="contact__container">
        <div className="contact__header">
          <span className="contact__header-label">CONVERSEMOS</span>
          <h2 className="contact__header-title">Trabajemos Juntos</h2>
          <p className="contact__header-description">
            ¿Tienes un proyecto en mente? Me encantaría escuchar tus ideas y ayudarte a hacerlas realidad
          </p>
        </div>

        <div className="contact__content">
          <div className="contact__info">
            <div className="contact__info-card">
              <h3 className="contact__info-title">Información de Contacto</h3>
              <p className="contact__info-description">
                Estoy disponible para proyectos freelance, oportunidades laborales o simplemente para conversar sobre tecnología.
              </p>

              <div className="contact__info-list">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact__info-item">
                    <span className="contact__info-icon">{info.icon}</span>
                    <div className="contact__info-content">
                      <span className="contact__info-label">{info.label}</span>
                      {info.link ? (
                        <a 
                          href={info.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="contact__info-value contact__info-value--link"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <span className="contact__info-value">{info.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact__social">
                <h4 className="contact__social-title">Sígueme en:</h4>
                <div className="contact__social-links">
                  <a 
                    href="https://github.com/jhonmontenegro" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="contact__social-link"
                    aria-label="GitHub"
                  >
                    <svg className="contact__social-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://linkedin.com/in/jhonmontenegro" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="contact__social-link"
                    aria-label="LinkedIn"
                  >
                    <svg className="contact__social-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                  <a 
                    href="mailto:jhonmontenegro2512@gmail.com" 
                    className="contact__social-link"
                    aria-label="Email"
                  >
                    <svg className="contact__social-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact__form-wrapper">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-group">
                <label htmlFor="name" className="contact__form-label">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="contact__form-input"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="email" className="contact__form-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact__form-input"
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="subject" className="contact__form-label">
                  Asunto
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="contact__form-input"
                  placeholder="¿En qué puedo ayudarte?"
                  required
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="message" className="contact__form-label">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="contact__form-textarea"
                  placeholder="Cuéntame sobre tu proyecto..."
                  rows={6}
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="contact__form-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
              </button>

              {submitStatus === 'success' && (
                <div className="contact__form-message contact__form-message--success">
                  ¡Mensaje enviado con éxito! Te responderé pronto.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="contact__form-message contact__form-message--error">
                  Hubo un error. Por favor, intenta nuevamente.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <footer className="contact__footer">
        <div className="contact__footer-content">
          <p className="contact__footer-text">
            © 2025 Jhonn Taylor Montenegro Arellnao. Desarrollado con React + TypeScript
          </p>
          <p className="contact__footer-slogan">
            Transformando ideas en código de alto impacto
          </p>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
