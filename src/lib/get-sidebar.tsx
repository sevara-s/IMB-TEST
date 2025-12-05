import type { AppRoute } from "@/types";

export function getSidebarRoutes(routes: AppRoute[]) {
  const list: AppRoute[] = [];

  const walk = (items: AppRoute[]) => {
    items.forEach((r) => {
      if (r.sidebar && r.label) list.push(r);
      if (r.children) walk(r.children);
    });
  };

  walk(routes);
  return list;
}
