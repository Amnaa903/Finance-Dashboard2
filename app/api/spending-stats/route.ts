import { parseTransactions } from "@/lib/data-parser"

export async function GET() {
  const transactions = await parseTransactions()
  const debitTransactions = transactions.filter(
    (t) => t.transactionType === "debit" && t.category !== "Credit Card Payment",
  )

  const totalSpending = debitTransactions.reduce((sum, t) => sum + t.amount, 0)
  const monthCount = new Set(debitTransactions.map((t) => t.date.substring(0, 7))).size
  const averageMonthly = totalSpending / monthCount

  const categoryTotals = debitTransactions.reduce(
    (acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const topCategory = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)[0]?.[0] || "N/A"

  return Response.json({
    totalSpending,
    averageMonthly,
    topCategory,
  })
}
