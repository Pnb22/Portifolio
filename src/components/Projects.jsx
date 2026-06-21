import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects.js';
import SectionTitle from './SectionTitle.jsx';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projetos" className={styles.projects}>
      <SectionTitle
        label="Projetos"
        title="Entregas que mostram prática, organização e domínio das bases."
        description="Troque os exemplos abaixo pelos seus três melhores projetos do curso e mantenha uma descrição objetiva do problema resolvido."
      />

      <div className={styles.list}>
        {projects.map((project) => (
          <article className={styles.card} key={project.title}>
            <img src={project.image} alt={`Captura de tela do projeto ${project.title}`} />
            <div className={styles.body}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul aria-label={`Tecnologias usadas em ${project.title}`}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <div className={styles.links}>
                <a href={project.repository} target="_blank" rel="noreferrer">
                  <Github size={17} aria-hidden="true" />
                  Repositório
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer">
                  <ExternalLink size={17} aria-hidden="true" />
                  Demonstração
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
