import { Sidebar, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { UserSetting } from "./user-setting"

interface PageHeaderProps extends React.ComponentProps<typeof Sidebar> {
  onMenuClick: (component: string) => void
  currentPage: string
}

export default function PageHeader({ onMenuClick }: PageHeaderProps) {
  const pathname = usePathname()
  const currentPage = pathname?.split("/")[1]
  const currentSubPage = pathname?.split("/")[2]
  const currentSubSubPage = pathname?.split("/")[3]

  const createBreadcrumbLink = (path: string, label: string, isPage = false) => {
    const Component = isPage ? BreadcrumbPage : BreadcrumbLink
    return (
      <Component asChild>
        <Link
          href={`/${path}`}
          onClick={(e) => {
            if (!e.ctrlKey && !e.metaKey && e.button === 0) {
              e.preventDefault()
              onMenuClick(path)
            }
          }}
        >
          {label}
        </Link>
      </Component>
    )
  }

  return (
    <header className="flex h-12 shrink-0 items-center gap-2 border-b px-2">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <Breadcrumb>
        <BreadcrumbList>
          {currentPage === "" && (
            <BreadcrumbItem>{createBreadcrumbLink("", "Home", true)}</BreadcrumbItem>
          )}

          {currentPage === "qco" && !currentSubPage && (
            <>
              <BreadcrumbItem>{createBreadcrumbLink("", "Home")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("qco", "SMED", true)}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("qco/config", "Configuration")}</BreadcrumbItem>
            </>
          )}

          {currentPage === "qco" && currentSubPage === "config" && (
            <>
              <BreadcrumbItem>{createBreadcrumbLink("", "Home")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("qco", "SMED")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("qco/config", "Configuration", true)}</BreadcrumbItem>
            </>
          )}

          {currentPage === "master-data" && !currentSubPage && (
            <>
              <BreadcrumbItem>{createBreadcrumbLink("", "Home")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data", "Master Data", true)}</BreadcrumbItem>
            </>
          )}

          {currentPage === "master-data" && currentSubPage === "coois" && !currentSubSubPage && (
            <>
              <BreadcrumbItem>{createBreadcrumbLink("", "Home")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data", "Master Data")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data/coois", "COOIS", true)}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data/coois/data", "COOIS Data")}</BreadcrumbItem>
            </>
          )}

          {currentPage === "master-data" && currentSubPage === "coois" && currentSubSubPage === "data" && (
            <>
              <BreadcrumbItem>{createBreadcrumbLink("", "Home")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data", "Master Data")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data/coois", "COOIS")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data/coois/data", "COOIS Data", true)}</BreadcrumbItem>
            </>
          )}

          {currentPage === "master-data" && currentSubPage === "routing" && !currentSubSubPage && (
            <>
              <BreadcrumbItem>{createBreadcrumbLink("", "Home")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data", "Master Data")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data/routing", "Routing", true)}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data/routing/data", "Routing Data")}</BreadcrumbItem>
            </>
          )}

          {currentPage === "master-data" && currentSubPage === "routing" && currentSubSubPage === "data" && (
            <>
              <BreadcrumbItem>{createBreadcrumbLink("", "Home")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data", "Master Data")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data/routing", "Routing")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("master-data/routing/data", "Routing Data", true)}</BreadcrumbItem>
            </>
          )}

          {currentPage === "users" && !currentSubPage && (
            <>
              <BreadcrumbItem>{createBreadcrumbLink("", "Home")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("users", "Users", true)}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("users/roles", "Roles")}</BreadcrumbItem>
            </>
          )}

          {currentPage === "users" && currentSubPage === "roles" && (
            <>
              <BreadcrumbItem>{createBreadcrumbLink("", "Home")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("users", "Users")}</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>{createBreadcrumbLink("users/roles", "Roles", true)}</BreadcrumbItem>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>
      <div className="ml-auto">
        <UserSetting />
      </div>
    </header>
  )
}
