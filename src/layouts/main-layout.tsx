import { Outlet } from "react-router-dom";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useUIStore } from "@/store/ui-store";

export default function MainLayout() {

  const {sidebarOpen}  = useUIStore()
  return (
    <div className="flex h-screen">
      <div className={`h-screen shrink-0 ${sidebarOpen? 'w-[250px]' : 'w-20'}`}>
        <SidebarProvider>
          <Sidebar />
        </SidebarProvider>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="w-full">
          <Header />
        </div>

        <div className="flex-1 overflow-auto p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
