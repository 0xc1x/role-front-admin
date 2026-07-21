import type { ColumnDef } from "@tanstack/react-table";
import type { CategoryDto } from "@0xc1x/role-commons";
import { DataTableColumnHeader } from "@/components/data-table/header-columns";
import { ActiveCell } from "./cells/active-cell";
import { ImageCell } from "./cells/image-cell";
import { ActionCell } from "./cells/action-cell";

export const columns: ColumnDef<CategoryDto>[] = [
	{
		accessorKey: "image_url",
		header: "Imagen",
		enableSorting: false,
		cell: ({ row }) => <ImageCell row={row} />,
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
		cell: ({ row }) => <ActiveCell row={row} />,
	},
	{
		id: "actions",
		header: "Acciones",
		enableHiding: false,
		cell: ({ row }) => <ActionCell row={row} />,
	},
];
