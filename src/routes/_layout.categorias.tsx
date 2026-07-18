import { Button } from '@/components/ui/button';
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { createFileRoute } from '@tanstack/react-router';
import { useForm } from '@tanstack/react-form';
import { Input } from '@/components/ui/input.tsx';
import { Field, FieldError, FieldLabel } from '#/components/ui/field.tsx';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import EmojiPicker, { Theme } from 'emoji-picker-react';
import { useTheme } from 'next-themes';
import { UploadCloud, X } from 'lucide-react'; // Quitamos FileImage ya que mostraremos la imagen real

export const Route = createFileRoute('/_layout/categorias')({
  component: RouteComponent,
  head: () => ({
    meta: [
      {
        title: 'Categorías | Role',
      },
    ],
  }),
})

function RouteComponent() {
  const { resolvedTheme } = useTheme()
  const form = useForm({
    defaultValues: {
      name: '',
      description: '',
      slug: '',
      emoji: '🍔',
      image: null as File | null,
    },
    onSubmit: async ({ value }) => {
      console.log(value);
    },
  })

  // Función para formatear el tamaño del archivo
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <>
      <header className="h-16 flex items-center justify-between px-6 py-4 ">
        <h1 className="font-bold text-xl">Panel de Categorías</h1>

        <Drawer swipeDirection="right">
          <DrawerTrigger>
            <Button variant="ghost" className="shadow-sm">
              Crear Categoría
            </Button>
          </DrawerTrigger>

          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Categoría</DrawerTitle>
              <DrawerDescription>Crear una nueva categoría</DrawerDescription>
            </DrawerHeader>

            <div className="p-4 space-y-4 overflow-y-auto max-h-[70vh]">
              <form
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
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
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
                    )
                  }}
                />

                {/* Campo: Descripción */}
                <form.Field
                  name="description"
                  children={(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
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
                    )
                  }}
                />

                {/* Campo: Slug */}
                <form.Field
                  name="slug"
                  children={(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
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
                    )
                  }}
                />

                {/* Campo: Selector de Emoji */}
                <form.Field
                  name="emoji"
                  children={(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                    return (
                      <Field data-invalid={isInvalid}>
                        <FieldLabel>Emoji de la categoría</FieldLabel>
                        <div className="flex items-center gap-3">
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                type="button"
                                variant="outline"
                                className="w-14 h-14 rounded-full text-2xl p-0 flex items-center justify-center leading-none select-none"
                              >
                                {field.state.value || '✨'}
                              </Button>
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
                    )
                  }}
                />

                {/* Campo: Selector de Imagen (Attachment UI Mejorado) */}
                <form.Field
                  name="image"
                  children={(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                    const currentFile = field.state.value;

                    // Generamos una URL temporal para previsualizar la imagen seleccionada
                    const previewUrl = currentFile ? URL.createObjectURL(currentFile) : null;

                    return (
                      <Field data-invalid={isInvalid}>
                        <FieldLabel>Imagen de la Categoría</FieldLabel>

                        {!currentFile ? (
                          /* Estado vacío: Dropzone */
                          <div className="relative group flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-muted-foreground/20 rounded-lg hover:bg-muted/50 transition cursor-pointer">
                            <input
                              id="category-image-upload"
                              type="file"
                              accept="image/*"
                              className="absolute inset-0 opacity-0 cursor-pointer z-10"
                              onBlur={field.handleBlur}
                              onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                field.handleChange(file);
                              }}
                            />
                            <div className="flex flex-col items-center justify-center p-4 text-center">
                              <UploadCloud className="h-8 w-8 text-muted-foreground group-hover:text-primary transition mb-2" />
                              <p className="text-sm font-medium text-foreground">
                                Selecciona o arrastra una imagen
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                PNG, JPG o WEBP hasta 5MB
                              </p>
                            </div>
                          </div>
                        ) : (
                          /* Estado Activo: Previsualización de la imagen */
                          <div className="flex items-center gap-4 p-3 border border-border bg-card rounded-lg shadow-sm">
                            {/* Contenedor de la miniatura de la imagen */}
                            <div className="relative h-16 w-16 rounded-md overflow-hidden bg-muted flex-shrink-0 border border-border">
                              {previewUrl && (
                                <img
                                  src={previewUrl}
                                  alt="Vista previa"
                                  className="object-cover w-full h-full"
                                />
                              )}
                            </div>

                            <div className="flex flex-col flex-1 min-w-0">
                              <p className="text-sm font-medium truncate text-foreground pr-2">
                                {currentFile.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {formatFileSize(currentFile.size)}
                              </p>
                            </div>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="flex-shrink-0 h-8 w-8 text-muted-foreground hover:text-destructive rounded-full"
                              onClick={() => field.handleChange(null)}
                            >
                              <X className="h-4 w-4" />
                              <span className="sr-only">Eliminar archivo</span>
                            </Button>
                          </div>
                        )}

                        {isInvalid && <FieldError errors={field.state.meta.errors} />}
                      </Field>
                    )
                  }}
                />
              </form>
            </div>

            <DrawerFooter>
              <Button onClick={() => form.handleSubmit()}>Crear</Button>
              <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </header>
    </>
  )
}