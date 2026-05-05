import FieldMap from '../components/map/FieldMap'
import styles from './DashboardPage.module.css'

const DEMO_FIELD_ID = 1

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={`${styles.pane} ${styles.paneLeft}`}>
        <FieldMap fieldId={DEMO_FIELD_ID} />
      </div>
      <div className={`${styles.pane} ${styles.paneCenter}`}>
        <div className={styles.panePlaceholder}>Activity pane — Phase 5</div>
      </div>
      <div className={`${styles.pane} ${styles.paneRight}`}>
        <div className={styles.panePlaceholder}>Predictions pane — Phase 4</div>
      </div>
    </div>
  )
}
