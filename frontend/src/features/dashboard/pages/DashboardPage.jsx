import { FolderKanban, Receipt, WalletCards } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import SummaryCard from '../components/SummaryCard'
import ExpenseChart from '../components/ExpenseChart'
import RecentTransactions from '../components/RecentTransactions'
import { getDashboardData } from '../services/dashboardService'
import './dashboard.css'

const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

function DashboardSkeleton() { return <div className="dashboard-skeleton-grid"><div className="dashboard-skeleton wide" /><div className="dashboard-skeleton" /><div className="dashboard-skeleton" /><div className="dashboard-skeleton large" /><div className="dashboard-skeleton large" /></div> }

export default function DashboardPage() {
  const { data, isLoading, isError, error, refetch } = useQuery({ queryKey: ['dashboard'], queryFn: getDashboardData, staleTime: 60_000 })
  if (isLoading) return <DashboardSkeleton />
  if (isError) return <section className="dashboard-state"><strong>Dashboard tidak dapat dimuat</strong><span>{error?.response?.data?.message || error?.message || 'Terjadi kesalahan saat mengambil data.'}</span><button className="dashboard-retry" onClick={() => refetch()}>Coba lagi</button></section>

  const locations = data?.locations || []; const expenses = data?.expenses || []; const report = data?.report || { total_expenses: 0, total_transactions: 0, categories: [] }; const totalBalance = locations.reduce((sum, location) => sum + Number(location.initial_balance || 0), 0)
  return <div className="dashboard-page"><div className="dashboard-welcome"><div><p className="eyebrow">RINGKASAN KEUANGAN</p><h2>Selamat datang kembali</h2><p>Pantau kondisi keuangan Anda bulan ini.</p></div><span className="dashboard-period">{new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(new Date())}</span></div><section className="dashboard-summary-grid"><SummaryCard label="Total saldo" value={currency.format(totalBalance)} icon={WalletCards} hint="Dari seluruh lokasi dana" /><SummaryCard label="Pengeluaran bulan ini" value={currency.format(report.total_expenses)} icon={Receipt} tone="rose" hint="Berdasarkan laporan bulan ini" /><SummaryCard label="Transaksi bulan ini" value={report.total_transactions} icon={Receipt} tone="blue" hint="Total transaksi tercatat" /><SummaryCard label="Lokasi dana" value={locations.length} icon={FolderKanban} tone="sand" hint="Tempat uang tersimpan" /></section><section className="dashboard-chart-grid"><ExpenseChart categories={report.categories || []} /><section className="dashboard-panel dashboard-location-panel"><div className="dashboard-section-heading"><div><p className="eyebrow">ASET ANDA</p><h2>Lokasi dana</h2></div><span className="dashboard-count">{locations.length} lokasi</span></div>{locations.length ? <div className="dashboard-locations">{locations.slice(0, 5).map((location) => <div className="dashboard-location" key={location.id}><span className="dashboard-location-dot" /><div><strong>{location.name}</strong><small>Saldo saat ini</small></div><b>{currency.format(Number(location.initial_balance) || 0)}</b></div>)}</div> : <div className="dashboard-empty"><WalletCards size={22} /><strong>Belum ada lokasi dana</strong><span>Tambahkan lokasi dana untuk melihat saldo.</span></div>}</section></section><RecentTransactions expenses={expenses} /></div>
}
