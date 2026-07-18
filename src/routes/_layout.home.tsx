import { createFileRoute } from '@tanstack/react-router'
import { useAuthUser } from '@/lib/api/hooks'

export const Route = createFileRoute('/_layout/home')({
  component: HomePage,
  head: () => ({
    meta: [
      {
        title: 'Inicio | Role',
      },
    ],
  }),
})

function HomePage() {
  const { data: user, isLoading } = useAuthUser()

  if (isLoading) {
    return <p className="p-8 text-lg">Cargando...</p>
  }

  return (
    <div className="w-full p-8 space-y-6 bg-red-50 rounded-lg">
      <h1 className="text-4xl font-bold">
        Bienvenido, {user?.full_name ?? user?.email ?? 'Admin'}
      </h1>
      <p className="text-lg text-muted-foreground">
        Panel de administración de Role
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="rounded-lg border p-6 space-y-2">
          <h2 className="text-xl font-semibold">Ofertas</h2>
          <p className="text-3xl font-bold">--</p>
          <p className="text-sm text-muted-foreground">Ofertas activas</p>
        </div>

        <div className="rounded-lg border p-6 space-y-2">
          <h2 className="text-xl font-semibold">Pedidos</h2>
          <p className="text-3xl font-bold">--</p>
          <p className="text-sm text-muted-foreground">Total de pedidos</p>
        </div>

        <div className="rounded-lg border p-6 space-y-2">
          <h2 className="text-xl font-semibold">Usuarios</h2>
          <p className="text-3xl font-bold">--</p>
          <p className="text-sm text-muted-foreground">Usuarios registrados</p>
        </div>
      </div>
    </div>
  )
}
