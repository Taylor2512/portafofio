import './About.css'

const About = () => {
  return (
    <section id="about" className="about" data-reveal>
      <div className="about__container container">
        <div className="about__content">
          <h2 className="about__title">Sobre Mí</h2>
          <p className="about__lead">
            Soy Jhonn Taylor Montenegro Arellnao, Desarrollador Full Stack especializado en .NET y arquitecturas en la nube. Me enfoco en diseñar soluciones escalables,
            seguras y mantenibles que solucionen problemas reales del negocio.
          </p>

          <div className="about__details">
            <div className="about__card">
              <h3 className="about__card-title">Enfoque</h3>
              <p>Arquitectura escalable, código limpio y automatización de despliegues.</p>
            </div>
            <div className="about__card">
              <h3 className="about__card-title">Resultados</h3>
              <p>Reducción de tiempos de proceso y mejoras en disponibilidad de servicios.</p>
            </div>
            <div className="about__card">
              <h3 className="about__card-title">Contacto</h3>
              <p>Email: <a href="mailto:jhonmontenegro2512@gmail.com">jhonmontenegro2512@gmail.com</a></p>
            </div>
          </div>
        </div>

        <div className="about__visual">
          <div className="about__avatar" aria-hidden="true">JM</div>
        </div>
      </div>
    </section>
  )
}

export default About
