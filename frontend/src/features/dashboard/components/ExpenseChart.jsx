import { Cell, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const colors = ['#216047', '#b8794f', '#6177ad', '#a5a65f', '#9b6a91', '#5d9c9c']
const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })

export default function ExpenseChart({ categories }) {
  const data = categories.map((item) => ({ name: item.category_name || 'Tanpa kategori', total: Number(item.total) || 0 }))
  return <div className="dashboard-chart-card"><div className="dashboard-card-heading"><div><p className="eyebrow">ANALITIK BULAN INI</p><h2>Pengeluaran per kategori</h2></div></div>{data.length ? <div className="dashboard-chart"><ResponsiveContainer width="100%" height={265}><BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}><CartesianGrid vertical={false} stroke="#edf0ec" /><XAxis dataKey="name" tick={{ fill: '#89958e', fontSize: 10 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: '#89958e', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(value) => `${Math.round(value / 1000)}k`} /><Tooltip formatter={(value) => currency.format(value)} contentStyle={{ border: '1px solid #e4e9e4', borderRadius: 8, fontSize: 12 }} cursor={{ fill: '#f4f7f4' }} /><Bar dataKey="total" radius={[5, 5, 0, 0]}>{data.map((item, index) => <Cell fill={colors[index % colors.length]} key={`${item.name}-${index}`} />)}</Bar></BarChart></ResponsiveContainer></div> : <div className="dashboard-chart-empty"><strong>Belum ada pengeluaran bulan ini</strong><span>Grafik akan terisi setelah ada transaksi.</span></div>}</div>
}
