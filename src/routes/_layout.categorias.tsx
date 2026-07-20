import { createFileRoute } from "@tanstack/react-router";
import { Skeleton } from "@/components/ui/skeleton";
import { useCategoriesList } from "@/features/categories";
import { CategoryDrawler } from "@/features/categories/components/category.drawler";
import { columns } from "@/features/categories/tables/categories.columns";
import { DataTable } from "@/features/categories/tables/categories.table";

export const Route = createFileRoute("/_layout/categorias")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{
				title: "Categorías | Role",
			},
			{
				name: "description",
				content:
					"Gestiona las categorías de tu plataforma desde el panel de administración Role",
			},
		],
	}),
});

function RouteComponent() {
	const { data, isLoading, isError, error } = useCategoriesList();

	if (isLoading) {
		return (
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
		);
	}

	if (isError) {
		return (
			<div className="px-6 py-4">
				<div className="flex flex-col items-center gap-4">
					<p className="text-destructive">
						{error instanceof Error
							? error.message
							: "Error al cargar categorías"}
					</p>
				</div>
			</div>
		);
	}

	const categories = data?.data ?? [];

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
				<DataTable columns={columns} data={categories} />
			</div>
		</div>
	);
}
