import { MapPin, Sparkles } from 'lucide-react';
import { profile } from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="sobre" className={styles.about}>
      <SectionTitle
        label="Sobre mim"
        title="Uma apresentação direta, profissional e com espaço para evolução."
        description="Use esta seção para contar quem você é, qual área mais te interessa e quais tecnologias você vem praticando."
      />

      <div className={styles.grid}>
        <article className={styles.text}>
          <p>
            Sou estudante de desenvolvimento web e venho construindo projetos para consolidar
            conhecimentos em React, JavaScript e estilização responsiva. Gosto de transformar
            requisitos em páginas organizadas, acessíveis e fáceis de usar.
          </p>
          <p>
            Durante o curso, pratiquei criação de componentes, manipulação de estado, organização
            de dados e publicação de aplicações. Este portfólio funciona como vitrine dos meus
            principais aprendizados.
          </p>
        </article>

        <aside className={styles.info}>
          <div>
            <MapPin size={20} aria-hidden="true" />
            <span>{profile.location}</span>
          </div>
          <div>
            <Sparkles size={20} aria-hidden="true" />
            <span>Disponível para projetos, estudos e oportunidades de estágio.</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
