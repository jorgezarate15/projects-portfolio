import Icon from './Icon.jsx';
import styles from './ActionLink.module.css';

function ActionLink({
  href,
  children,
  variant = 'primary',
  icon,
  iconPosition = 'end',
  external = /^https?:\/\//.test(href),
  className = '',
  ...props
}) {
  const classNames = [styles.link, styles[variant], className]
    .filter(Boolean)
    .join(' ');
  const linkIcon = icon ? <Icon icon={icon} size={18} /> : null;
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <a href={href} className={classNames} {...externalProps} {...props}>
      {iconPosition === 'start' && linkIcon}
      <span>{children}</span>
      {external && (
        <span className="visually-hidden">
          {' '}
          (se abre en una nueva pestaña)
        </span>
      )}
      {iconPosition === 'end' && linkIcon}
    </a>
  );
}

export default ActionLink;
