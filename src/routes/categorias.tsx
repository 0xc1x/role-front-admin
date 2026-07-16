import Layout from '#/components/layout.tsx';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/categorias')({
    component: RouteComponent,
})

function RouteComponent() {
    return <Layout >Hello "/categorias"!</Layout>
}
