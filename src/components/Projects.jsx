import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects.js';
import SectionTitle from './SectionTitle.jsx';
import styles from './Projects.module.css';

const placeholderSvg = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='360' viewBox='0 0 600 360'><rect width='100%' height='100%' fill='%23f7f8f2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%2317201b' font-family='Arial, sans-serif' font-size='18'>Imagem indisponível</text></svg>"
);
const placeholderDataUri = `data:image/svg+xml;utf8,${placeholderSvg}`;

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
            <img
              src={project.image}
              alt={`Captura de tela do projeto ${project.title}`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = placeholderDataUri;
              }}
            />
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
