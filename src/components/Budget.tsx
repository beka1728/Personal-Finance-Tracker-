import { Plus, AlertTriangle, TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { AddBudgetDialog } from "./AddBudgetDialog";
import { BudgetCard } from "./budget/BudgetCard";
import { BudgetAlert } from "./budget/BudgetAlert";
import { budgets, monthlyBudgetData, budgetAlerts } from "./budget/budgetData";
import { calculateTotals } from "./budget/budgetHelpers";

export function Budget() {
  const { totalBudgeted, totalSpent, totalRemaining, overBudgetCount } = calculateTotals(budgets);

  return (
    <div className="flex-1 p-6 overflow-auto relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-green-400/5 to-emerald-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-blue-400/5 to-cyan-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent mb-2">
              Budget Management
            </h1>
            <p className="text-white/60">Track and manage your monthly spending limits</p>
          </div>
          <AddBudgetDialog />
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Total Budgeted</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-2xl font-bold text-white">
                ₹{totalBudgeted.toLocaleString('en-IN')}
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.1s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Total Spent</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-2xl font-bold text-white">
                ₹{totalSpent.toLocaleString('en-IN')}
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Remaining</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                ₹{Math.abs(totalRemaining).toLocaleString('en-IN')}
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.3s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Over Budget</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className={`text-2xl font-bold ${overBudgetCount > 0 ? 'text-red-400' : 'text-green-400'}`}>
                {overBudgetCount} categories
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Budget Alerts */}
        {budgetAlerts.length > 0 && (
          <Card className="glassmorphism border-white/20 hover-lift fade-in mb-8" style={{ animationDelay: '0.4s' }}>
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-white flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-yellow-400" />
                Budget Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {budgetAlerts.map((alert, index) => (
                  <BudgetAlert key={alert.id} alert={alert} index={index} />
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Budget Categories */}
        <Tabs defaultValue="categories" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 glassmorphism border-white/20 p-2 rounded-xl">
            <TabsTrigger 
              value="categories" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500/30 data-[state=active]:to-purple-600/30 data-[state=active]:text-white text-white/70 rounded-lg transition-all duration-300 py-3 font-medium"
            >
              Budget Categories
            </TabsTrigger>
            <TabsTrigger 
              value="overview" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500/30 data-[state=active]:to-emerald-600/30 data-[state=active]:text-white text-white/70 rounded-lg transition-all duration-300 py-3 font-medium"
            >
              Monthly Overview
            </TabsTrigger>
          </TabsList>

          <TabsContent value="categories" className="fade-in">
            <div className="grid grid-cols-2 gap-6">
              {budgets.map((budget, index) => (
                <BudgetCard key={budget.id} budget={budget} index={index} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="overview" className="fade-in">
            <Card className="glassmorphism border-white/20 hover-lift">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-white">Monthly Budget Performance</CardTitle>
                <p className="text-white/60 text-sm">Track your budget vs actual spending over time</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {monthlyBudgetData.map((month, index) => (
                    <div key={month.month} className="flex items-center justify-between p-4 glassmorphism border-white/10 rounded-lg hover:bg-white/5 transition-all duration-300 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 glassmorphism border-white/20 rounded-xl flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                          <div className="text-white font-medium">{month.month}</div>
                          <div className="text-white/60 text-sm">
                            Budget: ₹{month.budgeted.toLocaleString('en-IN')} • Actual: ₹{month.actual.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold flex items-center gap-2 ${month.difference >= 0 ? 'text-red-400' : 'text-green-400'}`}>
                          {month.difference >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          ₹{Math.abs(month.difference).toLocaleString('en-IN')}
                        </div>
                        <div className="text-xs text-white/60">
                          {month.difference >= 0 ? 'Over Budget' : 'Under Budget'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}