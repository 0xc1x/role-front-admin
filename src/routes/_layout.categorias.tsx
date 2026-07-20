import { useQuery } from '@tanstack/react-query';
import { columns } from '@/features/categories/tables/categories.columns';
import type { Category } from '@/features/categories/tables/categories.columns';
import { DataTable } from '@/features/categories/tables/categories.table';
import { CategoryDrawler } from '@/features/categories/components/category.drawler';
import { Skeleton } from '@/components/ui/skeleton';
import { createFileRoute } from '@tanstack/react-router';
import { useCategoriesList } from '@/lib/api/hooks';

export const Route = createFileRoute('/_layout/categorias')({
  component: RouteComponent,
  head: () => ({
    meta: [
      {
        title: 'Categorías | Role',
      },
      {
        name: 'description',
        content: 'Gestiona las categorías de tu plataforma desde el panel de administración Role',
      },
    ],
  }),
})

function getData(): Promise<Category[]> {
  //const categories = useCategoriesList()
  //console.log(categories)
  return Promise.resolve([
    {
      id: "728ed52f",
      slug: "100,",
      name: "nombre",
      descripcion: "descripcion ficticia",
      emoji: "",
      image_url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
      is_active: false
    },
    {
      id: "728ed52f",
      slug: "250",
      name: "pending",
      descripcion: "ma@example.com",
      emoji: "💕",
      image_url: "",
      is_active: true
    },
  ])
}

function RouteComponent() {
  const { data, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: getData,
  })
  const categories = useCategoriesList()
  console.log("data")
  console.log(data)
  console.log("categories")
  console.log(categories.data.data)
  if (isLoading) return (
    <div className="px-6 py-4 space-y-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-10 w-32" />
      </div>
      <Skeleton className="h-6 w-24" />
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    </div>
  )

  return (
    <div className="px-6 py-4">
      <div className="flex items-center justify-between ">
        <header className="flex items-center">
          <h1 className="font-bold text-xl">Panel de Categorías</h1>
        </header>
        <div className="flex items-center">
          <CategoryDrawler />
        </div>
      </div>
      <div>
        <h2>Categorias</h2>
        <DataTable columns={columns} data={categories.data.data ?? []} />
      </div>
    </div>
  )
}