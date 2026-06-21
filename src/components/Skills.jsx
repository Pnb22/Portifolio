import { CheckCircle2 } from 'lucide-react';
import { skills } from '../data/skills.js';
import SectionTitle from './SectionTitle.jsx';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="habilidades" className={styles.skills}>
      <SectionTitle
        label="Habilidades"
        title="Tecnologias e competências desenvolvidas ao longo do curso."
        description="A lista combina ferramentas técnicas e práticas importantes para entregar interfaces modernas."
      />

      <div className={styles.grid}>
        {skills.map((skill) => (
          <div className={styles.item} key={skill}>
            <CheckCircle2 size={19} aria-hidden="true" />
            <span>{skill}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
