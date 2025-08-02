import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Search, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";
import { Expense } from "@shared/schema";

const categoryColors: Record<string, string> = {
  "Food & Dining": "bg-green-100 text-green-800",
  "Transportation": "bg-blue-100 text-blue-800", 
  "Entertainment": "bg-purple-100 text-purple-800",
  "Bills & Utilities": "bg-orange-100 text-orange-800",
  "Shopping": "bg-red-100 text-red-800",
  "Healthcare": "bg-cyan-100 text-cyan-800",
  "Travel": "bg-lime-100 text-lime-800",
  "Education": "bg-yellow-100 text-yellow-800",
};

interface ExpenseTableProps {
  showSearch?: boolean;
  limit?: number;
}

export default function ExpenseTable({ showSearch = true, limit }: ExpenseTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteExpenseId, setDeleteExpenseId] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: expenses, isLoading } = useQuery<Expense[]>({
    queryKey: ["/api/expenses"],
  });

  const deleteExpenseMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/expenses/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      setDeleteExpenseId(null);
      toast({
        title: "Success",
        description: "Expense deleted successfully!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error", 
        description: error.message || "Failed to delete expense",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <Card className="surface">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Expenses</CardTitle>
            {showSearch && (
              <Skeleton className="h-10 w-64" />
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const filteredExpenses = expenses?.filter(expense =>
    expense.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    expense.category.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const displayExpenses = limit ? filteredExpenses.slice(0, limit) : filteredExpenses;

  const handleDelete = (id: string) => {
    setDeleteExpenseId(id);
  };

  const confirmDelete = () => {
    if (deleteExpenseId) {
      deleteExpenseMutation.mutate(deleteExpenseId);
    }
  };

  return (
    <>
      <Card className="surface">
        <CardHeader className="pb-4">
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
            <CardTitle className="text-lg font-semibold text-foreground">
              {limit ? "Recent Expenses" : "All Expenses"}
            </CardTitle>
            {showSearch && (
              <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                  <Input
                    type="text"
                    placeholder="Search expenses..."
                    className="pl-10 w-full sm:w-64"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                {limit && (
                  <Button variant="outline" className="w-full sm:w-auto">
                    View All
                  </Button>
                )}
              </div>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          {displayExpenses.length === 0 ? (
            <div className="p-4 sm:p-6 text-center text-muted-foreground">
              {searchQuery ? "No expenses match your search." : "No expenses found."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="hidden sm:table-header-group">
                  <TableRow className="bg-muted/50">
                    <TableHead className="min-w-[120px]">Description</TableHead>
                    <TableHead className="min-w-[100px]">Category</TableHead>
                    <TableHead className="min-w-[80px]">Date</TableHead>
                    <TableHead className="min-w-[80px]">Amount</TableHead>
                    <TableHead className="min-w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {displayExpenses.map((expense) => (
                    <TableRow key={expense.id} className="hover:bg-muted/50 block sm:table-row border-b sm:border-b-0">
                      <TableCell className="block sm:table-cell p-3 sm:p-4">
                        <div className="sm:hidden font-medium text-sm text-muted-foreground mb-1">Description</div>
                        <div className="font-medium text-foreground">{expense.description}</div>
                      </TableCell>
                      <TableCell className="block sm:table-cell p-3 sm:p-4">
                        <div className="sm:hidden font-medium text-sm text-muted-foreground mb-1">Category</div>
                        <Badge 
                          variant="secondary"
                          className={`text-xs ${categoryColors[expense.category] || "bg-gray-100 text-gray-800"}`}
                        >
                          {expense.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="block sm:table-cell p-3 sm:p-4 text-foreground">
                        <div className="sm:hidden font-medium text-sm text-muted-foreground mb-1">Date</div>
                        <div className="text-sm sm:text-base">
                          {format(new Date(expense.date), "MMM dd, yyyy")}
                        </div>
                      </TableCell>
                      <TableCell className="block sm:table-cell p-3 sm:p-4 font-medium text-foreground">
                        <div className="sm:hidden font-medium text-sm text-muted-foreground mb-1">Amount</div>
                        <div className="text-lg sm:text-base font-bold sm:font-medium">
                          ${parseFloat(expense.amount).toFixed(2)}
                        </div>
                      </TableCell>
                      <TableCell className="block sm:table-cell p-3 sm:p-4">
                        <div className="sm:hidden font-medium text-sm text-muted-foreground mb-1">Actions</div>
                        <div className="flex items-center space-x-2">
                          <Button 
                            size="sm" 
                            variant="ghost"
                            className="text-primary hover:text-primary/80"
                          >
                            <Edit size={14} />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            className="text-destructive hover:text-destructive/80"
                            onClick={() => handleDelete(expense.id)}
                          >
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteExpenseId} onOpenChange={() => setDeleteExpenseId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the expense.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
