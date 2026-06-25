import { projects } from '../data/projects.js';
import SectionTitle from './SectionTitle.jsx';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projetos" className={styles.projects}>
      <SectionTitle
        label="Projetos"
        title="Três entregas recentes com foco em interface, experiência e visual."
        description="Esse layout destaca suas telas de projeto com imagens grandes e navegação direta para demos e repositórios."
      />

      <div className={styles.grid}>
        {projects.map((project) => (
          <article className={styles.card} key={project.title}>
            <img
              src={project.image}
              alt={`Captura de tela do projeto ${project.title}`}
              loading="lazy"
            />
            <div className={styles.cardBody}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className={styles.links}>
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Ver demo
                </a>
                <a href={project.repository} target="_blank" rel="noreferrer">
                  Repositório
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
