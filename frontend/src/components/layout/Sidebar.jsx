import { BarChart3, FolderKanban, LayoutDashboard, LogOut, Receipt, WalletCards } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/expenses', label: 'Expenses', icon: Receipt },
  { to: '/categories', label: 'Categories', icon: FolderKanban },
  { to: '/fund-locations', label: 'Fund Locations', icon: WalletCards },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
]

export default function Sidebar({ onNavigate }) {
  const { session, logout } = useAuth()
  const user = session?.user
  return <aside className="app-sidebar"><div className="app-logo"><span className="app-logo-mark">k</span><span>keuangan</span></div><p className="app-nav-label">MENU</p><nav className="app-nav">{links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={onNavigate} className={({ isActive }) => `app-nav-link ${isActive ? 'active' : ''}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span></NavLink>)}</nav><div className="app-sidebar-footer"><div className="app-user"><span className="app-avatar">{(user?.full_name || 'U').slice(0, 1).toUpperCase()}</span><span className="app-user-copy"><strong>{user?.full_name || 'Pengguna'}</strong><small>{user?.email || 'Akun pribadi'}</small></span></div><button className="app-logout" onClick={logout}><LogOut size={16} />Keluar</button></div></aside>
}
