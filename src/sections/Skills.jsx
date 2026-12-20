import SkillCard from '../components/cards/SkillCard.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { skillGroups } from '../data/skills.js';
import useReveal from '../hooks/useReveal.js';
import styles from './Skills.module.css';

function Skills() {
  const reveal = useReveal();

  return (
    <section
      ref={reveal.ref}
      id="Skills"
      className={styles.section}
      aria-labelledby="skills-title"
      tabIndex={-1}
    >
      <div className={`container ${reveal.className}`.trim()}>
        <SectionHeader
          id="skills-title"
          eyebrow="TECNOLOGÍAS"
          title="Habilidades"
          description="Tecnologías y herramientas seleccionadas para este portafolio."
        />

        <div className={styles.groups}>
          {skillGroups.map((group) => (
            <div key={group.id} className={styles.group}>
              <h3 className={styles.title}>{group.title}</h3>
              <ul className={styles.grid}>
                {group.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
