import './Skills.css';

interface SkillCategory {
  title: string;
  icon: string;
  skills: Array<{
    name: string;
    level: number;
    icon?: string;
  }>;
}

const Skills = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Backend',
      icon: '⚙️',
      skills: [
        { name: '.NET Core / C#', level: 95 },
        { name: 'WPF', level: 85 },
        { name: 'Laravel / PHP', level: 80 },
        { name: 'Node.js', level: 75 },
        { name: 'Microservicios', level: 90 },
        { name: 'REST API', level: 95 }
      ]
    },
    {
      title: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'Angular', level: 90 },
        { name: 'Vue.js', level: 80 },
        { name: 'Flutter', level: 85 },
        { name: 'TypeScript', level: 90 },
        { name: 'HTML / SCSS', level: 95 },
        { name: 'React', level: 80 }
      ]
    },
    {
      title: 'Bases de Datos',
      icon: '🗄️',
      skills: [
        { name: 'SQL Server', level: 95 },
        { name: 'MySQL', level: 90 },
        { name: 'SAP HANA', level: 75 },
        { name: 'MariaDB', level: 85 },
        { name: 'Oracle', level: 70 },
        { name: 'Entity Framework', level: 90 }
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: '☁️',
      skills: [
        { name: 'Azure Functions', level: 90 },
        { name: 'Azure Service Bus', level: 85 },
        { name: 'Azure Key Vault', level: 90 },
        { name: 'Docker', level: 85 },
        { name: 'IIS', level: 80 },
        { name: 'Azure Logic Apps', level: 80 }
      ]
    },
    {
      title: 'Data & AI',
      icon: '🤖',
      skills: [
        { name: 'Python', level: 80 },
        { name: 'Análisis de Datos', level: 75 },
        { name: 'BERT', level: 70 },
        { name: 'R (Predicción)', level: 75 },
        { name: 'SSIS / SSRS', level: 85 },
        { name: 'Crystal Reports', level: 80 }
      ]
    },
    {
      title: 'Herramientas',
      icon: '🛠️',
      skills: [
        { name: 'Git', level: 95 },
        { name: 'Azure DevOps', level: 90 },
        { name: 'Bitbucket', level: 85 },
        { name: 'JIRA', level: 85 },
        { name: 'Visual Studio', level: 95 },
        { name: 'VS Code', level: 95 }
      ]
    }
  ];

  const additionalInfo = [
    { icon: '🌍', label: 'Idiomas', value: 'Español (Nativo), Inglés Técnico' },
    { icon: '💻', label: 'Sistemas', value: 'macOS, Linux, Windows' },
    { icon: '🏢', label: 'Modalidad', value: 'Híbrido / Remoto' },
    { icon: '📍', label: 'Ubicación', value: 'Guayaquil, Ecuador' }
  ];

  return (
    <section id="skills" className="skills" data-reveal>
      <div className="skills__container">
        <div className="skills__header">
          <span className="skills__header-label">COMPETENCIAS TÉCNICAS</span>
          <h2 className="skills__header-title">Habilidades & Tecnologías</h2>
          <p className="skills__header-description">
            Stack tecnológico completo para desarrollar soluciones escalables de principio a fin
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skills__category">
              <div className="skills__category-header">
                <span className="skills__category-icon">{category.icon}</span>
                <h3 className="skills__category-title">{category.title}</h3>
              </div>

              <div className="skills__category-list">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skills__item">
                    <div className="skills__item-header">
                      <span className="skills__item-name">{skill.name}</span>
                      <span className="skills__item-level">{skill.level}%</span>
                    </div>
                    <div className="skills__item-bar">
                      <div 
                        className="skills__item-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills__additional">
          <h3 className="skills__additional-title">Información Adicional</h3>
          <div className="skills__additional-grid">
            {additionalInfo.map((info, index) => (
              <div key={index} className="skills__additional-item">
                <span className="skills__additional-icon">{info.icon}</span>
                <div className="skills__additional-content">
                  <span className="skills__additional-label">{info.label}</span>
                  <span className="skills__additional-value">{info.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="skills__education">
          <div className="skills__education-icon">🎓</div>
          <div className="skills__education-content">
            <h3 className="skills__education-title">Formación Académica</h3>
            <p className="skills__education-degree">Ingeniería en Sistemas Computacionales</p>
            <p className="skills__education-institution">Universidad de Guayaquil, Ecuador</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
