"use client"

import { useQuery } from "@tanstack/react-query"
import { Card } from "@/components/ui/card"

interface SpendingStats {
  totalSpending: number
  averageMonthly: number
  highestCategory: { name: string; amount: number }
  topCategory: string
}

async function fetchSpendingStats(): Promise<SpendingStats> {
  const response = await fetch("/api/spending-stats")
  if (!response.ok) throw new Error("Failed to fetch spending stats")
  return response.json()
}

export function SpendingOverview() {
  const { data, isLoading } = useQuery({
    queryKey: ["spending-stats"],
    queryFn: fetchSpendingStats,
  })

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-slate-200 rounded w-1/4"></div>
          <div className="h-8 bg-slate-200 rounded w-1/3"></div>
        </div>
      </Card>
    )
  }

  if (!data) return null

  return (
    <Card className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <p className="text-sm text-slate-600 mb-2">Total Spending</p>
          <p className="text-3xl font-bold text-slate-900">${data.totalSpending.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-slate-600 mb-2">Average Monthly</p>
          <p className="text-3xl font-bold text-slate-900">${data.averageMonthly.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-sm text-slate-600 mb-2">Top Category</p>
          <p className="text-3xl font-bold text-slate-900">{data.topCategory}</p>
        </div>
      </div>
    </Card>
  )
}
