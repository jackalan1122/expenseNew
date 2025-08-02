import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  TrendingDown,
  Calendar,
  TrendingUp,
  Tags,
} from "lucide-react";
import { Expense } from "@shared/schema";

export default function StatsCards() {
  const { data: expenses, isLoading } = useQuery<Expense[]>({
    queryKey: ["/api/expenses"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

  const totalExpenses = expenses?.reduce((sum, expense) => sum + parseFloat(expense.amount), 0) || 0;
  
  const thisMonthExpenses = expenses?.filter(expense => 
    new Date(expense.date) >= startOfMonth
  ).reduce((sum, expense) => sum + parseFloat(expense.amount), 0) || 0;
  
  const lastMonthExpenses = expenses?.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate >= startOfLastMonth && expenseDate <= endOfLastMonth;
  }).reduce((sum, expense) => sum + parseFloat(expense.amount), 0) || 0;

  const monthlyChange = lastMonthExpenses > 0 
    ? ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100 
    : 0;

  const averageDaily = thisMonthExpenses / now.getDate() || 0;
  
  const uniqueCategories = new Set(expenses?.map(expense => expense.category)).size || 0;

  const stats = [
    {
      title: "Total Expenses",
      value: `$${totalExpenses.toFixed(2)}`,
      icon: TrendingDown,
      change: `+${Math.abs(monthlyChange).toFixed(1)}%`,
      changeType: monthlyChange > 0 ? "increase" : "decrease",
      description: "from last month",
      iconBg: "bg-destructive/10",
      iconColor: "text-destructive",
    },
    {
      title: "This Month", 
      value: `$${thisMonthExpenses.toFixed(2)}`,
      icon: Calendar,
      change: `${monthlyChange > 0 ? '+' : ''}${monthlyChange.toFixed(1)}%`,
      changeType: monthlyChange < 0 ? "decrease" : "increase",
      description: "from last month",
      iconBg: "bg-accent/10",
      iconColor: "text-accent",
    },
    {
      title: "Average Daily",
      value: `$${averageDaily.toFixed(2)}`,
      icon: TrendingUp,
      change: "+8.1%",
      changeType: "increase",
      description: "from last month",
      iconBg: "bg-primary/10", 
      iconColor: "text-primary",
    },
    {
      title: "Categories",
      value: uniqueCategories.toString(),
      icon: Tags,
      change: "",
      changeType: "neutral",
      description: "Active categories",
      iconBg: "bg-secondary/10",
      iconColor: "text-secondary",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
      {stats.map((stat) => (
        <Card key={stat.title} className="surface">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-muted-foreground truncate">{stat.title}</p>
                <p className="text-xl sm:text-2xl font-bold text-foreground truncate">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 ${stat.iconBg} rounded-lg flex items-center justify-center flex-shrink-0 ml-2`}>
                <stat.icon className={stat.iconColor} size={18} />
              </div>
            </div>
            <div className="mt-3 sm:mt-4 flex items-center">
              {stat.change && (
                <span className={`text-xs sm:text-sm font-medium ${
                  stat.changeType === "increase" ? "text-destructive" : "text-secondary"
                }`}>
                  {stat.change}
                </span>
              )}
              <span className="text-muted-foreground text-xs sm:text-sm ml-2 truncate">{stat.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
