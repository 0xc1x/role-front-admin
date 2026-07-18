import { useEffect } from 'react'
import { createFileRoute, Outlet, redirect, useNavigate } from '@tanstack/react-router'
import Layout from '@/components/layout.tsx'
import { getToken, clearAuth } from '@/lib/api/client'
import { useAuthUser } from '@/lib/api/hooks'
import { queryClient } from '@/router'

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
    return <p className="m-auto p-8 text-lg">Verifying...</p>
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
