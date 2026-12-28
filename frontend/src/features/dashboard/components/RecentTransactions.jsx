import { ArrowRight, Receipt } from 'lucide-react'
import { Link } from 'react-router-dom'

const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
const formatDate = (value) => value ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value)) : '—'

export default function RecentTransactions({ expenses }) {
  return <section className="dashboard-panel"><div className="dashboard-section-heading"><div><p className="eyebrow">AKTIVITAS TERBARU</p><h2>Transaksi terakhir</h2></div><Link className="dashboard-link" to="/expenses">Lihat semua <ArrowRight size={14} /></Link></div>{expenses.length ? <div className="dashboard-transactions">{expenses.slice(0, 5).map((expense) => <div className="dashboard-transaction" key={expense.id}><span className="dashboard-transaction-icon"><Receipt size={16} /></span><div className="dashboard-transaction-copy"><strong>{expense.description || 'Pengeluaran'}</strong><small>{expense.category?.name || 'Tanpa kategori'} · {expense.fund_location?.name || 'Lokasi dana'}</small></div><time>{formatDate(expense.transaction_date)}</time><b>- {currency.format(Number(expense.amount) || 0)}</b></div>)}</div> : <div className="dashboard-empty"><Receipt size={22} /><strong>Belum ada transaksi</strong><span>Transaksi terbaru akan muncul di sini.</span></div>}</section>
}
