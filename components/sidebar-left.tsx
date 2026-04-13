import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronRight, Clock, Database, HomeIcon, LogOut, Users, type LucideIcon } from "lucide-react"

interface SidebarLeftProps extends React.ComponentProps<typeof Sidebar> {
  onMenuClick: (component: string) => void
}
const BASE_PATH = "/admin"

export default function SidebarLeft({ onMenuClick, ...props }: SidebarLeftProps) {
  const pathname = usePathname().replace("/", "")

  const navMain = [
    { title: "Home", url: "", icon: HomeIcon },
    {
      title: "SMED",
      url: "qco",
      icon: Clock,
      items: [{ title: "Configuration", url: "qco/config" }],
    },
    {
        title: "Master Data",
        url: "master-data",
        icon: Database,
        items: [
          { title: "COOIS", url: "master-data/coois" },
          { title: "Routing", url: "master-data/routing" },
        ],
    },
    {
      title: "Users",
      url: "users",
      icon: Users,
      items: [{ title: "Roles", url: "users/roles" }],
    },
  ]

  const navSecondary = [
    { title: "Logout", url: "login", icon: LogOut }
  ]

  return (
    <Sidebar className="border-r-0" {...props} collapsible="icon">
      <SidebarHeader>
        <Link
          className="ml-2 flex items-center justify-start gap-2 rounded-md bg-sidebar-primary px-2 py-1.5 text-sidebar-primary-foreground"
          href="/"
        >
          <Image
            src={`${BASE_PATH}/android-chrome-192x192.png`}
            alt="IoT App"
            width={32}
            height={32}
            className="size-8 object-contain"
          />
          <span className="truncate font-semibold">IoT App</span>
        </Link>
        <NavMain items={navMain} pathname={pathname} />
      </SidebarHeader>
      <SidebarContent>
        <NavSecondary items={navSecondary} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}

function NavMain({
  items,
  pathname,
}: {
  items: {
    title: string
    url: string
    icon: LucideIcon
    items?: { title: string; url: string }[]
  }[]
  pathname: string
}) {
  return (
    <SidebarMenu>
      {items.map((item) => {
        const isItemActive = pathname === item.url || pathname.startsWith(`${item.url}/`)
        return (
          <SidebarMenuItem key={item.title}>
            {item.items?.length ? (
              <Collapsible defaultOpen={pathname.includes(`${item.url}`)} className="group/collapsible">
                <CollapsibleTrigger asChild>
                  <Link href={`/${item.url}`}>
                    <SidebarMenuButton tooltip={item.title} isActive={isItemActive}>
                      <item.icon />
                      <span>{item.title}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </Link>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.items.map((subItem) => {
                      const isSubActive =
                        pathname === subItem.url || pathname.startsWith(`${subItem.url}/`)
                      return (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild isActive={isSubActive}>
                            <Link href={`/${subItem.url}`}>{subItem.title}</Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      )
                    })}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <SidebarMenuButton asChild tooltip={item.title} isActive={isItemActive}>
                <Link href={`/${item.url}`}>
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            )}
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

function NavSecondary({
  items,
}: {
  items: { title: string; url: string; icon: LucideIcon }[]
}) {
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild tooltip={item.title}>
                <Link href={`/${item.url}`}>
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
