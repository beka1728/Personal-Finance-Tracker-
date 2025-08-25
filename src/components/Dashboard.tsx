import { Plus, TrendingUp, TrendingDown, IndianRupee } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { AddTransactionDialog } from "./AddTransactionDialog";
import { AddBudgetDialog } from "./AddBudgetDialog";

const chartData = [
  { month: "Jul", income: 420000, expenses: 268800 },
  { month: "Aug", income: 436800, expenses: 319200 },
  { month: "Sep", income: 403200, expenses: 260400 },
  { month: "Oct", income: 462000, expenses: 352800 },
  { month: "Nov", income: 487200, expenses: 327600 },
  { month: "Dec", income: 504000, expenses: 344400 },
];

const expenseBreakdown = [
  { category: "Food", amount: 100800, color: "from-blue-400 to-blue-600", percentage: 30 },
  { category: "Rent", amount: 151200, color: "from-green-400 to-green-600", percentage: 45 },
  { category: "Transport", amount: 33600, color: "from-yellow-400 to-yellow-600", percentage: 10 },
  { category: "Entertainment", amount: 25200, color: "from-purple-400 to-purple-600", percentage: 8 },
  { category: "Shopping", amount: 50400, color: "from-red-400 to-red-600", percentage: 15 },
];

const categories = ["Food", "Rent", "Transport", "Entertainment", "Shopping"];

export function Dashboard() {
  const totalIncome = 2377200;
  const totalExpenses = 1873200;
  const balance = totalIncome - totalExpenses;
  const previousBalance = 436800;
  const balanceChange = ((balance - previousBalance) / previousBalance) * 100;

  return (
    <div className="flex-1 p-6 overflow-auto relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-blue-400/5 to-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-400/5 to-pink-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent mb-2">
              Dashboard
            </h1>
            <p className="text-white/60">Welcome back to your financial overview</p>
          </div>
          <div className="flex gap-3">
            <AddTransactionDialog />
            <AddBudgetDialog />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white/80 text-sm font-medium">Balance</CardTitle>
                <IndianRupee className="w-5 h-5 text-green-400" />
              </div>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-3xl font-bold text-white mb-2">
                ₹{balance.toLocaleString('en-IN')}
              </div>
              <div className={`flex items-center text-sm ${balanceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {balanceChange >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                {Math.abs(balanceChange).toFixed(1)}% from last month
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.1s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white/80 text-sm font-medium">Total Income</CardTitle>
                <TrendingUp className="w-5 h-5 text-blue-400" />
              </div>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-3xl font-bold text-white mb-2">
                ₹{totalIncome.toLocaleString('en-IN')}
              </div>
              <div className="flex items-center text-sm text-blue-400">
                <TrendingUp className="w-4 h-4 mr-1" />
                8.2% from last month
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white/80 text-sm font-medium">Total Expenses</CardTitle>
                <TrendingDown className="w-5 h-5 text-red-400" />
              </div>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-3xl font-bold text-white mb-2">
                ₹{totalExpenses.toLocaleString('en-IN')}
              </div>
              <div className="flex items-center text-sm text-red-400">
                <TrendingUp className="w-4 h-4 mr-1" />
                5.1% from last month
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Overview Section */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <Card className="glassmorphism border-white/20 hover-lift fade-in" style={{ animationDelay: '0.3s' }}>
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-white">Income vs Expenses</CardTitle>
              <p className="text-white/60 text-sm">Last 6 months overview</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                  <YAxis stroke="rgba(255,255,255,0.7)" />
                  <Bar dataKey="income" fill="url(#incomeGradient)" radius={6} />
                  <Bar dataKey="expenses" fill="url(#expensesGradient)" radius={6} />
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#1d4ed8" />
                    </linearGradient>
                    <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="100%" stopColor="#dc2626" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in" style={{ animationDelay: '0.4s' }}>
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-white">Expense Breakdown</CardTitle>
              <p className="text-white/60 text-sm">Current month distribution</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {expenseBreakdown.map((item, index) => (
                  <div key={item.category} className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">{item.category}</span>
                      <span className="text-white/80 text-sm">₹{item.amount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000 ease-out`}
                        style={{ 
                          width: `${item.percentage}%`,
                          animationDelay: `${index * 0.1}s`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category Breakdown */}
        <Card className="glassmorphism border-white/20 hover-lift fade-in" style={{ animationDelay: '0.5s' }}>
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-white">Category Breakdown</CardTitle>
            <p className="text-white/60 text-sm">Click to filter transactions by category</p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <Badge
                  key={category}
                  variant="secondary"
                  className="px-6 py-3 rounded-full text-sm glassmorphism border-white/20 text-white hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-600/20 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:glow-effect"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}