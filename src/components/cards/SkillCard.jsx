import styles from './SkillCard.module.css';

function SkillCard({ skill }) {
  const { icon } = skill;
  const classNames = [styles.card, icon ? '' : styles.textOnly]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={classNames}>
      {icon && (
        <picture className={styles.picture}>
          {icon.webp && <source type="image/webp" srcSet={icon.webp} />}
          <img
            className={styles.icon}
            src={icon.src}
            alt=""
            width="56"
            height="56"
            loading="lazy"
            decoding="async"
          />
        </picture>
      )}
      <span className={styles.name}>{skill.name}</span>
    </li>
  );
}

export default SkillCard;
