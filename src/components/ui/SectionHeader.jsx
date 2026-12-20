import styles from './SectionHeader.module.css';

function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  align = 'start',
  onDark = false,
}) {
  const classNames = [
    styles.header,
    align === 'center' ? styles.center : '',
    onDark ? styles.onDark : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classNames}>
      {eyebrow && <p className={`font-tech ${styles.eyebrow}`}>{eyebrow}</p>}
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}

export default SectionHeader;
