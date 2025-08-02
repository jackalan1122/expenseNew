import ExpenseTable from "@/components/expenses/expense-table";

export default function Expenses() {
  return (
    <div className="max-w-full">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">All Expenses</h2>
        <p className="text-sm sm:text-base text-muted-foreground">View and manage all your expenses</p>
      </div>

      <ExpenseTable showSearch={true} />
    </div>
  );
}
