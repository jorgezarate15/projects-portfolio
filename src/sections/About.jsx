import SectionHeader from '../components/ui/SectionHeader.jsx';
import { profile } from '../data/site.js';
import useReveal from '../hooks/useReveal.js';
import styles from './About.module.css';

function About() {
  const reveal = useReveal();

  return (
    <section
      ref={reveal.ref}
      id="about"
      className={styles.section}
      aria-labelledby="about-title"
      tabIndex={-1}
    >
      <div className={`container ${reveal.className}`.trim()}>
        <SectionHeader
          id="about-title"
          eyebrow="PERFIL"
          title="Sobre mí"
        />

        <div className={styles.layout}>
          <div className={styles.content}>
            <p className={styles.intro}>{profile.about}</p>
            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>Perfil</dt>
                <dd>{profile.role}</dd>
              </div>
              <div className={styles.fact}>
                <dt>Formación</dt>
                <dd>{profile.education.program}</dd>
              </div>
              <div className={styles.fact}>
                <dt>Estado</dt>
                <dd>{profile.education.status}</dd>
              </div>
            </dl>
          </div>

          <figure className={styles.figure}>
            <div className={styles.frame}>
              <picture className={styles.picture}>
                <source
                  type="image/webp"
                  srcSet="/assets/optimized/images/about-portrait-400.webp"
                />
                <img
                  className={styles.image}
                  src="/assets/images/Foto Mia actualizada apra el about.png"
                  alt="Fotografía de Jorge Zarate"
                  width="400"
                  height="400"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <figcaption className={styles.caption}>
              {profile.name}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default About;
