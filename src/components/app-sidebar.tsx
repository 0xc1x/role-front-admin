import * as React from "react"
import {
    Mail,
    Megaphone,
    BadgeDollarSign,
    Settings2,
    ToggleLeft,
    LayoutList,
    BellRing,
    Projector,
    Info,
    DollarSign,
    Glasses,
    ChartArea,
} from "lucide-react"


import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar"
import { NavUser } from "./nav-user";
import { NavMain } from "./nav-main";
import { Skeleton } from "@/components/ui/skeleton";
import { NavProjects } from "./nav-proyects";
import { Logo } from "@/components/logo";
import { useAuthUser } from "@/features/auth";
import { ThemeToggle } from "@/components/theme-toggle";

const navMain = [
    {
        title: "Admin",
        icon: ChartArea,
        url: "/home",
    },
    {
        title: "Categorias",
        url: "/categorias",
        icon: LayoutList,
    },
    {
        title: "Banners",
        url: "#",
        icon: Projector,
    },
    {
        title: "Consejos",
        url: "#",
        icon: Info,
    },
    {
        title: "Notificaciones",
        url: "#",
        icon: BellRing,
        items: [
            {
                title: "Push",
                url: "#",
            },
            {
                title: "Whatsapp",
                url: "#",
            },
            {
                title: "Mail",
                url: "#",
            },
        ],
    },
    {
        title: "Correos",
        url: "#",
        icon: Mail,
        items: [
            {
                title: "Plantillas",
                url: "#",
            },
            {
                title: "Gestión de correos",
                url: "#",
            }
        ],
    },
    {
        title: "Soporte",
        url: "#",
        icon: Glasses,
    },
    {
        title: "Configuración",
        url: "#",
        icon: Settings2,
    },
]

const projects = [
    {
        name: "Feautures Flags",
        url: "#",
        icon: ToggleLeft,
    },
    {
        name: "Campañas de Marketing",
        url: "#",
        icon: Megaphone,
    },
    {
        name: "Anuncios",
        url: "#",
        icon: BadgeDollarSign,
    },
    {
        name: "Comisiones",
        url: "#",
        icon: DollarSign,
    },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const { data: user } = useAuthUser()

    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground [&_svg]:size-[unset]"
                        >
                            <Logo variant="icon" size={40} />
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <Logo
                                    variant="wordmark"
                                    className="h-5 w-auto text-sidebar-foreground"
                                />
                                <span className="truncate text-xs text-sidebar-foreground/80">Panel de administración</span>
                            </div>
                        </SidebarMenuButton>

                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={navMain} />
                <NavProjects projects={projects} />
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <div className="flex items-center justify-center p-2">
                            <ThemeToggle />
                        </div>
                    </SidebarMenuItem>
                </SidebarMenu>
                {user ? (
                    <NavUser
                        user={{
                            name: user.full_name ?? user.email ?? 'Admin',
                            email: user.email ?? '',
                            avatar: user.avatar_url ?? undefined,
                        }}
                    />
                ) : (
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <div className="flex items-center gap-3 px-3 py-2">
                                <Skeleton className="h-8 w-8 rounded-lg" />
                                <div className="grid flex-1 gap-1.5">
                                    <Skeleton className="h-4 w-24" />
                                    <Skeleton className="h-3 w-32" />
                                </div>
                                <Skeleton className="h-4 w-4" />
                            </div>
                        </SidebarMenuItem>
                    </SidebarMenu>
                )}
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
