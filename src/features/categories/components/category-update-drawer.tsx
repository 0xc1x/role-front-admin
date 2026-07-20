import type { CategoryDto } from "@0xc1x/role-commons";
import { Button } from "@/components/ui/button";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
} from "@/components/ui/drawer";
import { CategoryForm } from "../forms/category.form";

export interface CategoryUpdateDrawerProps {
	category: CategoryDto;
	isOpen: boolean;
	onClose: () => void;
}

export function CategoryUpdateDrawer({
	category,
	isOpen,
	onClose,
}: CategoryUpdateDrawerProps) {
	const FORM_ID = "update-category-drawer-form";

	return (
		<Drawer
			open={isOpen}
			onOpenChange={(open) => !open && onClose()}
			swipeDirection="right"
		>
			<DrawerContent>
				<DrawerHeader>
					<DrawerTitle>Categoría</DrawerTitle>
					<DrawerDescription>
						Actualiza una categoría existente
					</DrawerDescription>
				</DrawerHeader>

				<div className="p-4 space-y-4 overflow-y-auto max-h-[70vh]">
					<CategoryForm
						formId={FORM_ID}
						category={category}
						onSuccess={onClose}
					/>
				</div>

				<DrawerFooter>
					<Button type="submit" form={FORM_ID}>
						Actualizar
					</Button>
					<DrawerClose>
						<Button variant="outline" className="w-full">
							Cancelar
						</Button>
					</DrawerClose>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
}
