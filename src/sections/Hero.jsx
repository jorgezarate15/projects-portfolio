import { ArrowDown, Mail } from 'lucide-react';
import ActionLink from '../components/ui/ActionLink.jsx';
import SocialLinks from '../components/layout/SocialLinks.jsx';
import { profile, socialLinks } from '../data/site.js';
import useReveal from '../hooks/useReveal.js';
import styles from './Hero.module.css';

const heroSocialLinks = socialLinks.filter((item) => item.id !== 'email');

function Hero() {
  const reveal = useReveal();

  return (
    <section
      ref={reveal.ref}
      id="home"
      className={styles.hero}
      aria-labelledby="hero-title"
      tabIndex={-1}
    >
      <div className={`container ${styles.inner} ${reveal.className}`.trim()}>
        <div className={styles.content}>
          <p className={`font-tech ${styles.eyebrow}`}>
            Hola, soy {profile.name}
          </p>
          <h1 id="hero-title" className={styles.title}>
            Desarrollador <span>Full Stack</span> Junior
          </h1>
          <p className={styles.description}>
            Estudiante de la {profile.education.program} en{' '}
            {profile.education.institution}.
          </p>
          <div className={styles.actions}>
            <ActionLink href="#projects" icon={ArrowDown}>
              Ver proyectos
            </ActionLink>
            <ActionLink
              href="#contact"
              variant="onDark"
              icon={Mail}
              iconPosition="start"
            >
              Contactar
            </ActionLink>
          </div>
          <div className={styles.social}>
            <SocialLinks items={heroSocialLinks} onDark />
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.frame}>
            <picture className={styles.picture}>
              <source
                type="image/webp"
                srcSet="/assets/optimized/images/dev-gor-480.webp 480w, /assets/optimized/images/dev-gor-960.webp 960w"
                sizes="(min-width: 1024px) 456px, (min-width: 600px) 360px, calc(100vw - 56px)"
              />
              <img
                className={styles.image}
                src="/assets/images/Dev-Gor.png"
                alt="Ilustración de un perro con gafas usando un computador"
                width="1024"
                height="1024"
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </div>
          <p className={`font-tech ${styles.badge}`}>FULL STACK / JUNIOR</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
