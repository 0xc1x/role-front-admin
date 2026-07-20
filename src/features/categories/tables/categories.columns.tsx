import type { CategoryDto } from "@0xc1x/role-commons";
import type { ColumnDef, Row } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { DataTableColumnHeader } from "@/components/data-table/header-columns";
import { ImageThumbnail } from "@/components/image-thumbnail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDeleteCategory } from "@/features/categories";
import { CategoryUpdateDrawer } from "../components/category-update-drawer";

function ActionCell({ row }: { row: Row<CategoryDto> }) {
	const [editingCategory, setEditingCategory] = useState<CategoryDto | null>(
		null,
	);
	const deleteMutation = useDeleteCategory();

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger>
					<Button variant="ghost" className="h-8 w-8 p-0">
						<span className="sr-only">Abrir menú</span>
						<MoreHorizontal className="h-4 w-4" />
					</Button>
				</DropdownMenuTrigger>

				<DropdownMenuContent align="end">
					<DropdownMenuGroup>
						<DropdownMenuLabel>Acciones</DropdownMenuLabel>
						<DropdownMenuItem
							onClick={() => navigator.clipboard.writeText(row.original.id)}
						>
							Copiar ID
						</DropdownMenuItem>
					</DropdownMenuGroup>
					<DropdownMenuSeparator />
					<DropdownMenuGroup>
						<DropdownMenuItem onClick={() => setEditingCategory(row.original)}>
							Actualizar Categoría
						</DropdownMenuItem>
						<DropdownMenuItem
							variant="destructive"
							onClick={() => {
								if (
									window.confirm(
										`¿Eliminar la categoría "${row.original.name}"?`,
									)
								) {
									deleteMutation.mutate(row.original.id);
								}
							}}
						>
							{deleteMutation.isPending
								? "Eliminando..."
								: "Eliminar categoría"}
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>

			{editingCategory && (
				<CategoryUpdateDrawer
					category={editingCategory}
					isOpen={true}
					onClose={() => setEditingCategory(null)}
				/>
			)}
		</>
	);
}

export const columns: ColumnDef<CategoryDto>[] = [
	// {
	// 	id: "select",
	// 	header: ({ table }) => (
	// 		<Checkbox
	// 			checked={
	// 				table.getIsAllPageRowsSelected() || table.getIsSomePageRowsSelected()
	// 			}
	// 			onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
	// 			aria-label="Select all"
	// 		/>
	// 	),
	// 	cell: ({ row }) => (
	// 		<Checkbox
	// 			checked={row.getIsSelected()}
	// 			onCheckedChange={(value) => row.toggleSelected(!!value)}
	// 			aria-label="Select row"
	// 		/>
	// 	),
	// 	enableSorting: false,
	// 	enableHiding: false,
	// },
	{
		accessorKey: "image_url",
		header: "Imagen",
		enableSorting: false,
		cell: ({ row }) => {
			const imageUrl = row.getValue("image_url") as string | null;
			const name = row.original.name;

			if (!imageUrl) {
				return (
					<span className="text-muted-foreground text-xs">Sin imagen</span>
				);
			}

			return <ImageThumbnail src={imageUrl} alt={name} />;
		},
	},
	{
		accessorKey: "name",
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title="Nombre" />
		),
		cell: ({ row }) => {
			const emoji = row.original.emoji;
			return (
				<div className="flex items-center gap-2 font-medium">
					{emoji && <span>{emoji}</span>}
					<span>{row.getValue("name")}</span>
				</div>
			);
		},
	},
	{
		accessorKey: "description",
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title="Descripción" />
		),
		cell: ({ row }) => (
			<span className="text-muted-foreground line-clamp-1">
				{row.getValue("description") ?? "—"}
			</span>
		),
	},
	{
		accessorKey: "slug",
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title="Slug" />
		),
		cell: ({ row }) => (
			<code className="text-xs bg-muted px-1.5 py-0.5 rounded">
				{row.getValue("slug")}
			</code>
		),
	},
	{
		accessorKey: "active",
		header: "Estado",
		cell: ({ row }) => {
			const isActive = row.getValue("active") as boolean;
			return (
				<Badge variant={isActive ? "default" : "destructive"}>
					{isActive ? "Activo" : "Inactivo"}
				</Badge>
			);
		},
	},
	{
		id: "actions",
		enableHiding: false,
		cell: ({ row }) => <ActionCell row={row} />,
	},
];
