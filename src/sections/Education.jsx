import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import ActionLink from '../components/ui/ActionLink.jsx';
import Icon from '../components/ui/Icon.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Tag from '../components/ui/Tag.jsx';
import { profile } from '../data/site.js';
import useReveal from '../hooks/useReveal.js';
import styles from './Education.module.css';

function Education() {
  const { education } = profile;
  const reveal = useReveal();

  return (
    <section
      ref={reveal.ref}
      id="certificates"
      className={styles.section}
      aria-labelledby="education-title"
      tabIndex={-1}
    >
      <div className={`container ${reveal.className}`.trim()}>
        <SectionHeader
          id="education-title"
          eyebrow="FORMACIÓN"
          title="Formación"
        />

        <article className={styles.card}>
          <div className={styles.icon}>
            <Icon icon={GraduationCap} size={32} strokeWidth={1.8} />
          </div>
          <div className={styles.content}>
            <h3>{education.program}</h3>
            <p>{education.institution}</p>
          </div>
          <Tag variant="accent" className={styles.status}>
            {education.status}
          </Tag>
        </article>

        <ul className={styles.credentials} aria-label="Credenciales">
          {education.credentials.map((credential) => (
            <li key={credential.id} className={styles.credentialItem}>
              <article className={`${styles.card} ${styles.credentialCard}`}>
                <div className={styles.icon}>
                  <Icon icon={Award} size={32} strokeWidth={1.8} />
                </div>
                <div className={styles.content}>
                  <h3>{credential.title}</h3>
                  <p>{credential.issuer}</p>
                  {credential.recognition ? (
                    <p className={styles.credentialDetail}>
                      <strong>Reconocimiento:</strong> {credential.recognition}
                    </p>
                  ) : (
                    <p className={styles.credentialDetail}>{credential.date}</p>
                  )}
                </div>
                <ActionLink
                  href={credential.href}
                  variant="primary"
                  icon={ExternalLink}
                  className={styles.credentialAction}
                >
                  Ver credencial
                  <span className="visually-hidden"> de {credential.title}</span>
                </ActionLink>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Education;
