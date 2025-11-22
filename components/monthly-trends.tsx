"use client"

import { useQuery } from "@tanstack/react-query"
import { Card } from "@/components/ui/card"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
} from "chart.js"
import { Line } from "react-chartjs-2"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

interface MonthlyData {
  month: string
  amount: number
}

async function fetchMonthlyTrends(): Promise<MonthlyData[]> {
  const response = await fetch("/api/monthly-trends")
  if (!response.ok) throw new Error("Failed to fetch monthly trends")
  return response.json()
}

export function MonthlyTrends() {
  const { data, isLoading } = useQuery({
    queryKey: ["monthly-trends"],
    queryFn: fetchMonthlyTrends,
  })

  if (isLoading || !data) {
    return (
      <Card className="p-6">
        <div className="h-64 bg-slate-100 rounded animate-pulse"></div>
      </Card>
    )
  }

  const chartData = {
    labels: data.map((d) => d.month),
    datasets: [
      {
        label: "Monthly Spending",
        data: data.map((d) => d.amount),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#3b82f6",
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  }

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          padding: 15,
          font: { size: 12 },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => "$" + value,
        },
      },
    },
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Monthly Spending Trends</h2>
      <div className="h-80">
        <Line data={chartData} options={options} />
      </div>
    </Card>
  )
}
