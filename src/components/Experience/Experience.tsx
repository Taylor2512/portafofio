import './Experience.css';

interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  location: string;
  description: string[];
  technologies: string[];
}

const Experience = () => {
  const experiences: ExperienceItem[] = [
    {
      company: 'CENTRALFILE S.A.',
      position: 'Desarrollador de Aplicaciones Móviles',
      period: 'Dic 2024 – Actualidad',
      location: 'Guayaquil, Ecuador (Híbrido)',
      description: [
        'Desarrollo de la aplicación SISAD con Flutter y .NET',
        'Implementación de APIs REST seguras con .NET 6+, SQL Server',
        'Optimización de consultas y procedimientos SQL Server',
        'Creación de herramientas internas en WPF (.NET) para automatización de procesos'
      ],
      technologies: ['Flutter', 'WPF', '.NET Core', 'SQL Server', 'IIS', 'RabbitMQ', 'Vault']
    },
    {
      company: 'GLOBAL HITSS Ecuador',
      position: 'Full Stack Developer',
      period: 'Ago 2023 – Dic 2024',
      location: 'Guayaquil, Ecuador (Híbrido)',
      description: [
        'Cliente JBG: Desarrollo del sistema PREVIEX (servicios exequiales)',
        'Integración de Azure Functions, Service Bus y Key Vault',
        'Creación de end-points .NET y frontend Angular',
        'Cliente Torres & Torres: Desarrollo del módulo de importaciones aduaneras con Laravel y Angular'
      ],
      technologies: ['.NET 6+', 'Angular', 'Azure', 'Laravel', 'SQL Server', 'Docker', 'Microservicios', 'Git', 'Azure DevOps']
    },
    {
      company: 'FONDO DE CESANTÍA CTE',
      position: 'Desarrollador de Software',
      period: 'Oct 2022 – Ago 2023',
      location: 'Guayaquil, Ecuador',
      description: [
        'Implementación de un firmador electrónico automático (P12) con Azure Key Vault',
        'Creación de microservicios en .NET para arquitectura desacoplada',
        'Desarrollo de simuladores financieros y reportes con Crystal Reports y SSRS',
        'Mantenimiento de aplicaciones móviles en Flutter y .NET'
      ],
      technologies: ['.NET Core', 'Flutter', 'Crystal Reports', 'Azure', 'SQL Server', 'Microservicios', 'SSIS', 'SSRS']
    },
    {
      company: 'BINASYSTEM',
      position: 'Desarrollador Back-End',
      period: 'Dic 2022 – Jul 2023',
      location: 'Guayaquil, Ecuador',
      description: [
        'Diseño de arquitectura de microservicios para aplicación Futbol Cards',
        'Integración con API externa Wyscout y uso de modelos predictivos en R',
        'Configuración de Azure Key Vault y Service Bus'
      ],
      technologies: ['.NET', 'SQL Server', 'Azure', 'R', 'SSRS']
    },
    {
      company: 'PRESTTO',
      position: 'Back-End Developer',
      period: 'Ene 2022 – Oct 2022',
      location: 'Ecuador',
      description: [
        'Desarrollo de aplicaciones web con .NET Core 3.1 y MySQL',
        'Optimización de consultas y despliegue de aplicaciones en producción'
      ],
      technologies: ['.NET Core', 'MySQL', 'AngularJS', 'Entity Framework']
    },
    {
      company: 'FUNDACIÓN AMA',
      position: 'Desarrollador Full Stack (Prácticas)',
      period: 'Nov 2023 – Ene 2024',
      location: 'Remoto',
      description: [
        'Desarrollo de módulos internos en .NET y Angular para brigadas médicas',
        'Integración con MariaDB/MySQL y optimización de arquitectura'
      ],
      technologies: ['.NET Core', 'Angular', 'MariaDB', 'Docker']
    }
  ];

  return (
    <section id="experience" className="experience" data-reveal>
      <div className="experience__container">
        <div className="experience__header">
          <span className="experience__header-label">MI TRAYECTORIA</span>
          <h2 className="experience__header-title">Experiencia Profesional</h2>
          <p className="experience__header-description">
            Más de 3 años transformando ideas en soluciones tecnológicas escalables
          </p>
        </div>

        <div className="experience__timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience__item">
              <div className="experience__item-marker">
                <div className="experience__item-marker-dot"></div>
                <div className="experience__item-marker-line"></div>
              </div>

              <div className="experience__item-content">
                <div className="experience__item-header">
                  <div className="experience__item-header-main">
                    <h3 className="experience__item-company">{exp.company}</h3>
                    <p className="experience__item-position">{exp.position}</p>
                  </div>
                  <div className="experience__item-header-meta">
                    <span className="experience__item-period">{exp.period}</span>
                    <span className="experience__item-location">{exp.location}</span>
                  </div>
                </div>

                <ul className="experience__item-description">
                  {exp.description.map((desc, i) => (
                    <li key={i} className="experience__item-description-item">
                      {desc}
                    </li>
                  ))}
                </ul>

                <div className="experience__item-technologies">
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="experience__item-technology">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
