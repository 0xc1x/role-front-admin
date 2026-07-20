import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger
} from '@/components/ui/drawer';
import { CategoryForm } from '../forms/category.form';

export function CategoryDrawler() {
    const [isOpen, setIsOpen] = useState(false);
    const FORM_ID = 'create-category-drawer-form';

    return (
        <Drawer open={isOpen} onOpenChange={setIsOpen} swipeDirection="right">
            <DrawerTrigger
                render={<Button variant="ghost" className="shadow-sm" />}
            >
                Crear Categoría
            </DrawerTrigger>

            <DrawerContent>
                <DrawerHeader>
                    <DrawerTitle>Categoría</DrawerTitle>
                    <DrawerDescription>Crear una nueva categoría</DrawerDescription>
                </DrawerHeader>

                {/* Zona del Formulario con scroll independiente controlado */}
                <div className="p-4 space-y-4 overflow-y-auto max-h-[70vh]">
                    <CategoryForm
                        formId={FORM_ID}
                        onSuccess={() => setIsOpen(false)}
                    />
                </div>

                <DrawerFooter>
                    {/* El botón ejecuta el submit vinculándose al id del formulario */}
                    <Button type="submit" form={FORM_ID}>
                        Crear
                    </Button>
                    <DrawerClose>
                        <Button variant="outline" className="w-full">Cancel</Button>
                    </DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}