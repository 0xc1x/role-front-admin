import { useQueryClient } from '@tanstack/react-query'
import { logout as apiLogout } from '@/lib/api'

export function useLogout() {
  const queryClient = useQueryClient()
  return () => {
    apiLogout()
    queryClient.clear()
    if (typeof window !== 'undefined') {
      window.location.href = '/login'
    }
  }
}
