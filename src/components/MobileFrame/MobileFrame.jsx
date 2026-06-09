import styles from './MobileFrame.module.css'

export default function MobileFrame({ children }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.device} role="main" aria-label="Mobile app preview">
        <div className={styles.notch}>
          <div className={styles.camera} aria-hidden="true" />
          <div className={styles.speaker} aria-hidden="true" />
        </div>
        <div className={styles.screen}>
          <div className={styles.statusBar} aria-hidden="true">
            <span className={styles.time}>9:41</span>
            <div className={styles.statusIcons}>
              <SignalIcon />
              <WifiIcon />
              <BatteryIcon />
            </div>
          </div>
          <div className={styles.content}>
            {children}
          </div>
        </div>
        <div className={styles.homeBar} aria-hidden="true" />
      </div>
    </div>
  )
}

function SignalIcon() {
  return (
    <svg width="17" height="12" viewBox="0 0 17 12" fill="none" aria-hidden="true">
      <rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor" />
      <rect x="4.5" y="4.5" width="3" height="7.5" rx="1" fill="currentColor" />
      <rect x="9" y="2" width="3" height="10" rx="1" fill="currentColor" />
      <rect x="13.5" y="0" width="3" height="12" rx="1" fill="currentColor" opacity="0.35" />
    </svg>
  )
}

function WifiIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
      <path d="M8 9.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" fill="currentColor" />
      <path d="M4.5 7a5 5 0 0 1 7 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M1.5 4a9 9 0 0 1 13 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />
    </svg>
  )
}

function BatteryIcon() {
  return (
    <svg width="25" height="12" viewBox="0 0 25 12" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="currentColor" strokeOpacity="0.35" />
      <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" />
      <path d="M23 4v4a2 2 0 0 0 0-4z" fill="currentColor" fillOpacity="0.4" />
    </svg>
  )
}