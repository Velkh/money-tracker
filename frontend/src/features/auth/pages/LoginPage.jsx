import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import AuthLayout from './AuthLayout'
import { getProfile, login } from '../services/authService'
import useAuth from '../../../hooks/useAuth'

const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Email wajib diisi').email('Masukkan email yang valid'),
  password: z.string().min(1, 'Password wajib diisi'),
})

function Field({ label, error, ...props }) {
  return <label className="field">{label}<input {...props} aria-invalid={Boolean(error)} />{error && <span className="field-error">{error}</span>}</label>
}

export default function LoginPage() {
  const navigate = useNavigate(); const location = useLocation(); const { setSession, isAuthenticated } = useAuth(); const [showPassword, setShowPassword] = useState(false); const [serverError, setServerError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(loginSchema), defaultValues: { identifier: '', password: '' } })
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  async function submit(values) { setServerError(''); try { const data = await login(values); setSession(data); try { const profile = await getProfile(); setSession({ ...data, profile }) } catch { /* Login response already contains the user data needed by the app. */ } navigate(location.state?.from?.pathname || '/dashboard', { replace: true }) } catch (error) { setServerError(error.response?.data?.message || 'Tidak dapat masuk. Periksa kembali email dan password Anda.') } }
  return <AuthLayout eyebrow="SELAMAT DATANG" title="Selamat datang kembali" description="Masuk untuk melihat ringkasan keuangan Anda." footer="Belum punya akun?" alternate={<Link to="/register">Buat akun</Link>}><form onSubmit={handleSubmit(submit)} noValidate>{location.state?.registrationSuccess && <p className="form-note success">Akun berhasil dibuat. Silakan masuk.</p>}<Field label="Email" type="email" placeholder="budi@example.com" autoComplete="email" error={errors.identifier?.message} {...register('identifier')} /><label className="field">Password<div className="password-control"><input type={showPassword ? 'text' : 'password'} placeholder="Password Anda" autoComplete="current-password" aria-invalid={Boolean(errors.password)} {...register('password')} /><button type="button" onClick={() => setShowPassword((value) => !value)}>{showPassword ? 'Sembunyikan' : 'Tampilkan'}</button></div>{errors.password && <span className="field-error">{errors.password.message}</span>}</label>{serverError && <p className="form-note">{serverError}</p>}<button className="button primary full" disabled={isSubmitting}>{isSubmitting ? 'Memproses…' : 'Masuk'}</button></form></AuthLayout>
}
