import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contato" className={styles.contact}>
      <SectionTitle
        label="Contato"
        title="Vamos conversar sobre projetos, estudos ou oportunidades."
        description="O formulário abre seu aplicativo de e-mail com a mensagem preenchida, sem precisar de servidor."
      />

      <div className={styles.wrap}>
        <form
          className={styles.form}
          action={`mailto:${profile.email}`}
          method="post"
          encType="text/plain"
        >
          <label>
            Nome
            <input type="text" name="nome" placeholder="Seu nome" required />
          </label>
          <label>
            E-mail
            <input type="email" name="email" placeholder="voce@email.com" required />
          </label>
          <label>
            Mensagem
            <textarea name="mensagem" rows="5" placeholder="Escreva sua mensagem" required />
          </label>
          <button type="submit">
            <Send size={18} aria-hidden="true" />
            Enviar mensagem
          </button>
        </form>

        <aside className={styles.social}>
          <a href={`mailto:${profile.email}`}>
            <Mail size={20} aria-hidden="true" />
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={20} aria-hidden="true" />
            github.com/Pnb22
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={20} aria-hidden="true" />
            LinkedIn
          </a>
        </aside>
      </div>
    </section>
  );
}
