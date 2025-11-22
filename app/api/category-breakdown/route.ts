import { parseTransactions } from "@/lib/data-parser"

export async function GET() {
  const transactions = await parseTransactions()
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

  const data = Object.entries(categoryTotals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)

  return Response.json(data)
}
