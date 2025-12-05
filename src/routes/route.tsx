import { lazy } from "react";

import marshurt from "@/assets/icons/marshurt.svg";
import buyurtmalar from "@/assets/icons/buyurtmalar.svg";
import moliya from "@/assets/icons/moliya.svg";

import jadval from "@/assets/icons/jadval.svg";
import hisobot from "@/assets/icons/hisobotlar.svg";
import sozlamalar from "@/assets/icons/sozlamalar.svg";
import type { AppRoute } from "@/types";
import MainLayout from "@/layouts/main-layout";
import MarshurtPage from "@/features/marshurt/page";

const Dashboard = lazy(() => import("../features/dashboard/page"));
const Hisobot = lazy(() => import("../features/hisobot/page"));
const Buyurtmalar = lazy(
  () => import("../features/buyurtmalar/pages/buyurtmalar-page")
);
const Moliya = lazy(() => import("../features/moliya/page"));
const Sozlamalar = lazy(() => import("../features/sozlamalar/page"));

export const routes: AppRoute[] = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
        label: "Dashboard",
        icon: jadval, 
        sidebar: true,
      },

      {
        path: "/marshurtlar",
        element: <MarshurtPage />,
        label: "Marshurtlar",
        icon: marshurt,
        sidebar: true,
      },

      {
        path: "/buyurtmalar",
        element: <Buyurtmalar />,
        label: "Buyurtmalar",
        icon: buyurtmalar,
        sidebar: true,
      },
      {
        path: "/hisobot",
        element: <Hisobot />,
        label: "Hisobotlar",
        icon: hisobot,
        sidebar: true,
      },
      {
        path: "/moliya",
        element: <Moliya />,
        label: "Moliya",
        icon: moliya,
        sidebar: true,
      },
      {
        path: "/jadval",
        element: <Dashboard />,
        label: "Jadval",
        icon: jadval,
        sidebar: true,
      },
      {
        path: "/sozlamalar",
        element: <Sozlamalar />,
        label: "Sozlamalar",
        icon: sozlamalar,
        sidebar: true,
      },
    ],
  },
];
