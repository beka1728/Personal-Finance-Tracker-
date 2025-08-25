import { TrendingUp, TrendingDown, IndianRupee, Calendar, Target, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { useState } from "react";
import { ModernTabBar } from "./ModernTabBar";
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  Legend,
  Tooltip
} from "recharts";

const monthlyTrends = [
  { month: "Jul", income: 436800, expenses: 319200, savings: 117600 },  // Converting from dollars
  { month: "Aug", income: 420000, expenses: 344400, savings: 75600 },
  { month: "Sep", income: 462000, expenses: 302400, savings: 159600 },
  { month: "Oct", income: 487200, expenses: 352800, savings: 134400 },
  { month: "Nov", income: 436800, expenses: 327600, savings: 109200 },
  { month: "Dec", income: 504000, expenses: 344400, savings: 159600 },
];

const categorySpending = [
  { category: "Food & Dining", amount: 100800, percentage: 30, color: "#3b82f6" },
  { category: "Transportation", amount: 67200, percentage: 20, color: "#ef4444" },
  { category: "Shopping", amount: 50400, percentage: 15, color: "#f59e0b" },
  { category: "Entertainment", amount: 33600, percentage: 10, color: "#8b5cf6" },
  { category: "Bills & Utilities", amount: 42000, percentage: 12.5, color: "#10b981" },
  { category: "Healthcare", amount: 25200, percentage: 7.5, color: "#f97316" },
  { category: "Other", amount: 16800, percentage: 5, color: "#6b7280" },
];

const weeklySpending = [
  { day: "Mon", amount: 3780 },   // Converting from dollars
  { day: "Tue", amount: 5208 },
  { day: "Wed", amount: 3192 },
  { day: "Thu", amount: 5964 },
  { day: "Fri", amount: 7476 },
  { day: "Sat", amount: 10416 },
  { day: "Sun", amount: 4704 },
];

const incomeBreakdown = [
  { source: "Primary Job", amount: 420000, percentage: 83.3 },  // Converting from dollars
  { source: "Freelancing", amount: 67200, percentage: 13.3 },
  { source: "Investments", amount: 16800, percentage: 3.3 },
];

const insights = [
  {
    type: "warning",
    title: "High Entertainment Spending",
    description: "Your entertainment spending is 25% higher than last month",
    icon: AlertCircle,
    color: "text-orange-400"
  },
  {
    type: "positive",
    title: "Great Savings Rate",
    description: "You've saved 32% of your income this month",
    icon: TrendingUp,
    color: "text-green-400"
  },
  {
    type: "info",
    title: "Weekend Spending Pattern",
    description: "75% of discretionary spending happens on weekends",
    icon: Calendar,
    color: "text-blue-400"
  },
];

export function Analytics() {
  const [activeTab, setActiveTab] = useState("trends");
  
  const currentMonthSavings = 159600;    // Converting from dollars
  const previousMonthSavings = 109200;
  const savingsChange = ((currentMonthSavings - previousMonthSavings) / previousMonthSavings) * 100;

  const currentMonthExpenses = 344400;
  const previousMonthExpenses = 327600;
  const expensesChange = ((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses) * 100;

  return (
    <div className="flex-1 p-6 overflow-auto relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-cyan-400/5 to-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-indigo-400/5 to-purple-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent mb-2">
              Analytics
            </h1>
            <p className="text-white/60">Deep insights into your financial patterns</p>
          </div>
          <div className="flex gap-3">
            <Badge variant="outline" className="px-4 py-2 glassmorphism border-white/20 text-white/80">Last 6 Months</Badge>
            <Badge variant="outline" className="px-4 py-2 glassmorphism border-white/20 text-white/80">All Categories</Badge>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Monthly Savings</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold text-white">
                  ₹{currentMonthSavings.toLocaleString('en-IN')}
                </div>
                <div className={`flex items-center text-sm ${savingsChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {savingsChange >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {Math.abs(savingsChange).toFixed(1)}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.1s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Expense Change</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold text-white">
                  ₹{currentMonthExpenses.toLocaleString('en-IN')}
                </div>
                <div className={`flex items-center text-sm ${expensesChange >= 0 ? 'text-red-400' : 'text-green-400'}`}>
                  {expensesChange >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {Math.abs(expensesChange).toFixed(1)}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Avg Daily Spending</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-2xl font-bold text-white">
                ₹{Math.round(currentMonthExpenses / 30).toLocaleString('en-IN')}
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.3s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Savings Rate</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-2xl font-bold text-white">
                32%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="w-full mb-8">
          <ModernTabBar
            tabs={[
              { id: "trends", label: "Trends" },
              { id: "categories", label: "Categories" },
              { id: "patterns", label: "Patterns" }
            ]}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            className="mb-6"
          />

          {activeTab === "trends" && (
            <div className="fade-in">
              <div className="grid grid-cols-2 gap-6">
                <Card className="glassmorphism border-white/20 hover-lift">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white">Income, Expenses & Savings Trend</CardTitle>
                    <p className="text-white/60 text-sm">6-month financial overview</p>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthlyTrends}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                        <YAxis stroke="rgba(255,255,255,0.7)" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(0,0,0,0.8)', 
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '12px',
                            color: 'white'
                          }}
                        />
                        <Legend />
                        <Line 
                          type="monotone" 
                          dataKey="income" 
                          stroke="#3b82f6" 
                          strokeWidth={3}
                          name="Income"
                          dot={{ fill: '#3b82f6', strokeWidth: 2, r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="expenses" 
                          stroke="#ef4444" 
                          strokeWidth={3}
                          name="Expenses"
                          dot={{ fill: '#ef4444', strokeWidth: 2, r: 6 }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="savings" 
                          stroke="#10b981" 
                          strokeWidth={3}
                          name="Savings"
                          dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="glassmorphism border-white/20 hover-lift">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white">Income Sources</CardTitle>
                    <p className="text-white/60 text-sm">Revenue breakdown analysis</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {incomeBreakdown.map((source, index) => (
                        <div key={index} className="relative">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white font-medium">{source.source}</span>
                            <span className="text-white/80">₹{source.amount.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-1000 ease-out glow-effect"
                              style={{ 
                                width: `${source.percentage}%`,
                                animationDelay: `${index * 0.2}s`
                              }}
                            />
                          </div>
                          <div className="text-right mt-1">
                            <span className="text-xs text-white/60">{source.percentage.toFixed(1)}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "categories" && (
            <div className="fade-in">
              <div className="grid grid-cols-2 gap-6">
                <Card className="glassmorphism border-white/20 hover-lift">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white">Spending by Category</CardTitle>
                    <p className="text-white/60 text-sm">Monthly expense distribution</p>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={categorySpending}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={120}
                          paddingAngle={5}
                          dataKey="amount"
                        >
                          {categorySpending.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'rgba(0,0,0,0.8)', 
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '12px',
                            color: 'white'
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="glassmorphism border-white/20 hover-lift">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white">Category Breakdown</CardTitle>
                    <p className="text-white/60 text-sm">Detailed spending analysis</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {categorySpending.map((category, index) => (
                        <div key={index} className="flex items-center justify-between p-3 glassmorphism border-white/10 rounded-lg hover:bg-white/5 transition-all duration-300">
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-4 h-4 rounded-full glow-effect" 
                              style={{ backgroundColor: category.color }}
                            />
                            <span className="text-white font-medium">{category.category}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-white font-semibold">₹{category.amount.toLocaleString('en-IN')}</div>
                            <div className="text-xs text-white/60">{category.percentage}%</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "patterns" && (
            <div className="fade-in">
              <Card className="glassmorphism border-white/20 hover-lift">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-white">Weekly Spending Pattern</CardTitle>
                  <p className="text-white/60 text-sm">Analyze your spending habits by day of the week</p>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={weeklySpending}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="day" stroke="rgba(255,255,255,0.7)" />
                      <YAxis stroke="rgba(255,255,255,0.7)" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0,0,0,0.8)', 
                          border: '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '12px',
                          color: 'white'
                        }}
                      />
                      <Bar dataKey="amount" fill="url(#barGradient)" radius={8} />
                      <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#1d4ed8" />
                        </linearGradient>
                      </defs>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Insights Section */}
        <Card className="glassmorphism border-white/20 hover-lift fade-in">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-white">Financial Insights</CardTitle>
            <p className="text-white/60 text-sm">AI-powered recommendations for your financial health</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-6">
              {insights.map((insight, index) => {
                const Icon = insight.icon;
                return (
                  <div key={index} className="glassmorphism border-white/20 p-6 rounded-xl hover:bg-white/5 transition-all duration-300 group fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 glassmorphism border-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className={`w-6 h-6 ${insight.color}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white mb-2 group-hover:text-blue-200 transition-colors duration-300">{insight.title}</h4>
                        <p className="text-sm text-white/70">{insight.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}