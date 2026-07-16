import { createFileRoute } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { useState } from 'react'

export const Route = createFileRoute('/singup')({
    component: RouteComponent,
})

function RouteComponent() {
    // 1. Estado local para controlar el bloqueo por spam
    const [isCoolingDown, setIsCoolingDown] = useState(false)

    const form = useForm({
        defaultValues: {
            name: '',
            email: '',
            password: '',
        },
        onSubmit: async ({ value, formApi }) => {
            try {
                // const res = await fetch('/api/signup', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(value),
                // })
                await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulamos un retraso de 1 segundo
                throw new Error('Error al registrar')
                // if (!res.ok) {
                //     const data = await res.json().catch(() => null)
                //     throw new Error(data?.message ?? 'Error al registrar')
                // }
            } catch (e) {
                const message = e instanceof Error ? e.message : 'Error de conexion'

                // 1. Establecemos el error de envío (esto pone canSubmit en false)
                formApi.setErrorMap({ submit: message })

                // 2. Activamos el bloqueo temporal
                setIsCoolingDown(true)

                setTimeout(() => {
                    // 3. Quitamos el bloqueo del botón
                    setIsCoolingDown(false)

                    // 4. ¡EL PASO CLAVE! Limpiamos el error de envío para que canSubmit vuelva a ser true
                    formApi.setErrorMap({ submit: undefined })
                }, 5000)
            }
        }
    })

    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="w-1/4 p-8 mx-auto border border-gray-300 rounded-lg shadow-md">
                <h1 className="text-xl font-bold">Sign Up</h1>
                <form
                    className="flex flex-col gap-4 mt-8"
                    onSubmit={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        form.handleSubmit()
                    }}
                >
                    {/* --- Input de Name --- */}
                    <form.Field
                        name="name"
                        validators={{
                            onBlur: ({ value }) => !value ? 'Name is required' : undefined,
                        }}
                    >
                        {(field) => (
                            <div className="flex flex-col gap-1">
                                <input
                                    className="border p-2 rounded"
                                    type="text"
                                    placeholder="Name"
                                    value={field.state.value}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    onBlur={field.handleBlur}
                                />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="text-red-500 text-xs">{field.state.meta.errors[0]}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    {/* --- Input de Email --- */}
                    <form.Field
                        name="email"
                        validators={{
                            onBlur: ({ value }) => {
                                if (!value) return 'Email is required'
                                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
                                    return 'Invalid email'
                                return undefined
                            },
                        }}
                    >
                        {(field) => (
                            <div className="flex flex-col gap-1">
                                <input
                                    className="border p-2 rounded"
                                    type="email"
                                    placeholder="Email"
                                    value={field.state.value}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    onBlur={field.handleBlur}
                                />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="text-red-500 text-xs">{field.state.meta.errors[0]}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    {/* --- Input de Password --- */}
                    <form.Field
                        name="password"
                        validators={{
                            onBlur: ({ value }) => {
                                if (!value) return 'Password is required'
                                if (value.length < 8)
                                    return 'Password must be at least 8 characters'
                                return undefined
                            },
                        }}
                    >
                        {(field) => (
                            <div className="flex flex-col gap-1">
                                <input
                                    className="border p-2 rounded"
                                    type="password"
                                    placeholder="Password"
                                    value={field.state.value}
                                    onChange={(e) => field.handleChange(e.target.value)}
                                    onBlur={field.handleBlur}
                                />
                                {field.state.meta.errors.length > 0 && (
                                    <p className="text-red-500 text-xs">{field.state.meta.errors[0]}</p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    {/* --- Suscripción del estado para el botón --- */}
                    <form.Subscribe
                        selector={(state) => [state.canSubmit, state.isSubmitting, state.errorMap]}
                    >
                        {([canSubmit, isSubmitting, errorMap]) => (
                            <>
                                {errorMap.submit && (
                                    <p className="text-red-500 text-sm">
                                        {/* En TanStack Form v0, errorMap.submit puede ser un string o un objeto error */}
                                        {typeof errorMap.submit === 'string'
                                            ? errorMap.submit
                                            : (errorMap.submit as any)?.message}
                                    </p>
                                )}
                                <button
                                    className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600 disabled:opacity-50"
                                    type="submit"
                                    // 3. Deshabilitamos si está enviando, si hay errores de validación, o si está en tiempo de espera
                                    disabled={!canSubmit || isSubmitting || isCoolingDown}
                                >
                                    {isSubmitting
                                        ? 'Signing up...'
                                        : isCoolingDown
                                            ? 'Please wait...'
                                            : 'Sign Up'}
                                </button>
                            </>
                        )}
                    </form.Subscribe>
                </form>
            </div>
        </div>
    )
}