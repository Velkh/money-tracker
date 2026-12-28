import { useEffect } from 'react'
import { X } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const fundLocationSchema = z.object({
  name: z.string().trim().min(1, 'Nama lokasi dana wajib diisi').max(100, 'Nama lokasi dana maksimal 100 karakter'),
  initial_balance: z.coerce.number({ invalid_type_error: 'Saldo harus berupa angka' }).min(0, 'Saldo tidak boleh negatif'),
})

export default function FundLocationDialog({ location, error, isSubmitting, onClose, onSubmit }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(fundLocationSchema), defaultValues: { name: location?.name || '', initial_balance: location?.initial_balance ?? 0 } })
  useEffect(() => { reset({ name: location?.name || '', initial_balance: location?.initial_balance ?? 0 }) }, [location, reset])
  return <div className="fund-dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="fund-dialog" role="dialog" aria-modal="true" aria-labelledby="fund-dialog-title"><button className="fund-dialog-close" type="button" onClick={onClose} aria-label="Tutup"><X size={19} /></button><p className="eyebrow">{location ? 'UBAH LOKASI DANA' : 'LOKASI DANA BARU'}</p><h2 id="fund-dialog-title">{location ? 'Ubah lokasi dana' : 'Tambah lokasi dana'}</h2><p className="fund-dialog-description">Saldo ini digunakan backend sebagai saldo berjalan lokasi dana.</p><form onSubmit={handleSubmit((values) => onSubmit({ name: values.name.trim(), initial_balance: values.initial_balance }))} noValidate><label className="fund-field">Nama lokasi dana<input autoFocus placeholder="Contoh: Tabungan" maxLength={100} aria-invalid={Boolean(errors.name)} {...register('name')} />{errors.name && <span className="fund-field-error">{errors.name.message}</span>}</label><label className="fund-field">Saldo awal / saldo berjalan (Rp)<input type="number" min="0" step="1" placeholder="0" aria-invalid={Boolean(errors.initial_balance)} {...register('initial_balance')} />{errors.initial_balance && <span className="fund-field-error">{errors.initial_balance.message}</span>}</label>{error && <p className="fund-server-error">{error}</p>}<div className="fund-dialog-actions"><button type="button" className="fund-button secondary" onClick={onClose}>Batal</button><button type="submit" className="fund-button primary" disabled={isSubmitting}>{isSubmitting ? 'Menyimpan…' : location ? 'Simpan perubahan' : 'Tambah lokasi'}</button></div></form></section></div>
}
