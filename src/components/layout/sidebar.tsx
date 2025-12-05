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
  SidebarProvider,
} from "../ui/sidebar";
import { Button } from "../ui/button";
import { LogOut, ChevronLeft, Menu } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useUIStore } from "@/store/ui-store"; 

export default function AppSidebar() {
  const sidebarRoutes = getSidebarRoutes(routes);
  const location = useLocation();
  const { isDark } = useTheme();
  
 
  const { sidebarOpen, toggleSidebar } = useUIStore();

  return (
    <SidebarProvider>
      <Sidebar 
        collapsible="icon" 
        className={`h-full border-r transition-all duration-300 ${sidebarOpen ? 'w-[260px]' : 'w-20'}`}
      >
        <SidebarHeader className="px-4 py-5">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="h-9 w-9 mr-3"
            >
              {sidebarOpen ? (
                <ChevronLeft className="h-4 w-4" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
            
            {sidebarOpen && (
              <img 
                src={isDark ? logoDark : logoLight} 
                width={130} 
                height={45} 
                alt="Logo" 
                className="transition-opacity duration-300"
              />
            )}
          </div>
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
                        className={`justify-start gap-3 h-11 px-3 rounded-md data-[active=true]:bg-accent data-[active=true]:text-accent-foreground ${sidebarOpen ? '' : 'justify-center px-0'}`}
                        title={sidebarOpen ? undefined : route.label}
                      >
                        <Link to={route.path || ""} className="flex items-center gap-3">
                          <img 
                            src={route.icon} 
                            alt={route.label} 
                            className="w-4 h-4" 
                          />
                          {sidebarOpen && (
                            <span className="text-sm font-medium">
                              {route.label}
                            </span>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        
        <SidebarFooter className="px-3 pb-4">
          <Button 
            variant="ghost" 
            className={`w-full justify-start text-muted-foreground hover:text-foreground hover:bg-accent h-11 ${sidebarOpen ? '' : 'justify-center px-0'}`}
            title={sidebarOpen ? undefined : "Tizimdan chiqish"}
          >
            <LogOut className={`h-4 w-4 ${sidebarOpen ? 'mr-3' : ''}`} />
            {sidebarOpen && (
              <span className="text-sm font-medium">Tizimdan chiqish</span>
            )}
          </Button>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}