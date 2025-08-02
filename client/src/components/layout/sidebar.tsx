import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  List,
  Plus,
  Tags,
  BarChart3,
  Download,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "All Expenses", href: "/expenses", icon: List },
  { name: "Add Expense", href: "/add-expense", icon: Plus },
  { name: "Categories", href: "/categories", icon: Tags },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Export Data", href: "/export", icon: Download },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 surface shadow-sm border-r border-border hidden lg:block">
      <nav className="p-6 space-y-2">
        {navigation.map((item) => {
          const isActive = location === item.href || (location === "/" && item.href === "/dashboard");
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
