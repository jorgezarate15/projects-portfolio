import { navigationItems, profile, socialLinks } from '../../data/site.js';
import SocialLinks from './SocialLinks.jsx';
import styles from './Footer.module.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.main}`}>
        <div>
          <a href="#home" className={styles.brand}>
            Jorge<span>.</span>
          </a>
          <p className={styles.copy}>
            {profile.role} · {profile.education.institution}
          </p>
        </div>

        <nav aria-label="Navegación del pie de página">
          <p className={`font-tech ${styles.title}`}>Secciones</p>
          <ul className={styles.navigation}>
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={`font-tech ${styles.title}`}>Conecta</p>
          <SocialLinks items={socialLinks} onDark />
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {year} Jorge Zarate.</p>
        <p>Construido con React y Vite.</p>
      </div>
    </footer>
  );
}

export default Footer;
