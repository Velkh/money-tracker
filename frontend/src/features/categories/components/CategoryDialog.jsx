import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const categorySchema = z.object({ name: z.string().trim().min(1, 'Nama kategori wajib diisi').max(100, 'Nama kategori maksimal 100 karakter') })

export default function CategoryDialog({ category, error, isSubmitting, onClose, onSubmit }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(categorySchema), defaultValues: { name: category?.name || '' } })
  useEffect(() => { reset({ name: category?.name || '' }) }, [category, reset])
  return <div className="category-dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="category-dialog" role="dialog" aria-modal="true" aria-labelledby="category-dialog-title"><button className="category-dialog-close" type="button" onClick={onClose} aria-label="Tutup"><X size={19} /></button><p className="eyebrow">{category ? 'UBAH KATEGORI' : 'KATEGORI BARU'}</p><h2 id="category-dialog-title">{category ? 'Ubah kategori' : 'Tambah kategori'}</h2><p className="category-dialog-description">Gunakan nama yang mudah dikenali saat mencatat pengeluaran.</p><form onSubmit={handleSubmit(onSubmit)} noValidate><label className="category-field">Nama kategori<input autoFocus placeholder="Contoh: Makanan" maxLength={100} aria-invalid={Boolean(errors.name)} {...register('name')} />{errors.name && <span className="category-field-error">{errors.name.message}</span>}</label>{error && <p className="category-server-error">{error}</p>}<div className="category-dialog-actions"><button type="button" className="category-button secondary" onClick={onClose}>Batal</button><button type="submit" className="category-button primary" disabled={isSubmitting}>{isSubmitting ? 'Menyimpan…' : category ? 'Simpan perubahan' : 'Tambah kategori'}</button></div></form></section></div>
}
