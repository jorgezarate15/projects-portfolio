import { Menu, X } from 'lucide-react';
import Icon from '../ui/Icon.jsx';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import useMobileMenu from '../../hooks/useMobileMenu.js';
import Navigation from './Navigation.jsx';
import styles from './Header.module.css';

const MOBILE_QUERY = '(max-width: 899.98px)';
const NAVIGATION_ID = 'primary-navigation';

function Header() {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const {
    closeAfterNavigation,
    closeMenu,
    headerRef,
    isOpen,
    navigationRef,
    toggleMenu,
    toggleRef,
  } = useMobileMenu(isMobile);

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a
          href="#home"
          className={styles.brand}
          onClick={isMobile ? () => closeMenu() : undefined}
        >
          <span className={`font-tech ${styles.monogram}`} aria-hidden="true">
            JZ
          </span>
          <span>
            Jorge<span className={styles.accent}>.</span>
            <span className="visually-hidden">, ir al inicio</span>
          </span>
        </a>

        {isMobile && (
          <button
            ref={toggleRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={isOpen}
            aria-controls={NAVIGATION_ID}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={toggleMenu}
          >
            <Icon icon={isOpen ? X : Menu} size={22} />
          </button>
        )}

        <Navigation
          id={NAVIGATION_ID}
          isMobile={isMobile}
          isOpen={isOpen}
          navigationRef={navigationRef}
          onNavigate={isMobile ? closeAfterNavigation : undefined}
        />
      </div>
    </header>
  );
}

export default Header;
