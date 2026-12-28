import { Link } from 'react-router-dom'

export default function AuthLayout({ eyebrow, title, description, children, footer, alternate }) {
  return <main className="auth-layout"><section className="auth-hero"><Link className="brand auth-brand-link" to="/"><span className="brand-mark">k</span><span>keuangan</span></Link><div className="auth-hero-copy"><p className="eyebrow light">KEUANGAN PRIBADI, LEBIH JELAS</p><h1>Tenang mengelola uang setiap hari.</h1><p>Semua lokasi dana dan pengeluaran Anda, tertata dalam satu ruang yang sederhana.</p><div className="hero-proof"><span>Rp</span><div><strong>Keuangan Anda</strong><small>lebih mudah dipahami</small></div></div></div></section><section className="auth-panel"><div className="auth-form"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><p className="muted">{description}</p>{children}{footer && <p className="switch-auth">{footer} {alternate}</p>}</div></section></main>
}
