import { Outlet } from "react-router-dom";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function MainLayout() {
  return (
    <div className="flex h-screen">
      <div className="w-[250px] h-screen shrink-0">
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
