import { useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import AuthContext from './authContext'

const SESSION_KEY = 'keuangan_session'

function readSession() {
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null') } catch { return null }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession)
  const queryClient = useQueryClient()

  useEffect(() => {
    const handleUnauthorized = () => { sessionStorage.removeItem(SESSION_KEY); sessionStorage.removeItem('keuangan_token'); queryClient.clear(); setSession(null) }
    window.addEventListener('keuangan:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('keuangan:unauthorized', handleUnauthorized)
  }, [queryClient])

  const value = useMemo(() => ({
    session,
    isAuthenticated: Boolean(session?.token),
    setSession: (nextSession) => { sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession)); sessionStorage.setItem('keuangan_token', nextSession.token); setSession(nextSession) },
    logout: () => { sessionStorage.removeItem(SESSION_KEY); sessionStorage.removeItem('keuangan_token'); queryClient.clear(); setSession(null) },
  }), [queryClient, session])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

