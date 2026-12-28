import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import AuthLayout from './AuthLayout'
import { register as registerUser } from '../services/authService'

const registerSchema = z.object({
  full_name: z.string().trim().min(1, 'Nama lengkap wajib diisi'),
  username: z.string().trim().min(1, 'Username wajib diisi').max(50, 'Username maksimal 50 karakter'),
  email: z.string().trim().email('Masukkan email yang valid'),
  password: z.string().min(8, 'Password minimal 8 karakter'),
  password_confirmation: z.string().min(1, 'Konfirmasi password wajib diisi'),
}).refine((values) => values.password === values.password_confirmation, { path: ['password_confirmation'], message: 'Konfirmasi password tidak sama' })

function Field({ label, error, ...props }) { return <label className="field">{label}<input {...props} aria-invalid={Boolean(error)} />{error && <span className="field-error">{error}</span>}</label> }

export default function RegisterPage() {
  const navigate = useNavigate(); const [serverError, setServerError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(registerSchema), defaultValues: { full_name: '', username: '', email: '', password: '', password_confirmation: '' } })
  async function submit(values) { setServerError(''); try { await registerUser({ full_name: values.full_name, user_id: values.username, email: values.email, password: values.password }); navigate('/login', { replace: true, state: { registrationSuccess: true } }) } catch (error) { setServerError(error.response?.data?.message || 'Registrasi gagal. Silakan coba lagi.') } }
  return <AuthLayout eyebrow="BUAT AKUN" title="Mulai kelola uang" description="Buat akun untuk menata keuangan Anda dengan lebih tenang." footer="Sudah punya akun?" alternate={<Link to="/login">Masuk</Link>}><form onSubmit={handleSubmit(submit)} noValidate><Field label="Nama lengkap" placeholder="Budi Santoso" autoComplete="name" error={errors.full_name?.message} {...register('full_name')} /><Field label="Username" placeholder="budi.santoso" autoComplete="username" error={errors.username?.message} {...register('username')} /><Field label="Email" type="email" placeholder="budi@example.com" autoComplete="email" error={errors.email?.message} {...register('email')} /><Field label="Password" type="password" placeholder="Minimal 8 karakter" autoComplete="new-password" error={errors.password?.message} {...register('password')} /><Field label="Konfirmasi password" type="password" placeholder="Ulangi password" autoComplete="new-password" error={errors.password_confirmation?.message} {...register('password_confirmation')} />{serverError && <p className="form-note">{serverError}</p>}<button className="button primary full" disabled={isSubmitting}>{isSubmitting ? 'Membuat akun…' : 'Buat akun'}</button></form></AuthLayout>
}
