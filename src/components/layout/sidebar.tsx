import { routes } from "@/routes/route";
import { getSidebarRoutes } from "@/lib/get-sidebar";
import { Link, useLocation } from "react-router-dom";
import logoLight from "@/assets/icons/logo.svg";
import logoDark from "@/assets/icons/dark.png";
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarContent,
  SidebarGroupContent,
  SidebarMenuItem,
  SidebarGroup,
  SidebarMenuButton,
  SidebarFooter,
} from "../ui/sidebar";
import { Button } from "../ui/button";
import { LogOut } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function AppSidebar() {
  const sidebarRoutes = getSidebarRoutes(routes);
  const location = useLocation();
  const { isDark } = useTheme();

  return (
    <div className="">
    <Sidebar collapsible="icon" className="h-full w-[250px] border-r">
      <SidebarHeader className="flex items-center justify-center">
        <img 
          src={isDark ? logoDark : logoLight} 
          width={120} 
          height={40} 
          alt="Logo" 
        />
      </SidebarHeader>
      
      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {sidebarRoutes.map((route) => {
                const isActive = location.pathname === route.path;

                return (
                  <SidebarMenuItem key={route.path}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className="justify-start gap-3 h-10 px-3 rounded-md data-[active=true]:bg-accent data-[active=true]:text-accent-foreground"
                    >
                      <Link to={route.path}>
                        <img 
                          src={route.icon} 
                          alt="" 
                          className="w-4 h-4" 
                        />
                        <span className="text-sm font-medium">{route.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-accent"
        >
          <LogOut className="mr-2 h-4 w-4 text-muted-foreground" />
          <span>Tizimdan chiqish</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
    </div>
  );
}