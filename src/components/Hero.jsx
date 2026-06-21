import { ArrowDown, Github, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.kicker}>{profile.role}</p>
        <h1>{profile.name}</h1>
        <p className={styles.summary}>{profile.summary}</p>

        <div className={styles.actions}>
          <a className={styles.primary} href="#projetos">
            Ver projetos
            <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a className={styles.secondary} href={profile.github} target="_blank" rel="noreferrer">
            <Github size={18} aria-hidden="true" />
            GitHub
          </a>
          <a className={styles.secondary} href={`mailto:${profile.email}`}>
            <Mail size={18} aria-hidden="true" />
            E-mail
          </a>
        </div>
      </div>

      <div className={styles.panel} aria-label="Resumo profissional">
        <img src={profile.avatar} alt={`Foto de ${profile.name}`} />
        <div>
          <span>Foco atual</span>
          <strong>React, componentes e interfaces responsivas</strong>
        </div>
      </div>
    </section>
  );
}
