import { ArrowDown, Github, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className={styles.kicker}>{profile.role}</span>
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
    </section>
  );
}
