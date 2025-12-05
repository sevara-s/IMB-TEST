import { Button } from "../ui/button";
import { Settings, Bell, Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  const getThemeIcon = () => {
    switch (theme) {
      case "light":
        return <Sun className="h-5 w-5" />;
      case "dark":
        return <Moon className="h-5 w-5" />;
      case "system":
        return <Monitor className="h-5 w-5" />;
      default:
        return <Sun className="h-5 w-5" />;
    }
  };

  return (
    <div className="h-16 w-full flex justify-between items-center px-6 border-b bg-white dark:bg-[#0F1720] border-gray-200 dark:border-gray-800">
      <Button variant="ghost" className="h-10">
        Analitika
      </Button>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="h-10 w-10">
          <Settings className="h-5 w-5" />
        </Button>

        <Button variant="ghost" size="icon" className="h-10 w-10 relative">
          <Bell className="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10"
          onClick={toggleTheme}
          aria-label={`Current theme: ${theme}. Click to change theme.`}
          title={`Current: ${theme}. Next: ${
            theme === "light" ? "dark" : theme === "dark" ? "system" : "light"
          }`}
        >
          {getThemeIcon()}
        </Button>
      </div>
    </div>
  );
}
