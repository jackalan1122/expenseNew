import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Expense } from "@shared/schema";

const COLORS = [
  "#10B981", // Food & Dining - Green
  "#3B82F6", // Transportation - Blue  
  "#8B5CF6", // Entertainment - Purple
  "#F59E0B", // Bills & Utilities - Orange
  "#EF4444", // Shopping - Red
  "#06B6D4", // Healthcare - Cyan
  "#84CC16", // Travel - Lime
  "#F97316", // Education - Orange
];

export default function SpendingChart() {
  const { data: expenses, isLoading } = useQuery<Expense[]>({
    queryKey: ["/api/expenses"],
  });

  if (isLoading) {
    return (
      <Card className="surface">
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  // Filter expenses for current month
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const currentMonthExpenses = expenses?.filter(expense => 
    new Date(expense.date) >= startOfMonth
  ) || [];

  // Group by category
  const categoryData = currentMonthExpenses.reduce((acc, expense) => {
    const category = expense.category;
    const amount = parseFloat(expense.amount);
    
    if (acc[category]) {
      acc[category] += amount;
    } else {
      acc[category] = amount;
    }
    
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(categoryData).map(([category, amount]) => ({
    name: category,
    value: amount,
  })).sort((a, b) => b.value - a.value);

  const formatTooltip = (value: number, name: string) => [`$${value.toFixed(2)}`, name];

  return (
    <Card className="surface">
      <CardHeader className="pb-4">
        <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <CardTitle className="text-base sm:text-lg font-semibold text-foreground">
            Spending by Category
          </CardTitle>
          <div className="flex space-x-2">
            <Button 
              size="sm" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs sm:text-sm"
            >
              This Month
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-muted-foreground hover:bg-muted hover:text-foreground text-xs sm:text-sm"
            >
              Last Month
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        {chartData.length > 0 ? (
          <div className="h-48 sm:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={0}
                  outerRadius={window.innerWidth < 640 ? 60 : 80}
                  paddingAngle={0}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={formatTooltip} />
                <Legend 
                  wrapperStyle={{
                    fontSize: window.innerWidth < 640 ? "10px" : "12px",
                    paddingTop: "15px"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-48 sm:h-64 flex items-center justify-center text-muted-foreground text-sm sm:text-base">
            No expenses for this month
          </div>
        )}
      </CardContent>
    </Card>
  );
}
