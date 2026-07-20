import { useTheme } from 'next-themes';
import { useForm } from '@tanstack/react-form';
import EmojiPicker, { Theme } from 'emoji-picker-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ImageField } from '@/components/image-field';
import type { Category } from '../tables/categories.columns';

interface CategoryFormProps {
    formId: string;
    onSuccess?: () => void;
    category?: Category
}

export function CategoryForm({ formId, onSuccess, category }: CategoryFormProps) {
    const { resolvedTheme } = useTheme();

    const form = useForm({
        defaultValues: {
            name: category?.name,
            description: category?.descripcion,
            slug: category?.slug,
            emoji: category?.emoji,
            image: (category?.image_url ?? null) as File | string | null,
        },
        onSubmit: async ({ value }) => {
            // Aquí manejarías la llamada a tu API o mutación.
            if (onSuccess) onSuccess();
        },
    });

    return (
        <form
            id={formId}
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                form.handleSubmit();
            }}
            className="space-y-4"
        >
            {/* Campo: Nombre */}
            <form.Field
                name="name"
                children={(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                    return (
                        <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Nombre</FieldLabel>
                            <Input
                                id={field.name}
                                name={field.name}
                                type="text"
                                placeholder="Nombre de la categoría"
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) => field.handleChange(e.target.value)}
                                aria-invalid={isInvalid}
                            />
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                        </Field>
                    );
                }}
            />

            {/* Campo: Descripción */}
            <form.Field
                name="description"
                children={(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                    return (
                        <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Descripción</FieldLabel>
                            <Input
                                id={field.name}
                                name={field.name}
                                type="text"
                                placeholder="Descripción de la categoría"
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) => field.handleChange(e.target.value)}
                                aria-invalid={isInvalid}
                            />
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                        </Field>
                    );
                }}
            />

            {/* Campo: Slug */}
            <form.Field
                name="slug"
                children={(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                    return (
                        <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Slug</FieldLabel>
                            <Input
                                id={field.name}
                                name={field.name}
                                type="text"
                                placeholder="slug-de-la-categoria"
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={(e) => field.handleChange(e.target.value)}
                                aria-invalid={isInvalid}
                            />
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                        </Field>
                    );
                }}
            />

            {/* Campo: Selector de Emoji */}
            <form.Field
                name="emoji"
                children={(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                    return (
                        <Field data-invalid={isInvalid}>
                            <FieldLabel>Emoji de la categoría</FieldLabel>
                            <div className="flex items-center gap-3">
                                <Popover>
                                    <PopoverTrigger
                                        render={
                                            <Button
                                                type="button"
                                                variant="outline"
                                                className="w-14 h-14 rounded-full text-2xl p-0 flex items-center justify-center leading-none select-none"
                                            />
                                        }
                                    >
                                        {field.state.value || '✨'}
                                    </PopoverTrigger>
                                    <PopoverContent className="p-0 border-none w-full" align="start">
                                        <EmojiPicker
                                            theme={resolvedTheme === 'dark' ? Theme.DARK : Theme.LIGHT}
                                            onEmojiClick={(emojiData) => {
                                                field.handleChange(emojiData.emoji);
                                            }}
                                            previewConfig={{ showPreview: false }}
                                            height={350}
                                        />
                                    </PopoverContent>
                                </Popover>
                                <span className="text-sm text-muted-foreground">
                                    Haz clic en el círculo para cambiar el emoji
                                </span>
                            </div>
                            {isInvalid && <FieldError errors={field.state.meta.errors} />}
                        </Field>
                    );
                }}
            />

            {/* Campo: Selector de Imagen */}
            <form.Field
                name="image"
                children={(field) => (
                    <ImageField
                        currentFile={field.state.value}
                        isInvalid={field.state.meta.isTouched && !field.state.meta.isValid}
                        errors={field.state.meta.errors}
                        onBlur={field.handleBlur}
                        onChange={(file) => field.handleChange(file)}
                    />
                )}
            />
        </form>
    );
}