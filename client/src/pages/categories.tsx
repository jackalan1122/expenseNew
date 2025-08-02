import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Tags,
  TrendingUp,
  DollarSign,
  Activity,
  Plus,
  Edit3,
} from "lucide-react";
import { categories } from "@shared/schema";
import type { Expense } from "@shared/schema";

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1', '#d084d0', '#87d068', '#ff8c42'];

export default function Categories() {
  const { data: expenses = [], isLoading } = useQuery<Expense[]>({
    queryKey: ["/api/expenses"],
  });

  // Calculate category statistics
  const categoryStats = categories.map(category => {
    const categoryExpenses = expenses.filter(expense => expense.category === category);
    const totalAmount = categoryExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
    const expenseCount = categoryExpenses.length;
    const avgAmount = expenseCount > 0 ? totalAmount / expenseCount : 0;
    
    // Calculate percentage of total spending
    const totalSpending = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);
    const percentage = totalSpending > 0 ? (totalAmount / totalSpending) * 100 : 0;

    return {
      category,
      totalAmount,
      expenseCount,
      avgAmount,
      percentage,
    };
  }).filter(stat => stat.expenseCount > 0) // Only show categories with expenses
    .sort((a, b) => b.totalAmount - a.totalAmount); // Sort by total spending

  // Prepare chart data
  const chartData = categoryStats.map(stat => ({
    category: stat.category,
    amount: stat.totalAmount,
    count: stat.expenseCount,
  }));

  // Calculate total statistics
  const totalSpent = categoryStats.reduce((sum, stat) => sum + stat.totalAmount, 0);
  const totalExpenses = categoryStats.reduce((sum, stat) => sum + stat.expenseCount, 0);
  const avgPerCategory = categoryStats.length > 0 ? totalSpent / categoryStats.length : 0;
  const topCategory = categoryStats.length > 0 ? categoryStats[0] : null;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Expense Categories</h1>
            <p className="text-muted-foreground">Manage and analyze your spending categories</p>
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <Skeleton className="h-4 w-20 mb-2" />
                <Skeleton className="h-8 w-16 mb-1" />
                <Skeleton className="h-3 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-64 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Expense Categories</h1>
          <p className="text-muted-foreground">Manage and analyze your spending categories</p>
        </div>
        
        <Button className="flex items-center gap-2 w-fit">
          <Plus size={16} />
          Add Category
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Categories</p>
                <p className="text-2xl font-bold text-foreground">{categoryStats.length}</p>
                <p className="text-xs text-muted-foreground mt-1">With expenses</p>
              </div>
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                <Tags className="text-blue-600 dark:text-blue-400" size={16} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Spent</p>
                <p className="text-2xl font-bold text-foreground">${totalSpent.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
              </div>
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <DollarSign className="text-green-600 dark:text-green-400" size={16} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
                <p className="text-2xl font-bold text-foreground">{totalExpenses}</p>
                <p className="text-xs text-muted-foreground mt-1">All transactions</p>
              </div>
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center">
                <Activity className="text-purple-600 dark:text-purple-400" size={16} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Top Category</p>
                <p className="text-2xl font-bold text-foreground">
                  {topCategory ? topCategory.category.split(' ')[0] : "N/A"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {topCategory ? `$${topCategory.totalAmount.toFixed(2)}` : "No data"}
                </p>
              </div>
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center">
                <TrendingUp className="text-orange-600 dark:text-orange-400" size={16} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tags size={20} />
              Spending Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="amount"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [`$${value.toFixed(2)}`, 'Amount']}
                    labelFormatter={(label) => `Category: ${label}`}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-72 text-muted-foreground">
                No category data available
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Category Spending Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis 
                    type="category" 
                    dataKey="category" 
                    width={100}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip formatter={(value: number) => [`$${value.toFixed(2)}`, 'Amount']} />
                  <Bar dataKey="amount" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-72 text-muted-foreground">
                No category data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Category Details Table */}
      <Card>
        <CardHeader>
          <CardTitle>Category Details</CardTitle>
        </CardHeader>
        <CardContent>
          {categoryStats.length > 0 ? (
            <div className="space-y-4">
              {/* Mobile view */}
              <div className="lg:hidden space-y-3">
                {categoryStats.map((stat, index) => (
                  <Card key={stat.category} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <h3 className="font-semibold">{stat.category}</h3>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Edit3 size={16} />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Total Spent</p>
                        <p className="font-semibold">${stat.totalAmount.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Expenses</p>
                        <p className="font-semibold">{stat.expenseCount}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Average</p>
                        <p className="font-semibold">${stat.avgAmount.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Percentage</p>
                        <Badge variant="secondary">{stat.percentage.toFixed(1)}%</Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Desktop view */}
              <div className="hidden lg:block">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Category</th>
                        <th className="text-right py-3 px-4 font-semibold">Total Spent</th>
                        <th className="text-right py-3 px-4 font-semibold">Expenses</th>
                        <th className="text-right py-3 px-4 font-semibold">Average</th>
                        <th className="text-right py-3 px-4 font-semibold">Percentage</th>
                        <th className="text-right py-3 px-4 font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categoryStats.map((stat, index) => (
                        <tr key={stat.category} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div 
                                className="w-4 h-4 rounded-full" 
                                style={{ backgroundColor: COLORS[index % COLORS.length] }}
                              />
                              <span className="font-medium">{stat.category}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right font-semibold">
                            ${stat.totalAmount.toFixed(2)}
                          </td>
                          <td className="py-3 px-4 text-right">
                            {stat.expenseCount}
                          </td>
                          <td className="py-3 px-4 text-right">
                            ${stat.avgAmount.toFixed(2)}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Badge variant="secondary">{stat.percentage.toFixed(1)}%</Badge>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <Button variant="ghost" size="sm">
                              <Edit3 size={16} />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Tags className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Category Data</h3>
              <p className="text-muted-foreground mb-4">
                Start adding expenses to see category analytics
              </p>
              <Button>Add Your First Expense</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}