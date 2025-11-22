interface Transaction {
  date: string
  description: string
  amount: number
  transactionType: string
  category: string
  accountName: string
}

interface Budget {
  category: string
  budget: number
}

// In-memory data - replace with actual CSV parsing if needed
const TRANSACTIONS_CSV = `Date,Description,Amount,Transaction Type,Category,Account Name
01/01/2018,Amazon,11.11,debit,Shopping,Platinum Card
01/02/2018,Mortgage Payment,1247.44,debit,Mortgage & Rent,Checking
01/02/2018,Thai Restaurant,24.22,debit,Restaurants,Silver Card
01/03/2018,Credit Card Payment,2298.09,credit,Credit Card Payment,Platinum Card
01/04/2018,Netflix,11.76,debit,Movies & DVDs,Platinum Card
01/05/2018,American Tavern,25.85,debit,Restaurants,Silver Card
01/06/2018,Hardware Store,18.45,debit,Home Improvement,Silver Card
01/08/2018,Gas Company,45,debit,Utilities,Checking
01/08/2018,Hardware Store,15.38,debit,Home Improvement,Silver Card
01/09/2018,Spotify,10.69,debit,Music,Platinum Card
01/10/2018,Phone Company,89.46,debit,Mobile Phone,Checking
01/11/2018,Shell,34.87,debit,Gas & Fuel,Platinum Card
01/11/2018,Grocery Store,43.54,debit,Groceries,Platinum Card
01/12/2018,Biweekly Paycheck,2000,credit,Paycheck,Checking
01/13/2018,Pizza Place,32.91,debit,Fast Food,Platinum Card
01/13/2018,Amazon,39.05,debit,Shopping,Platinum Card
01/15/2018,Grocery Store,44.19,debit,Groceries,Silver Card
01/15/2018,American Tavern,64.11,debit,Restaurants,Silver Card
01/16/2018,City Water Charges,35,debit,Utilities,Checking`

const BUDGET_CSV = `Category,Budget
Alcohol & Bars,50
Auto Insurance,75
Coffee Shops,15
Electronics & Software,0
Entertainment,25
Fast Food,15
Gas & Fuel,75
Groceries,150
Haircut,30
Home Improvement,250
Internet,75
Mobile Phone,65
Mortgage & Rent,1100
Movies & DVDs,0
Music,11
Restaurants,150
Shopping,100
Television,15
Utilities,150`

export async function parseTransactions(): Promise<Transaction[]> {
  const lines = TRANSACTIONS_CSV.split("\n").slice(1)
  return lines.map((line) => {
    const [date, description, amount, transactionType, category, accountName] = line.split(",").map((s) => s.trim())
    return {
      date,
      description,
      amount: Number.parseFloat(amount),
      transactionType,
      category,
      accountName,
    }
  })
}

export async function parseBudget(): Promise<Budget[]> {
  const lines = BUDGET_CSV.split("\n").slice(1)
  return lines.map((line) => {
    const [category, budget] = line.split(",").map((s) => s.trim())
    return {
      category,
      budget: Number.parseFloat(budget),
    }
  })
}
