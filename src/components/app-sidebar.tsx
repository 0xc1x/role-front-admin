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
    RefreshCw,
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
import { NavProjects } from "./nav-proyects";

const data = {
    user: {
        name: "Administrador",
        email: "admin@role.com",
        avatar: "/avatars/shadcn.jpg",
    }, navMain: [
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
            isActive: true,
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
    ],
    projects: [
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
    ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                        >
                            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                                <RefreshCw className="size-4" />
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-medium">Role</span>
                                <span className="truncate text-xs">Panel de administración</span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain} />
                <NavProjects projects={data.projects} />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
