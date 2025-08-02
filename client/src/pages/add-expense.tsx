import { useLocation } from "wouter";
import ExpenseForm from "@/components/expenses/expense-form";

export default function AddExpense() {
  const [, setLocation] = useLocation();

  const handleSuccess = () => {
    setLocation("/expenses");
  };

  return (
    <div className="max-w-full">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Add Expense</h2>
        <p className="text-sm sm:text-base text-muted-foreground">Create a new expense entry</p>
      </div>

      <ExpenseForm onSuccess={handleSuccess} />
    </div>
  );
}
