import { Edit3, Trash2, WalletCards } from 'lucide-react'

const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

export default function FundLocationList({ locations, onEdit, onArchive }) {
  if (!locations.length) return <div className="fund-empty"><span className="fund-empty-icon"><WalletCards size={23} /></span><strong>Belum ada lokasi dana</strong><p>Tambahkan rekening, dompet, atau tempat uang lainnya.</p></div>
  return <div className="fund-location-grid">{locations.map((location, index) => <article className="fund-location-card" key={location.id}><span className={`fund-location-icon tone-${index % 3}`}><WalletCards size={19} /></span><div className="fund-location-copy"><strong>{location.name}</strong><small>Saldo saat ini</small><b>{currency.format(Number(location.initial_balance) || 0)}</b></div><div className="fund-location-actions"><button type="button" onClick={() => onEdit(location)} aria-label={`Edit ${location.name}`}><Edit3 size={16} /></button><button type="button" onClick={() => onArchive(location)} aria-label={`Arsipkan ${location.name}`}><Trash2 size={16} /></button></div></article>)}</div>
}
