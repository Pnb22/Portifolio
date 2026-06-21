import styles from './SectionTitle.module.css';

export default function SectionTitle({ label, title, description }) {
  return (
    <div className={styles.titleBlock}>
      <span>{label}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
