import { Github, Menu } from 'lucide-react';
import { profile } from '../data/profile.js';
import styles from './Header.module.css';

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contato', label: 'Contato' },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#inicio" aria-label="Ir para o início">
        <span>AP</span>
        <strong>{profile.name}</strong>
      </a>

      <nav className={styles.nav} aria-label="Navegação principal">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className={styles.github} href={profile.github} target="_blank" rel="noreferrer">
        <Github size={18} aria-hidden="true" />
        <span>GitHub</span>
      </a>

      <button className={styles.menuButton} type="button" aria-label="Abrir menu">
        <Menu size={22} />
      </button>
    </header>
  );
}
