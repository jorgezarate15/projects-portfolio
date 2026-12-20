import styles from './Tag.module.css';

function Tag({ children, variant = 'neutral', className = '' }) {
  return (
    <span className={`${styles.tag} ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}

export default Tag;
