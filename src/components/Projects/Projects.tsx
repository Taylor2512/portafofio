import './Projects.css';

interface Project {
  title: string;
  company: string;
  description: string;
  achievements: string[];
  technologies: string[];
  icon: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: 'SISAD - Sistema de Gestión Documental',
      company: 'CentralFile S.A.',
      description: 'Sistema móvil empresarial de gestión documental con arquitectura escalable y segura.',
      achievements: [
        'Aplicación móvil desarrollada en Flutter con arquitectura limpia',
        'APIs REST seguras con autenticación y autorización robusta',
        'Optimización de consultas SQL Server para alto rendimiento',
        'Herramientas WPF para automatización de procesos internos'
      ],
      technologies: ['Flutter', 'WPF', '.NET Core', 'SQL Server', 'RabbitMQ', 'Vault'],
      icon: '📱'
    },
    {
      title: 'Firmador Electrónico Automático',
      company: 'Fondo de Cesantía CTE',
      description: 'Solución automatizada de firma digital P12 integrada con Azure Key Vault para máxima seguridad.',
      achievements: [
        'Implementación de firmado automático de documentos con certificados P12',
        'Integración segura con Azure Key Vault para gestión de certificados',
        'Arquitectura de microservicios desacoplada y escalable',
        'Reducción del 90% en tiempo de procesamiento de documentos'
      ],
      technologies: ['.NET Core', 'Azure Key Vault', 'Microservicios', 'SQL Server'],
      icon: '🔐'
    },
    {
      title: 'PREVIEX - Sistema de Servicios Exequiales',
      company: 'Global HITSS - Cliente JBG',
      description: 'Plataforma completa de gestión de servicios exequiales con integración en la nube.',
      achievements: [
        'Desarrollo de APIs REST con .NET 6+ y frontend Angular moderno',
        'Integración de Azure Functions para procesamiento asíncrono',
        'Implementación de Azure Service Bus para comunicación entre servicios',
        'Gestión segura de secretos con Azure Key Vault'
      ],
      technologies: ['.NET 6+', 'Angular', 'Azure Functions', 'Service Bus', 'Key Vault', 'SQL Server'],
      icon: '🏢'
    },
    {
      title: 'Módulo de Importaciones Aduaneras',
      company: 'Global HITSS - Cliente Torres & Torres',
      description: 'Sistema especializado para gestión de importaciones y trámites aduaneros.',
      achievements: [
        'Backend desarrollado en Laravel con arquitectura MVC',
        'Frontend dinámico en Angular con diseño responsivo',
        'Aplicación de metodologías ágiles (Scrum)',
        'Integración con sistemas legacy y APIs externas'
      ],
      technologies: ['Laravel', 'Angular', 'SQL Server', 'Azure DevOps', 'Git'],
      icon: '🚢'
    },
    {
      title: 'Futbol Cards - Plataforma Predictiva',
      company: 'BinaSystems',
      description: 'Aplicación de análisis deportivo con modelos predictivos e integración de datos en tiempo real.',
      achievements: [
        'Arquitectura de microservicios escalable con .NET',
        'Integración con API externa Wyscout para datos deportivos',
        'Modelos predictivos implementados en R para análisis estadístico',
        'Infraestructura cloud con Azure (Key Vault, Service Bus)'
      ],
      technologies: ['.NET', 'SQL Server', 'Azure', 'R', 'SSRS', 'Microservicios'],
      icon: '⚽'
    },
    {
      title: 'Sistema de Brigadas Médicas',
      company: 'Fundación AMA',
      description: 'Plataforma web para gestión integral de brigadas médicas y atención comunitaria.',
      achievements: [
        'Desarrollo de módulos internos con .NET y Angular',
        'Base de datos optimizada en MariaDB/MySQL',
        'Arquitectura containerizada con Docker',
        'Sistema de reportes y seguimiento de pacientes'
      ],
      technologies: ['.NET Core', 'Angular', 'MariaDB', 'Docker'],
      icon: '🏥'
    }
  ];

  return (
    <section id="projects" className="projects" data-reveal>
      <div className="projects__container">
        <div className="projects__header">
          <span className="projects__header-label">PORTAFOLIO</span>
          <h2 className="projects__header-title">Proyectos Destacados</h2>
          <p className="projects__header-description">
            Soluciones tecnológicas que han generado impacto real en organizaciones
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <div key={index} className="projects__card">
              <div className="projects__card-icon">{project.icon}</div>
              
              <div className="projects__card-header">
                <h3 className="projects__card-title">{project.title}</h3>
                <span className="projects__card-company">{project.company}</span>
              </div>

              <p className="projects__card-description">{project.description}</p>

              <ul className="projects__card-achievements">
                {project.achievements.map((achievement, i) => (
                  <li key={i} className="projects__card-achievement">
                    {achievement}
                  </li>
                ))}
              </ul>

              <div className="projects__card-technologies">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="projects__card-technology">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="projects__card-overlay">
                <div className="projects__card-overlay-content">
                  <span className="projects__card-overlay-text">Ver detalles</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
