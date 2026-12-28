import { Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import CategoryConfirmDialog from '../components/CategoryConfirmDialog'
import CategoryDialog from '../components/CategoryDialog'
import CategoryList from '../components/CategoryList'
import { archiveCategory, createCategory, getCategories, updateCategory } from '../services/categoryService'
import './categories.css'

function apiMessage(error, fallback) { return error?.response?.data?.message || error?.message || fallback }

export default function CategoriesPage() {
  const queryClient = useQueryClient(); const [search, setSearch] = useState(''); const [dialogCategory, setDialogCategory] = useState(null); const [dialogOpen, setDialogOpen] = useState(false); const [archiveTarget, setArchiveTarget] = useState(null); const [notice, setNotice] = useState(null); const [formError, setFormError] = useState('')
  const categoriesQuery = useQuery({ queryKey: ['categories'], queryFn: getCategories, staleTime: 60_000 })
  const refreshCategories = () => queryClient.invalidateQueries({ queryKey: ['categories'] })
  const saveMutation = useMutation({ mutationFn: ({ id, values }) => id ? updateCategory(id, values) : createCategory(values), onSuccess: (_, variables) => { refreshCategories(); setDialogOpen(false); setFormError(''); setNotice(variables.id ? 'Kategori berhasil diperbarui.' : 'Kategori berhasil ditambahkan.') }, onError: (error) => setFormError(apiMessage(error, 'Kategori tidak dapat disimpan.')) })
  const archiveMutation = useMutation({ mutationFn: archiveCategory, onSuccess: () => { refreshCategories(); setArchiveTarget(null); setNotice('Kategori berhasil diarsipkan.') }, onError: (error) => { setArchiveTarget(null); setNotice(apiMessage(error, 'Kategori tidak dapat diarsipkan.')) } })
  const categories = useMemo(() => categoriesQuery.data || [], [categoriesQuery.data])
  const filteredCategories = useMemo(() => { const term = search.trim().toLowerCase(); return term ? categories.filter((category) => category.name.toLowerCase().includes(term)) : categories }, [categories, search])
  function openCreate() { setDialogCategory(null); setFormError(''); setDialogOpen(true) }
  function openEdit(category) { setDialogCategory(category); setFormError(''); setDialogOpen(true) }
  function submit(values) { saveMutation.mutate({ id: dialogCategory?.id, values: { name: values.name.trim() } }) }
  if (categoriesQuery.isLoading) return <CategoriesLoading />
  if (categoriesQuery.isError) return <section className="category-state"><strong>Kategori tidak dapat dimuat</strong><span>{apiMessage(categoriesQuery.error, 'Terjadi kesalahan saat mengambil kategori.')}</span><button className="category-button primary" onClick={() => categoriesQuery.refetch()}>Coba lagi</button></section>
  return <div className="categories-page"><div className="categories-heading"><div><p className="eyebrow">ORGANISASI KEUANGAN</p><h2>Kategori</h2><p>Kelola kategori untuk membuat pengeluaran lebih mudah dipahami.</p></div><button className="category-button primary" onClick={openCreate}><Plus size={16} />Tambah kategori</button></div><div className="categories-toolbar"><div className="category-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari kategori…" aria-label="Cari kategori" /></div><span>{categories.length} kategori aktif</span></div>{search && !filteredCategories.length ? <div className="category-empty"><span className="category-empty-icon"><Search size={22} /></span><strong>Kategori tidak ditemukan</strong><p>Tidak ada kategori yang cocok dengan “{search}”.</p></div> : <CategoryList categories={filteredCategories} onEdit={openEdit} onArchive={setArchiveTarget} />}{notice && <div className="category-toast" role="status">{notice}</div>}{dialogOpen && <CategoryDialog category={dialogCategory} error={formError} isSubmitting={saveMutation.isPending} onClose={() => { if (!saveMutation.isPending) setDialogOpen(false) }} onSubmit={submit} />}{archiveTarget && <CategoryConfirmDialog category={archiveTarget} isSubmitting={archiveMutation.isPending} onClose={() => { if (!archiveMutation.isPending) setArchiveTarget(null) }} onConfirm={() => archiveMutation.mutate(archiveTarget.id)} />}</div>
}

function CategoriesLoading() { return <div className="categories-page"><div className="categories-heading"><div><div className="category-loading-line short" /><div className="category-loading-line title" /><div className="category-loading-line" /></div><div className="category-loading-button" /></div><div className="category-loading-table">{[1, 2, 3, 4].map((item) => <div className="category-loading-row" key={item}><span /><span /><span /></div>)}</div></div> }
