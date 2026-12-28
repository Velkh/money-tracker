export default function SummaryCard({ label, value, icon: Icon, tone = 'green', hint }) {
  return <article className="dashboard-summary-card"><div className="dashboard-summary-heading"><span>{label}</span><span className={`dashboard-summary-icon ${tone}`}><Icon size={17} strokeWidth={1.8} /></span></div><strong>{value}</strong><small>{hint}</small></article>
}
