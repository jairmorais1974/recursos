"use client"

import * as React from "react"
import {
  LayoutDashboard,
  Wallet,
  FileText,
  Gavel,
  BrainCircuit,
  Settings,
  Database,
  Github,
  ExternalLink
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar"

const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Fontes de Recurso",
    url: "/fontes",
    icon: Wallet,
  },
  {
    title: "Processos (PAE)",
    url: "/processos",
    icon: FileText,
  },
  {
    title: "Pregões & Contratos",
    url: "/pregoes",
    icon: Gavel,
  },
  {
    title: "Análise IA",
    url: "/analise",
    icon: BrainCircuit,
  },
]

const adminItems = [
  {
    title: "Importação de Dados",
    url: "/importar",
    icon: Database,
  },
  {
    title: "Configurações",
    url: "/settings",
    icon: Settings,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r border-sidebar-border shadow-sm">
      <SidebarHeader className="p-6 border-b border-sidebar-border bg-primary/5">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg">
            <Wallet className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-headline font-bold text-sm text-primary leading-tight">SEAP</h2>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Transparência Financeira</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Menu Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title} className="py-5 px-4 rounded-xl transition-all hover:bg-primary/10">
                    <Link href={item.url} className="flex items-center gap-3">
                      <item.icon className={`h-5 w-5 ${pathname === item.url ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="px-4 text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Gestão</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title} className="py-5 px-4 rounded-xl transition-all hover:bg-primary/10">
                    <Link href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
           <SidebarGroupContent>
             <SidebarMenu>
               <SidebarMenuItem>
                 <SidebarMenuButton asChild className="py-5 px-4 rounded-xl transition-all bg-muted/50 hover:bg-muted text-muted-foreground" tooltip="Ver no GitHub">
                   <a href="https://github.com/jairmorais1974/recursos" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 w-full">
                     <div className="flex items-center gap-3">
                       <Github className="h-5 w-5" />
                       <span className="font-medium">Repositório</span>
                     </div>
                     <ExternalLink className="h-3 w-3 opacity-50" />
                   </a>
                 </SidebarMenuButton>
               </SidebarMenuItem>
             </SidebarMenu>
           </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="bg-muted/30 p-3 rounded-xl flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate">Gestor Financeiro</p>
            <p className="text-[10px] text-muted-foreground truncate">seap@pa.gov.br</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
