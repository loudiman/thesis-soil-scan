import { NavLink, useLocation } from 'react-router-dom'
import { useUIStore } from '../../store/uiStore'
import styles from './Sidebar.module.css'

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', key: 'dashboard' },
  { label: 'Sensors', path: '/sensors', key: 'sensors' },
  { label: 'Crop Rotation', path: '/crop-rotation', key: 'crop-rotation' },
  { label: 'Notes', path: '/notes', key: 'notes' },
  { label: 'Weather', path: '/weather', key: 'weather' },
]

export default function Sidebar() {
  const setActiveNav = useUIStore((s) => s.setActiveNav)
  const location = useLocation()

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        Soil<span className={styles.logoAccent}>Scan</span>
      </div>
      <nav className={styles.nav}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.key}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              [styles.navItem, isActive ? styles.active : ''].join(' ')
            }
            onClick={() => setActiveNav(item.key)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
