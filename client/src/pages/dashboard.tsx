import StatsCards from "@/components/dashboard/stats-cards";
import SpendingChart from "@/components/dashboard/spending-chart";
import QuickAddForm from "@/components/dashboard/quick-add-form";
import ExpenseTable from "@/components/expenses/expense-table";

export default function Dashboard() {
  return (
    <div className="max-w-full">
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Dashboard</h2>
        <p className="text-sm sm:text-base text-muted-foreground">Track your expenses and manage your budget effectively</p>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
        <div className="lg:col-span-1 order-2 lg:order-1">
          <QuickAddForm />
        </div>
        <div className="lg:col-span-2 order-1 lg:order-2">
          <SpendingChart />
        </div>
      </div>

      <ExpenseTable limit={10} />
    </div>
  );
}
