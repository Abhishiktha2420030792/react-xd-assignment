import styles from './Header.module.css'

export default function Header({ title, subtitle, action, showAvatar = false }) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        {showAvatar && (
          <div className={styles.avatar} aria-hidden="true">
            <span>AJ</span>
          </div>
        )}
        <div className={styles.text}>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          <h1 className={styles.title}>{title}</h1>
        </div>
      </div>
      {action && (
        <div className={styles.action}>
          {action}
        </div>
      )}
    </header>
  )
}