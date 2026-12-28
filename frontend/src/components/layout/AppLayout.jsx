import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import './layout.css'

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  return <div className="authenticated-shell"><div className={`mobile-sidebar-backdrop ${mobileOpen ? 'visible' : ''}`} onClick={() => setMobileOpen(false)} /><div className={`sidebar-container ${mobileOpen ? 'open' : ''}`}><Sidebar onNavigate={() => setMobileOpen(false)} /></div><div className="authenticated-main"><Topbar onMenu={() => setMobileOpen(true)} /><main className="authenticated-content"><Outlet /></main></div></div>
}
