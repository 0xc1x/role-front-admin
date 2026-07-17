import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import Layout from '@/components/layout.tsx'
import { getToken } from '@/lib/api/client'

export const Route = createFileRoute('/_layout')({
  beforeLoad: () => {
    const token = getToken()
    if (!token) {
      throw redirect({ to: '/login' })
    }
  },
  component: LayoutComponent,
})

function LayoutComponent() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  )
}
