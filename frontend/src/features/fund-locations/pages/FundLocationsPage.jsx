import { Plus, Search, WalletCards } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import FundLocationConfirmDialog from '../components/FundLocationConfirmDialog'
import FundLocationDialog from '../components/FundLocationDialog'
import FundLocationList from '../components/FundLocationList'
import { archiveFundLocation, createFundLocation, getFundLocations, updateFundLocation } from '../services/fundLocationService'
import './fund-locations.css'

const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
function apiMessage(error, fallback) { return error?.response?.data?.message || error?.message || fallback }

export default function FundLocationsPage() {
  const queryClient = useQueryClient(); const [search, setSearch] = useState(''); const [dialogLocation, setDialogLocation] = useState(null); const [dialogOpen, setDialogOpen] = useState(false); const [archiveTarget, setArchiveTarget] = useState(null); const [notice, setNotice] = useState(null); const [formError, setFormError] = useState('')
  const locationsQuery = useQuery({ queryKey: ['fund-locations'], queryFn: getFundLocations, staleTime: 60_000 })
  const invalidateLocations = () => { queryClient.invalidateQueries({ queryKey: ['fund-locations'] }); queryClient.invalidateQueries({ queryKey: ['dashboard'] }) }
  const saveMutation = useMutation({ mutationFn: ({ id, values }) => id ? updateFundLocation(id, values) : createFundLocation(values), onSuccess: (_, variables) => { invalidateLocations(); setDialogOpen(false); setFormError(''); setNotice(variables.id ? 'Lokasi dana berhasil diperbarui.' : 'Lokasi dana berhasil ditambahkan.') }, onError: (error) => setFormError(apiMessage(error, 'Lokasi dana tidak dapat disimpan.')) })
  const archiveMutation = useMutation({ mutationFn: archiveFundLocation, onSuccess: () => { invalidateLocations(); setArchiveTarget(null); setNotice('Lokasi dana berhasil diarsipkan.') }, onError: (error) => { setArchiveTarget(null); setNotice(apiMessage(error, 'Lokasi dana tidak dapat diarsipkan.')) } })
  const locations = useMemo(() => locationsQuery.data || [], [locationsQuery.data]); const filteredLocations = useMemo(() => { const term = search.trim().toLowerCase(); return term ? locations.filter((location) => location.name.toLowerCase().includes(term)) : locations }, [locations, search]); const totalBalance = useMemo(() => locations.reduce((sum, location) => sum + Number(location.initial_balance || 0), 0), [locations])
  function openCreate() { setDialogLocation(null); setFormError(''); setDialogOpen(true) }
  function openEdit(location) { setDialogLocation(location); setFormError(''); setDialogOpen(true) }
  function submit(values) { saveMutation.mutate({ id: dialogLocation?.id, values }) }
  if (locationsQuery.isLoading) return <FundLocationsLoading />
  if (locationsQuery.isError) return <section className="fund-state"><strong>Lokasi dana tidak dapat dimuat</strong><span>{apiMessage(locationsQuery.error, 'Terjadi kesalahan saat mengambil lokasi dana.')}</span><button className="fund-button primary" onClick={() => locationsQuery.refetch()}>Coba lagi</button></section>
  return <div className="fund-page"><div className="fund-heading"><div><p className="eyebrow">ASET ANDA</p><h2>Lokasi dana</h2><p>Kelola semua tempat Anda menyimpan uang.</p></div><button className="fund-button primary" onClick={openCreate}><Plus size={16} />Tambah lokasi dana</button></div><section className="fund-summary"><div className="fund-summary-icon"><WalletCards size={20} /></div><div><span>Total saldo tersedia</span><strong>{currency.format(totalBalance)}</strong></div><small>{locations.length} lokasi aktif</small></section><div className="fund-toolbar"><div className="fund-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari lokasi dana…" aria-label="Cari lokasi dana" /></div>{search && <span>{filteredLocations.length} hasil</span>}</div>{search && !filteredLocations.length ? <div className="fund-empty"><span className="fund-empty-icon"><Search size={22} /></span><strong>Lokasi dana tidak ditemukan</strong><p>Tidak ada lokasi yang cocok dengan “{search}”.</p></div> : <FundLocationList locations={filteredLocations} onEdit={openEdit} onArchive={setArchiveTarget} />}{notice && <div className="fund-toast" role="status">{notice}</div>}{dialogOpen && <FundLocationDialog location={dialogLocation} error={formError} isSubmitting={saveMutation.isPending} onClose={() => { if (!saveMutation.isPending) setDialogOpen(false) }} onSubmit={submit} />}{archiveTarget && <FundLocationConfirmDialog location={archiveTarget} isSubmitting={archiveMutation.isPending} onClose={() => { if (!archiveMutation.isPending) setArchiveTarget(null) }} onConfirm={() => archiveMutation.mutate(archiveTarget.id)} />}</div>
}

function FundLocationsLoading() { return <div className="fund-page"><div className="fund-heading"><div><div className="fund-loading-line short" /><div className="fund-loading-line title" /><div className="fund-loading-line" /></div><div className="fund-loading-button" /></div><div className="fund-loading-summary" /><div className="fund-loading-grid">{[1, 2, 3].map((item) => <div key={item} />)}</div></div> }
