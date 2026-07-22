import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authService } from '@/services/auth.service'
import { useAuthStore } from '@/stores/authStore'
import type { LoginRequest, RegisterRequest } from '@/types'

export function useLogin() {
  const navigate = useNavigate()
  const { setUser, setTokens } = useAuthStore()

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (response) => {
      const auth = response.data
      setUser(auth.user)
      setTokens({ accessToken: auth.token, refreshToken: auth.refreshToken })
      localStorage.setItem('auth_tokens', JSON.stringify({ accessToken: auth.token, refreshToken: auth.refreshToken }))
      navigate('/dashboard', { replace: true })
    },
  })
}

export function useRegister() {
  const navigate = useNavigate()
  const { setUser, setTokens } = useAuthStore()

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (response) => {
      const auth = response.data
      setUser(auth.user)
      setTokens({ accessToken: auth.token, refreshToken: auth.refreshToken })
      localStorage.setItem('auth_tokens', JSON.stringify({ accessToken: auth.token, refreshToken: auth.refreshToken }))
      navigate('/dashboard', { replace: true })
    },
  })
}

export function useLogout() {
  const navigate = useNavigate()
  const logout = useAuthStore((state) => state.logout)

  return () => {
    localStorage.removeItem('auth_tokens')
    logout()
    navigate('/login', { replace: true })
  }
}
