import { Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

const titles = { '/dashboard': 'Dashboard', '/expenses': 'Expenses', '/categories': 'Categories', '/fund-locations': 'Fund Locations', '/reports': 'Reports' }

export default function Topbar({ onMenu }) {
  const location = useLocation(); const { session } = useAuth(); const title = titles[location.pathname] || 'Dashboard'
  return <header className="app-topbar"><button className="mobile-menu-button" onClick={onMenu} aria-label="Buka navigasi"><Menu size={21} /></button><div><p className="eyebrow">KEUANGAN PRIBADI</p><h1>{title}</h1></div><div className="topbar-user"><span className="topbar-user-name">{session?.user?.full_name || 'Pengguna'}</span><span className="app-avatar small">{(session?.user?.full_name || 'U').slice(0, 1).toUpperCase()}</span></div></header>
}
