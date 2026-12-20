import ProjectCard from '../components/cards/ProjectCard.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { projectGroups } from '../data/projects.js';
import useReveal from '../hooks/useReveal.js';
import styles from './Projects.module.css';

function Projects() {
  const reveal = useReveal();

  return (
    <section
      ref={reveal.ref}
      id="projects"
      className={styles.section}
      aria-labelledby="projects-title"
      tabIndex={-1}
    >
      <div className={`container ${reveal.className}`.trim()}>
        <SectionHeader
          id="projects-title"
          eyebrow="PORTAFOLIO"
          title="Proyectos"
          description="Proyectos existentes y trabajos actualmente en desarrollo."
        />

        <div className={styles.groups}>
          {projectGroups.map((group) => (
            <section
              key={group.id}
              className={styles.group}
              aria-labelledby={`project-group-${group.id}`}
            >
              <h3 id={`project-group-${group.id}`} className={styles.title}>
                {group.title}
              </h3>
              <div className={styles.grid}>
                {group.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
