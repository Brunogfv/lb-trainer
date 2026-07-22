import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { authService } from '@/services/auth.service'
import { LoadingOverlay } from '@/components/shared/LoadingOverlay'

interface AuthContextType {
  isAuthenticated: boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: true,
})

export function useAuthContext() {
  return useContext(AuthContext)
}

const PUBLIC_ROUTES = ['/login', '/register']

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, tokens, isAuthenticated, isLoading, setUser, setTokens, setLoading, logout } =
    useAuthStore()

  useEffect(() => {
    async function checkAuth() {
      const storedTokens = localStorage.getItem('auth_tokens')
      if (!storedTokens) {
        setLoading(false)
        if (!PUBLIC_ROUTES.includes(location.pathname)) {
          navigate('/login', { replace: true })
        }
        return
      }

      try {
        const parsedTokens = JSON.parse(storedTokens)
        setTokens(parsedTokens)
        const response = await authService.me()
        setUser(response.data)
      } catch {
        localStorage.removeItem('auth_tokens')
        logout()
        if (!PUBLIC_ROUTES.includes(location.pathname)) {
          navigate('/login', { replace: true })
        }
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !PUBLIC_ROUTES.includes(location.pathname)) {
      navigate('/login', { replace: true })
    }
    if (!isLoading && isAuthenticated && PUBLIC_ROUTES.includes(location.pathname)) {
      navigate('/dashboard', { replace: true })
    }
  }, [isLoading, isAuthenticated, location.pathname])

  if (isLoading) {
    return <LoadingOverlay />
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}
