
// theme type

export type ThemeType = "light" | "dark" | "system"

// app route
export interface AppRoute {
  index?:boolean
  path?: string;
  element: React.ReactNode;
  label?: string;       
  icon?:string
  // icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>; 
  sidebar?: boolean;     
  children?: AppRoute[];
}