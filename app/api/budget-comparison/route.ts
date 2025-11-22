import { parseTransactions, parseBudget } from "@/lib/data-parser"

export async function GET() {
  const transactions = await parseTransactions()
  const budget = await parseBudget()

  const debitTransactions = transactions.filter(
    (t) => t.transactionType === "debit" && t.category !== "Credit Card Payment",
  )

  const categoryTotals = debitTransactions.reduce(
    (acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const data = budget
    .map((b) => ({
      category: b.category,
      budget: b.budget,
      actual: categoryTotals[b.category] || 0,
      variance: (categoryTotals[b.category] || 0) - b.budget,
      percentUsed: ((categoryTotals[b.category] || 0) / b.budget) * 100,
    }))
    .sort((a, b) => b.actual - a.actual)

  return Response.json(data)
}
