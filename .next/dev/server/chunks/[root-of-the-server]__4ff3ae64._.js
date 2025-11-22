module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/budget-and-transactions/lib/data-parser.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "parseBudget",
    ()=>parseBudget,
    "parseTransactions",
    ()=>parseTransactions
]);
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
01/16/2018,City Water Charges,35,debit,Utilities,Checking`;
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
Utilities,150`;
async function parseTransactions() {
    const lines = TRANSACTIONS_CSV.split("\n").slice(1);
    return lines.map((line)=>{
        const [date, description, amount, transactionType, category, accountName] = line.split(",").map((s)=>s.trim());
        return {
            date,
            description,
            amount: Number.parseFloat(amount),
            transactionType,
            category,
            accountName
        };
    });
}
async function parseBudget() {
    const lines = BUDGET_CSV.split("\n").slice(1);
    return lines.map((line)=>{
        const [category, budget] = line.split(",").map((s)=>s.trim());
        return {
            category,
            budget: Number.parseFloat(budget)
        };
    });
}
}),
"[project]/budget-and-transactions/app/api/budget-comparison/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$budget$2d$and$2d$transactions$2f$lib$2f$data$2d$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/budget-and-transactions/lib/data-parser.ts [app-route] (ecmascript)");
;
async function GET() {
    const transactions = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$budget$2d$and$2d$transactions$2f$lib$2f$data$2d$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseTransactions"])();
    const budget = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$budget$2d$and$2d$transactions$2f$lib$2f$data$2d$parser$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseBudget"])();
    const debitTransactions = transactions.filter((t)=>t.transactionType === "debit" && t.category !== "Credit Card Payment");
    const categoryTotals = debitTransactions.reduce((acc, t)=>{
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
    }, {});
    const data = budget.map((b)=>({
            category: b.category,
            budget: b.budget,
            actual: categoryTotals[b.category] || 0,
            variance: (categoryTotals[b.category] || 0) - b.budget,
            percentUsed: (categoryTotals[b.category] || 0) / b.budget * 100
        })).sort((a, b)=>b.actual - a.actual);
    return Response.json(data);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4ff3ae64._.js.map