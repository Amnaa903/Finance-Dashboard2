import { DashboardHeader } from "@/components/dashboard-header"
import { SpendingOverview } from "@/components/spending-overview"
import { CategoryBreakdown } from "@/components/category-breakdown"
import { MonthlyTrends } from "@/components/monthly-trends"
import { BudgetComparison } from "@/components/budget-comparison"

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-6 mb-6">
          <SpendingOverview />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <CategoryBreakdown />
          <MonthlyTrends />
        </div>
        <div className="grid grid-cols-1 gap-6">
          <BudgetComparison />
        </div>
      </div>
    </main>
  )
}
