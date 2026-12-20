import { navigationItems } from '../../data/site.js';
import styles from './Navigation.module.css';

function Navigation({
  id,
  isMobile = false,
  isOpen = true,
  navigationRef,
  onNavigate,
}) {
  return (
    <nav
      ref={navigationRef}
      id={id}
      aria-label="Navegación principal"
      className={styles.navigation}
      hidden={isMobile && !isOpen}
    >
      <ul className={styles.list}>
        {navigationItems.map((item) => (
          <li key={item.href}>
            <a className={styles.link} href={item.href} onClick={onNavigate}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;
