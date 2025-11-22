"use client"

import { useQuery } from "@tanstack/react-query"
import { Card } from "@/components/ui/card"

interface BudgetItem {
  category: string
  budget: number
  actual: number
  variance: number
  percentUsed: number
}

async function fetchBudgetComparison(): Promise<BudgetItem[]> {
  const response = await fetch("/api/budget-comparison")
  if (!response.ok) throw new Error("Failed to fetch budget comparison")
  return response.json()
}

export function BudgetComparison() {
  const { data, isLoading } = useQuery({
    queryKey: ["budget-comparison"],
    queryFn: fetchBudgetComparison,
  })

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="h-96 bg-slate-100 rounded animate-pulse"></div>
      </Card>
    )
  }

  if (!data) return null

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Budget vs Actual Spending</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-4 font-semibold text-slate-900">Category</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-900">Budget</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-900">Actual</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-900">Variance</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-900">% Used</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.category} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-3 px-4 text-slate-900">{item.category}</td>
                <td className="py-3 px-4 text-right text-slate-900">${item.budget.toFixed(2)}</td>
                <td className="py-3 px-4 text-right text-slate-900">${item.actual.toFixed(2)}</td>
                <td
                  className={`py-3 px-4 text-right font-medium ${item.variance > 0 ? "text-red-600" : "text-green-600"}`}
                >
                  ${Math.abs(item.variance).toFixed(2)}
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="w-full bg-slate-200 rounded-full h-2 max-w-xs ml-auto">
                    <div
                      className={`h-2 rounded-full ${
                        item.percentUsed > 100 ? "bg-red-500" : item.percentUsed > 80 ? "bg-yellow-500" : "bg-green-500"
                      }`}
                      style={{ width: `${Math.min(item.percentUsed, 100)}%` }}
                    ></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
