import { Button } from '@/components/ui/button';
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from '@/components/ui/drawer';
import { CategoryForm } from '../forms/category.form';
import type { Category } from '../tables/categories.columns';


export interface CategoryProps {
    /** Archivo actualmente seleccionado, o null si no hay ninguno. */
    category: Category;
    isOpen: boolean;
    onClose: () => void;
}
export function UpdateCategoryDrawler({
    category,
    isOpen,
    onClose,
}: CategoryProps) {
    const FORM_ID = 'create-category-drawer-form';

    return (
        <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} swipeDirection="right">
            <DrawerContent>
                <DrawerHeader>
                    <DrawerTitle>Categoría</DrawerTitle>
                    <DrawerDescription>Actualiza una categoría existente</DrawerDescription>
                </DrawerHeader>

                {/* Zona del Formulario con scroll independiente controlado */}
                <div className="p-4 space-y-4 overflow-y-auto max-h-[70vh]">
                    <CategoryForm
                        formId={FORM_ID}
                        category={category}
                        onSuccess={onClose}
                    />
                </div>

                <DrawerFooter>
                    {/* El botón ejecuta el submit vinculándose al id del formulario */}
                    <Button type="submit" form={FORM_ID}>
                        Actulizar
                    </Button>
                    <DrawerClose>
                        <Button variant="outline" className="w-full">Cancel</Button>
                    </DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}