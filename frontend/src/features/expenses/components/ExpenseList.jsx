import { Edit3, Receipt, Trash2 } from 'lucide-react'

const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
const date = (value) => value ? new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value)) : '—'

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (!expenses.length) return <div className="expense-empty"><span className="expense-empty-icon"><Receipt size={23} /></span><strong>Belum ada transaksi</strong><p>Catat pengeluaran pertama untuk mulai melihat aktivitas Anda.</p></div>
  return <div className="expense-table"><div className="expense-table-head"><span>TRANSAKSI</span><span>KATEGORI</span><span>LOKASI DANA</span><span>TANGGAL</span><span>NOMINAL</span><span>AKSI</span></div>{expenses.map((expense) => <div className="expense-table-row" key={expense.id}><div className="expense-transaction"><span className="expense-transaction-icon"><Receipt size={16} /></span><strong>{expense.description || 'Pengeluaran'}</strong></div><span className="expense-secondary">{expense.category?.name || 'Tanpa kategori'}</span><span className="expense-secondary">{expense.fund_location?.name || 'Lokasi dana'}</span><time>{date(expense.transaction_date)}</time><b className="expense-amount">- {currency.format(Number(expense.amount) || 0)}</b><div className="expense-actions"><button type="button" onClick={() => onEdit(expense)} aria-label={`Edit ${expense.description || 'pengeluaran'}`}><Edit3 size={15} /></button><button type="button" onClick={() => onDelete(expense)} aria-label={`Hapus ${expense.description || 'pengeluaran'}`}><Trash2 size={15} /></button></div></div>)}</div>
}
