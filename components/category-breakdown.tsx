"use client"

import { useQuery } from "@tanstack/react-query"
import { Card } from "@/components/ui/card"
import { Chart as ChartJS, ArcElement, Tooltip, Legend, type ChartOptions } from "chart.js"
import { Doughnut } from "react-chartjs-2"

ChartJS.register(ArcElement, Tooltip, Legend)

interface CategoryData {
  category: string
  amount: number
}

async function fetchCategoryBreakdown(): Promise<CategoryData[]> {
  const response = await fetch("/api/category-breakdown")
  if (!response.ok) throw new Error("Failed to fetch category breakdown")
  return response.json()
}

export function CategoryBreakdown() {
  const { data, isLoading } = useQuery({
    queryKey: ["category-breakdown"],
    queryFn: fetchCategoryBreakdown,
  })

  if (isLoading || !data) {
    return (
      <Card className="p-6">
        <div className="h-64 bg-slate-100 rounded animate-pulse"></div>
      </Card>
    )
  }

  const chartData = {
    labels: data.map((d) => d.category),
    datasets: [
      {
        data: data.map((d) => d.amount),
        backgroundColor: [
          "#1e40af",
          "#1e3a8a",
          "#3b82f6",
          "#60a5fa",
          "#93c5fd",
          "#0f766e",
          "#14b8a6",
          "#2dd4bf",
          "#67e8f9",
          "#06b6d4",
        ],
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  }

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 15,
          font: { size: 12 },
        },
      },
    },
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Spending by Category</h2>
      <div className="h-80">
        <Doughnut data={chartData} options={options} />
      </div>
    </Card>
  )
}
