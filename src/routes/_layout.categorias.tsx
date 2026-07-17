import { Logo } from '#/components/logo.tsx';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout/categorias')({
  component: RouteComponent,
  head: () => ({
    meta: [
      {
        title: 'Categorías | Role',
      },
    ],
  }),
})

function RouteComponent() {
  return <span className="text-2xl font-bold">
    <Logo variant="icon" className="size-20" />   {/* ← más equilibrado */}
    <Logo variant="wordmark" className="size-20 bg-red-500" />   {/* ← más equilibrado */}

    Categorias</span>
}
