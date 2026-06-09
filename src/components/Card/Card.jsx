import styles from './Card.module.css'

export default function Card({
  children,
  variant = 'default',
  padding = 'md',
  className = '',
  onClick,
  as: Tag = 'div',
}) {
  return (
    <Tag
      className={[
        styles.card,
        styles[variant],
        styles[`pad-${padding}`],
        onClick ? styles.clickable : '',
        className,
      ].filter(Boolean).join(' ')}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {children}
    </Tag>
  )
}