import { profile } from '../data/profile.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>{profile.name}</span>
      <span>Portfólio desenvolvido com React e CSS Modules.</span>
    </footer>
  );
}
