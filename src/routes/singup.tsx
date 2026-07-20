import { createFileRoute } from '@tanstack/react-router'
import { SignupForm } from '@/features/auth/forms/signup.form';
import { redirectIfAuthenticated } from '@/features/auth/utils/guards';

export const Route = createFileRoute('/singup')({
    beforeLoad: redirectIfAuthenticated,
    component: RouteComponent,
    head: () => ({
        meta: [
            {
                title: 'Registrarse | Role',
            },
            {
                name: 'description',
                content: 'Crea tu cuenta en Role para gestionar el panel de administración',
            },
        ],
    }),
})

function RouteComponent() {
    return (
        <div className="flex justify-center items-center min-h-screen">
            <SignupForm />
        </div>
    )
}
