import styles from './DashboardPage.module.css'

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={`${styles.pane} ${styles.paneLeft}`}>Map pane — Phase 2</div>
      <div className={`${styles.pane} ${styles.paneCenter}`}>Activity pane — Phase 5</div>
      <div className={`${styles.pane} ${styles.paneRight}`}>Predictions pane — Phase 4</div>
    </div>
  )
}
