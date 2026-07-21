import type { CategoryDto } from "@0xc1x/role-commons";
import type { Row } from "@tanstack/react-table";
import { Loader2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { useUpdateCategory } from "@/features/categories";

export function ActiveCell({ row }: { row: Row<CategoryDto> }) {
	const updateMutation = useUpdateCategory();
	const isActive = row.original.active;

	const handleToggle = (checked: boolean) => {
		updateMutation.mutate({
			id: row.original.id,
			body: { active: checked },
		});
	};

	return (
		<div className="flex items-center gap-2">
			<TooltipProvider delay={1000}>
				<Tooltip>
					<TooltipTrigger>
						<span className="inline-flex cursor-pointer items-center">
							<Switch
								checked={isActive}
								onCheckedChange={handleToggle}
								disabled={updateMutation.isPending}
								aria-label={`Categoría ${isActive ? "activa" : "inactiva"}`}
								className="data-checked:border-emerald-500 data-checked:bg-emerald-500 data-unchecked:border-red-500 data-unchecked:bg-red-500 dark:data-unchecked:border-red-600 dark:data-unchecked:bg-red-600"
							/>
						</span>
					</TooltipTrigger>
					<TooltipContent side="top" className="flex items-center gap-1.5 text-xs">
						<span
							className={`size-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-red-500"
								}`}
						/>
						{isActive ? "Categoría activa" : "Categoría inactiva"}
					</TooltipContent>
				</Tooltip>
			</TooltipProvider>

			<span className="flex size-3.5 shrink-0 items-center justify-center">
				<Loader2
					className={`size-3.5 animate-spin text-muted-foreground transition-opacity ${updateMutation.isPending ? "opacity-100" : "opacity-0"
						}`}
				/>
			</span>
		</div>
	);
}
