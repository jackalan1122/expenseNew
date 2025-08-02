import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  List,
  Plus,
  BarChart3,
  User,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Expenses", href: "/expenses", icon: List },
  { name: "Add", href: "/add-expense", icon: Plus, isSpecial: true },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Profile", href: "/profile", icon: User },
];

export default function MobileNav() {
  const [location] = useLocation();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 surface border-t border-border z-40">
      <div className="flex items-center justify-around py-2">
        {navigation.map((item) => {
          const isActive = location === item.href || (location === "/" && item.href === "/dashboard");
          
          if (item.isSpecial) {
            return (
              <Link key={item.name} href={item.href}>
                <div className="flex flex-col items-center py-2 px-3 text-muted-foreground cursor-pointer">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center -mt-4 shadow-lg">
                    <item.icon className="text-primary-foreground" size={20} />
                  </div>
                  <span className="text-xs mt-1">{item.name}</span>
                </div>
              </Link>
            );
          }

          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "flex flex-col items-center py-2 px-3 cursor-pointer",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                <item.icon size={20} />
                <span className="text-xs mt-1">{item.name}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
