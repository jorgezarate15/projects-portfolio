import { ArrowUpRight } from 'lucide-react';
import Icon from '../ui/Icon.jsx';
import styles from './SocialLinks.module.css';

function SocialLinks({ items, onDark = false }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => {
        const externalProps = item.external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {};
        const classNames = [styles.link, onDark ? styles.onDark : '']
          .filter(Boolean)
          .join(' ');

        return (
          <li key={item.id}>
            <a href={item.href} className={classNames} {...externalProps}>
              <span>{item.name}</span>
              {item.external && (
                <span className="visually-hidden">
                  {' '}
                  (se abre en una nueva pestaña)
                </span>
              )}
              <Icon icon={ArrowUpRight} size={16} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default SocialLinks;
