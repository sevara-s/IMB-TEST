import { Route, Routes } from "react-router-dom";
import { routes } from "./route";
import { Suspense, type JSX } from "react";
import type { AppRoute } from "@/types";
import Loading from "@/components/loading";

function renderRoutes(routeList: AppRoute[]): JSX.Element[] {
  return routeList.map((route) => {
    if (route.children && route.children.length > 0) {
      return (
        <Route key={route.path} path={route.path} element={route.element}>
          {renderRoutes(route.children)}
        </Route>
      );
    }
    return <Route key={route.path} path={route.path} element={route.element} />;
  });
}

export function AppRouter() {
  return (
    <Suspense fallback={<Loading/>}>
      <Routes>{renderRoutes(routes)}</Routes>
    </Suspense>
  );
}
