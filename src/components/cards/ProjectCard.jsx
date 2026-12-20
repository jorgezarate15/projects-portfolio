import { ExternalLink } from 'lucide-react';
import ActionLink from '../ui/ActionLink.jsx';
import Tag from '../ui/Tag.jsx';
import styles from './ProjectCard.module.css';

function ProjectCard({ project }) {
  const hasLinks = Boolean(project.repository || project.demo);

  return (
    <article className={`${styles.card} ${styles[project.status]}`}>
      <div className={styles.header}>
        <p className={`${styles.status} ${styles[`status-${project.status}`]}`}>
          {project.statusLabel}
        </p>
        <h3 className={styles.name}>{project.name}</h3>
        {project.nameProvisional && (
          <p className={styles.provisional}>Nombre provisional</p>
        )}
      </div>

      {project.type && <p className={styles.type}>{project.type}</p>}
      <p className={styles.description}>{project.description}</p>

      {project.role && (
        <p className={styles.role}>
          <strong>Rol:</strong> {project.role}
        </p>
      )}

      {project.technologies.length > 0 && (
        <ul
          className={styles.technologies}
          aria-label={`Tecnologías de ${project.name}`}
        >
          {project.technologies.map((technology) => (
            <li key={technology}>
              <Tag>{technology}</Tag>
            </li>
          ))}
        </ul>
      )}

      {hasLinks ? (
        <div className={styles.actions}>
          {project.demo && (
            <ActionLink
              href={project.demo}
              variant="secondary"
              icon={ExternalLink}
            >
              Ver demo
              <span className="visually-hidden"> de {project.name}</span>
            </ActionLink>
          )}
          {project.repository && (
            <ActionLink
              href={project.repository}
              variant="secondary"
              icon={ExternalLink}
            >
              Ver repositorio
              <span className="visually-hidden"> de {project.name}</span>
            </ActionLink>
          )}
        </div>
      ) : (
        <p className={styles.unavailable}>
          Demo y repositorio no disponibles por ahora.
        </p>
      )}
    </article>
  );
}

export default ProjectCard;
