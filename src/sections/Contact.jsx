import { ArrowUpRight } from 'lucide-react';
import Icon from '../components/ui/Icon.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { socialLinks } from '../data/site.js';
import useReveal from '../hooks/useReveal.js';
import styles from './Contact.module.css';

const abbreviations = {
  github: 'GH',
  linkedin: 'in',
  email: '@',
};

function Contact() {
  const reveal = useReveal();

  return (
    <section
      ref={reveal.ref}
      id="contact"
      className={styles.section}
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <div className={`container ${reveal.className}`.trim()}>
        <SectionHeader
          id="contact-title"
          eyebrow="CONECTA"
          title="Contacto"
          description="Puedes encontrarme en estos canales."
        />

        <div className={styles.panel}>
          <div className={styles.heading}>
            <h3>Canales de contacto</h3>
            <p>Correo, GitHub y LinkedIn.</p>
          </div>

          <ul className={styles.channels}>
            {socialLinks.map((channel) => {
              const externalProps = channel.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {};

              return (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    className={styles.channel}
                    {...externalProps}
                  >
                    <span className={styles.icon} aria-hidden="true">
                      {abbreviations[channel.id]}
                    </span>
                    <span className={styles.copy}>
                      <span className={styles.name}>{channel.name}</span>
                      <span className={styles.value}>{channel.value}</span>
                    </span>
                    {channel.external && (
                      <span className="visually-hidden">
                        {' '}
                        (se abre en una nueva pestaña)
                      </span>
                    )}
                    <Icon
                      icon={ArrowUpRight}
                      size={18}
                      className={styles.arrow}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Contact;
