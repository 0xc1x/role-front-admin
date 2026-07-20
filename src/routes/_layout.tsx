import { useEffect } from 'react'
import { createFileRoute, Outlet, redirect, useNavigate } from '@tanstack/react-router'
import Layout from '@/components/layout.tsx'
import { getToken, clearAuth } from '@/lib/api/client'
import { useAuthUser } from '@/features/auth'
import { Skeleton } from '@/components/ui/skeleton'
import { getQueryClient } from '@/config/query-client'

const queryClient = getQueryClient()

export const Route = createFileRoute('/_layout')({
  beforeLoad: () => {
    if (typeof window === 'undefined') return
    const token = getToken()
    if (!token) {
      throw redirect({ to: '/login' })
    }
    const user = queryClient.getQueryData(['auth', 'me']) as { role?: string } | undefined
    if (user && user.role !== 'admin') {
      clearAuth()
      queryClient.clear()
      throw redirect({ to: '/login' })
    }
  },
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: 'Role Admin' },
      { name: 'description', content: 'Panel de administración Role' },
    ],
  }),
})

function RouteComponent() {
  const { data: user, isLoading, isError } = useAuthUser()
  const navigate = useNavigate()

  useEffect(() => {
    if (isError) {
      clearAuth()
      queryClient.clear()
      navigate({ to: '/login' })
      return
    }
    if (!isLoading && user && user.role !== 'admin') {
      clearAuth()
      queryClient.clear()
      navigate({ to: '/login' })
    }
  }, [user, isLoading, isError, navigate])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <Skeleton className="h-12 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
    )
  }

  if (isError || !user || user.role !== 'admin') {
    return null
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  )
}
