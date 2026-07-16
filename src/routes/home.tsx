import Layout from '@/components/layout.tsx';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/home')({ component: HomePage })

function HomePage() {
  return (

    <Layout>
      <p>Content of the home page</p>
    </Layout>

  )
}
