import { parseTransactions } from "@/lib/data-parser"

export async function GET() {
  const transactions = await parseTransactions()
  const debitTransactions = transactions.filter(
    (t) => t.transactionType === "debit" && t.category !== "Credit Card Payment",
  )

  const monthlyTotals: Record<string, number> = {}
  debitTransactions.forEach((t) => {
    const yearMonth = t.date.substring(0, 7)
    monthlyTotals[yearMonth] = (monthlyTotals[yearMonth] || 0) + t.amount
  })

  const data = Object.entries(monthlyTotals)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, amount]) => ({
      month: new Date(month + "-01").toLocaleDateString("en-US", { year: "2-digit", month: "short" }),
      amount,
    }))

  return Response.json(data)
}
