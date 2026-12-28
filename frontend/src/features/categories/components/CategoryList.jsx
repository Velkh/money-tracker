import { Edit3, Tag, Trash2 } from 'lucide-react'

export default function CategoryList({ categories, onEdit, onArchive }) {
  if (!categories.length) return <div className="category-empty"><span className="category-empty-icon"><Tag size={23} /></span><strong>Belum ada kategori</strong><p>Buat kategori pertama untuk mengelompokkan pengeluaran Anda.</p></div>
  return <div className="category-table"><div className="category-table-head"><span>KATEGORI</span><span>STATUS</span><span>AKSI</span></div>{categories.map((category) => <div className="category-table-row" key={category.id}><div className="category-name"><span className="category-dot" /><strong>{category.name}</strong></div><span className="category-status">Aktif</span><div className="category-actions"><button type="button" onClick={() => onEdit(category)} aria-label={`Edit ${category.name}`}><Edit3 size={16} /></button><button type="button" onClick={() => onArchive(category)} aria-label={`Arsipkan ${category.name}`}><Trash2 size={16} /></button></div></div>)}</div>
}
