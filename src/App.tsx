import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Area,
  AreaChart,
  RadialBarChart,
  RadialBar,
} from "recharts";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "./components/ui/avatar";
import { Badge } from "./components/ui/badge";
import { Progress } from "./components/ui/progress";
import { Switch } from "./components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu";
import {
  Home,
  CreditCard,
  BarChart3,
  Wallet,
  Target,
  Settings,
  Bell,
  Plus,
  Filter,
  Search,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownLeft,
  Apple,
  Chrome,
  Mail,
  Eye,
  EyeOff,
  Moon,
  Sun,
  Shield,
  Lock,
  Smartphone,
  Crown,
  CheckCircle,
  AlertTriangle,
  Calendar,
  MapPin,
  Coffee,
  Car,
  ShoppingBag,
  Zap,
  Wifi,
  Menu,
  X,
  Star,
  Gift,
  Plane,
  Camera,
  Heart,
  Sparkles,
} from "lucide-react";

// Mock data with enhanced colors
const mockTransactions = [
  { id: 1, merchant: "Starbucks Coffee", category: "Food & Dining", amount: -4.50, type: "expense", date: "2024-08-24", icon: Coffee, color: "from-orange-400 to-red-500" },
  { id: 2, merchant: "Salary Deposit", category: "Income", amount: 5200.00, type: "income", date: "2024-08-23", icon: TrendingUp, color: "from-green-400 to-emerald-500" },
  { id: 3, merchant: "Uber Ride", category: "Transportation", amount: -12.30, type: "expense", date: "2024-08-23", icon: Car, color: "from-blue-400 to-indigo-500" },
  { id: 4, merchant: "Amazon Purchase", category: "Shopping", amount: -89.99, type: "expense", date: "2024-08-22", icon: ShoppingBag, color: "from-purple-400 to-violet-500" },
  { id: 5, merchant: "Electricity Bill", category: "Utilities", amount: -145.20, type: "expense", date: "2024-08-21", icon: Zap, color: "from-yellow-400 to-orange-500" },
  { id: 6, merchant: "Netflix", category: "Entertainment", amount: -15.99, type: "expense", date: "2024-08-20", icon: Wifi, color: "from-red-400 to-pink-500" },
];

const spendingCategories = [
  { name: "Food & Dining", value: 450, color: "#f97316", gradient: "from-orange-400 to-red-500" },
  { name: "Transportation", value: 280, color: "#3b82f6", gradient: "from-blue-400 to-indigo-500" },
  { name: "Shopping", value: 520, color: "#8b5cf6", gradient: "from-purple-400 to-violet-500" },
  { name: "Utilities", value: 320, color: "#eab308", gradient: "from-yellow-400 to-orange-500" },
  { name: "Entertainment", value: 180, color: "#ef4444", gradient: "from-red-400 to-pink-500" },
];

const monthlyData = [
  { month: "Jan", income: 5200, expenses: 3800, savings: 1400 },
  { month: "Feb", income: 5200, expenses: 4100, savings: 1100 },
  { month: "Mar", income: 5500, expenses: 3900, savings: 1600 },
  { month: "Apr", income: 5200, expenses: 4200, savings: 1000 },
  { month: "May", income: 5200, expenses: 3700, savings: 1500 },
  { month: "Jun", income: 5800, expenses: 4000, savings: 1800 },
];

const accounts = [
  { name: "Chase Checking", type: "Checking", balance: 4250.30, change: 12.5, logo: "💳", gradient: "from-blue-500 to-cyan-500" },
  { name: "Savings Account", type: "Savings", balance: 15680.75, change: 156.80, logo: "🏦", gradient: "from-green-500 to-emerald-500" },
  { name: "Credit Card", type: "Credit", balance: -1240.50, change: -45.20, logo: "💎", gradient: "from-purple-500 to-violet-500" },
  { name: "Investment", type: "Investment", balance: 8950.25, change: 285.40, logo: "📈", gradient: "from-orange-500 to-red-500" },
];

const budgets = [
  { category: "Food & Dining", spent: 450, budget: 600, color: "from-orange-400 to-red-500", accent: "#f97316" },
  { category: "Transportation", spent: 280, budget: 400, color: "from-blue-400 to-indigo-500", accent: "#3b82f6" },
  { category: "Shopping", spent: 520, budget: 500, color: "from-purple-400 to-violet-500", accent: "#8b5cf6" },
  { category: "Entertainment", spent: 180, budget: 300, color: "from-red-400 to-pink-500", accent: "#ef4444" },
];

const goals = [
  { title: "Emergency Fund", target: 10000, current: 6800, deadline: "Dec 2024", icon: Shield, gradient: "from-green-500 to-emerald-500" },
  { title: "Vacation to Japan", target: 5000, current: 2100, deadline: "Jun 2025", icon: Plane, gradient: "from-blue-500 to-cyan-500" },
  { title: "New Camera", target: 1500, current: 890, deadline: "Oct 2024", icon: Camera, gradient: "from-purple-500 to-violet-500" },
  { title: "Wedding Fund", target: 15000, current: 4200, deadline: "Sep 2025", icon: Heart, gradient: "from-pink-500 to-rose-500" },
];

const notifications = [
  { id: 1, type: "reminder", title: "Credit card payment due in 3 days", time: "2 hours ago", icon: CreditCard },
  { id: 2, type: "achievement", title: "You've reached 70% of your savings goal!", time: "1 day ago", icon: Target },
  { id: 3, type: "alert", title: "Shopping budget exceeded by ₹20", time: "2 days ago", icon: AlertTriangle },
  { id: 4, type: "info", title: "Monthly report is ready", time: "3 days ago", icon: BarChart3 },
];

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const steps = [
    {
      title: "Welcome to FinanceTracker",
      subtitle: "Your journey to financial freedom starts here",
      content: (
        <div className="space-y-8 text-center">
          <div className="grid grid-cols-3 gap-4">
            <motion.div 
              className="enhanced-glass rounded-3xl p-8 card-hover cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <p className="text-sm font-medium text-slate-700">Track Expenses</p>
            </motion.div>
            <motion.div 
              className="enhanced-glass rounded-3xl p-8 card-hover cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <Target className="h-6 w-6 text-white" />
              </div>
              <p className="text-sm font-medium text-slate-700">Set Goals</p>
            </motion.div>
            <motion.div 
              className="enhanced-glass rounded-3xl p-8 card-hover cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <p className="text-sm font-medium text-slate-700">Grow Wealth</p>
            </motion.div>
          </div>
          <Button 
            onClick={() => setStep(1)} 
            className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-2xl floating-action font-semibold"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Get Started
          </Button>
        </div>
      )
    },
    {
      title: "Create Your Account",
      subtitle: "Join thousands of users managing their finances",
      content: (
        <div className="space-y-6">
          <Input
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="h-12 enhanced-glass border-slate-200 text-slate-900 placeholder:text-slate-500 rounded-2xl"
          />
          <Input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="h-12 enhanced-glass border-slate-200 text-slate-900 placeholder:text-slate-500 rounded-2xl"
          />
          <Input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="h-12 enhanced-glass border-slate-200 text-slate-900 placeholder:text-slate-500 rounded-2xl"
          />
          <div className="space-y-4">
            <Button 
              onClick={() => setStep(2)} 
              className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-2xl floating-action font-semibold"
            >
              Create Account
            </Button>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-3 text-slate-500 font-medium">Or continue with</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Button variant="outline" className="h-12 enhanced-glass border-slate-200 hover:bg-slate-50 rounded-2xl smooth-hover">
                <Chrome className="h-5 w-5" />
              </Button>
              <Button variant="outline" className="h-12 enhanced-glass border-slate-200 hover:bg-slate-50 rounded-2xl smooth-hover">
                <Apple className="h-5 w-5" />
              </Button>
              <Button variant="outline" className="h-12 enhanced-glass border-slate-200 hover:bg-slate-50 rounded-2xl smooth-hover">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "You're All Set!",
      subtitle: "Welcome to your financial dashboard",
      content: (
        <div className="space-y-8 text-center">
          <motion.div 
            className="enhanced-glass rounded-full h-32 w-32 mx-auto flex items-center justify-center animate-pulse-neon"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <CheckCircle className="h-16 w-16 text-green-600" />
          </motion.div>
          <div className="space-y-3">
            <p className="text-slate-700 leading-relaxed">Your account has been created successfully!</p>
            <p className="text-sm text-slate-500">Start tracking your expenses and achieving your financial goals.</p>
          </div>
          <Button 
            onClick={onComplete} 
            className="w-full h-12 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 rounded-2xl floating-action font-semibold"
          >
            <Home className="h-4 w-4 mr-2" />
            Enter Dashboard
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="w-full max-w-md"
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl overflow-hidden">
          <CardHeader className="text-center pb-8 pt-10">
            <CardTitle className="text-3xl font-bold text-slate-900 gradient-text">{steps[step].title}</CardTitle>
            <p className="text-slate-600 mt-2">{steps[step].subtitle}</p>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            {steps[step].content}
          </CardContent>
        </Card>
        
        {/* Progress indicator */}
        <div className="flex justify-center mt-8 space-x-3">
          {steps.map((_, index) => (
            <motion.div
              key={index}
              className={`h-2 w-8 rounded-full transition-all duration-300 ${
                index === step 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 neon-glow-blue' 
                  : 'bg-slate-300'
              }`}
              animate={{ scale: index === step ? 1.1 : 1 }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function DashboardPage() {
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  const monthlyIncome = monthlyData[monthlyData.length - 1].income;
  const monthlyExpenses = monthlyData[monthlyData.length - 1].expenses;
  const monthlySavings = monthlyIncome - monthlyExpenses;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Good morning, Alex!</h1>
          <p className="text-slate-600">Here's your financial overview for today</p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Avatar className="h-14 w-14 ring-4 ring-blue-100">
            <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white font-semibold">AM</AvatarFallback>
          </Avatar>
        </motion.div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-2"
        >
          <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-slate-600 font-medium">Total Balance</h3>
                <div className="p-2 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100">
                  <Eye className="h-5 w-5 text-blue-600" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-5xl font-bold text-slate-900">{formatCurrency(totalBalance)}</div>
                <div className="flex items-center">
                  <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-green-600 font-semibold">+12.5%</span>
                  <span className="text-slate-500 ml-2">from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
            <CardContent className="p-8 text-center">
              <div className="space-y-4">
                <div className="text-slate-600 font-medium">Monthly Savings</div>
                <div className="text-3xl font-bold text-slate-900">{formatCurrency(monthlySavings)}</div>
                <div className="text-blue-600 text-sm font-medium">Goal: ₹2,000</div>
                <div className="relative">
                  <Progress value={75} className="h-3 rounded-full progress-glow" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-20" style={{ width: '75%' }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Income", value: formatCurrency(monthlyIncome), color: "from-green-500 to-emerald-500", icon: TrendingUp },
          { label: "Expenses", value: formatCurrency(monthlyExpenses), color: "from-red-500 to-pink-500", icon: TrendingDown },
          { label: "Goals", value: "4 Active", color: "from-purple-500 to-violet-500", icon: Target },
          { label: "Budgets", value: "2 Exceeded", color: "from-blue-500 to-cyan-500", icon: BarChart3 },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Card className="enhanced-glass border-slate-200/50 rounded-2xl card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-xl bg-gradient-to-br ${stat.color.replace('500', '100')}`}>
                    <stat.icon className={`h-4 w-4 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`} />
                  </div>
                </div>
                <div className="text-slate-600 text-sm font-medium">{stat.label}</div>
                <div className={`text-xl font-bold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
            <CardHeader className="pb-4">
              <CardTitle className="text-slate-900 font-semibold">Spending Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      border: '1px solid rgba(15,23,42,0.1)',
                      borderRadius: '16px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                      color: '#1e293b'
                    }}
                  />
                  <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#incomeGradient)" />
                  <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#expenseGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
            <CardHeader className="pb-4">
              <CardTitle className="text-slate-900 font-semibold">Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={spendingCategories}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={120}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {spendingCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      border: '1px solid rgba(15,23,42,0.1)',
                      borderRadius: '16px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                      color: '#1e293b'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
          <CardHeader className="flex flex-row items-center justify-between pb-6">
            <CardTitle className="text-slate-900 font-semibold">Recent Transactions</CardTitle>
            <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTransactions.slice(0, 5).map((transaction, index) => (
                <motion.div 
                  key={transaction.id} 
                  className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50/50 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${transaction.color}`}>
                      <transaction.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-slate-900 font-semibold">{transaction.merchant}</p>
                      <p className="text-slate-500 text-sm">{transaction.category}</p>
                    </div>
                  </div>
                  <div className={`font-bold text-lg ${transaction.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                    {transaction.type === 'income' ? '+' : ''}{formatCurrency(transaction.amount)}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showAddDialog, setShowAddDialog] = useState(false);

  const categories = ["all", "Food & Dining", "Transportation", "Shopping", "Utilities", "Entertainment", "Income"];

  const filteredTransactions = useMemo(() => {
    return mockTransactions.filter(transaction => {
      const matchesSearch = transaction.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === "all" || transaction.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, filterCategory]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Transactions</h1>
          <p className="text-slate-600">Track all your financial activities</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="h-12 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-2xl floating-action font-semibold">
              <Plus className="h-5 w-5 mr-2" />
              Add Transaction
            </Button>
          </DialogTrigger>
          <DialogContent className="enhanced-glass border-slate-200/50 rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-slate-900 text-xl font-semibold">Add New Transaction</DialogTitle>
              <DialogDescription className="text-slate-600">
                Add a new income or expense transaction to track your finances
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 pt-4">
              <Input placeholder="Description" className="h-12 enhanced-glass border-slate-200 text-slate-900 rounded-2xl" />
              <Input type="number" placeholder="Amount" className="h-12 enhanced-glass border-slate-200 text-slate-900 rounded-2xl" />
              <Select>
                <SelectTrigger className="h-12 enhanced-glass border-slate-200 text-slate-900 rounded-2xl">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="food">Food & Dining</SelectItem>
                  <SelectItem value="transport">Transportation</SelectItem>
                  <SelectItem value="shopping">Shopping</SelectItem>
                  <SelectItem value="utilities">Utilities</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex gap-3">
                <Button className="flex-1 h-12 bg-green-600 hover:bg-green-700 rounded-2xl font-semibold">Add Income</Button>
                <Button className="flex-1 h-12 bg-red-600 hover:bg-red-700 rounded-2xl font-semibold">Add Expense</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="enhanced-glass border-slate-200/50 rounded-3xl">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
              <Input
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-12 pl-12 enhanced-glass border-slate-200 text-slate-900 placeholder:text-slate-500 rounded-2xl"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-48 h-12 enhanced-glass border-slate-200 text-slate-900 rounded-2xl">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Transaction List */}
      <Card className="enhanced-glass border-slate-200/50 rounded-3xl">
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100/50">
            {filteredTransactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-6 hover:bg-slate-50/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${transaction.color}`}>
                      <transaction.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-slate-900 font-semibold text-lg">{transaction.merchant}</p>
                      <p className="text-slate-500">{transaction.category}</p>
                      <p className="text-slate-400 text-sm">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold text-2xl ${transaction.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                      {transaction.type === 'income' ? '+' : ''}{formatCurrency(transaction.amount)}
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`border-slate-200 ${transaction.type === 'income' ? 'text-green-600' : 'text-red-500'} rounded-xl`}
                    >
                      {transaction.type}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Analytics & Insights</h1>
        <p className="text-slate-600">Deep dive into your financial patterns and trends</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Spent", value: "₹4,000", change: "+8%", changeType: "negative", icon: TrendingDown, gradient: "from-red-500 to-pink-500" },
          { label: "Average Daily", value: "₹167", change: "-5%", changeType: "positive", icon: BarChart3, gradient: "from-blue-500 to-cyan-500" },
          { label: "Largest Expense", value: "₹520", category: "Shopping", icon: ArrowUpRight, gradient: "from-purple-500 to-violet-500" },
          { label: "Savings Rate", value: "31%", status: "Excellent!", icon: TrendingUp, gradient: "from-green-500 to-emerald-500" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.gradient.replace('500', '100')}`}>
                    <stat.icon className={`h-6 w-6 bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent`} />
                  </div>
                </div>
                <div className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 
                  stat.changeType === 'negative' ? 'text-red-500' : 'text-slate-500'
                }`}>
                  {stat.change || stat.category || stat.status}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
            <CardHeader>
              <CardTitle className="text-slate-900 font-semibold">Spending Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      border: '1px solid rgba(15,23,42,0.1)',
                      borderRadius: '16px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                      color: '#1e293b'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="expenses" 
                    stroke="#ef4444" 
                    strokeWidth={4} 
                    dot={{ fill: '#ef4444', strokeWidth: 2, r: 6 }} 
                    activeDot={{ r: 8, stroke: '#ef4444', strokeWidth: 2 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="income" 
                    stroke="#10b981" 
                    strokeWidth={4} 
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: '#10b981', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
            <CardHeader>
              <CardTitle className="text-slate-900 font-semibold">Category Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={spendingCategories} layout="horizontal">
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255,255,255,0.95)',
                      border: '1px solid rgba(15,23,42,0.1)',
                      borderRadius: '16px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                      color: '#1e293b'
                    }}
                  />
                  <Bar dataKey="value" fill="#3b82f6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
          <CardHeader>
            <CardTitle className="text-slate-900 font-semibold">Smart Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Spending Pattern", desc: "You spend 23% more on weekends. Consider meal planning to reduce food expenses.", icon: TrendingUp, color: "blue" },
                { title: "Budget Goal", desc: "You're ₹200 under budget this month. Great job staying on track!", icon: Target, color: "green" },
                { title: "Forecast", desc: "At current pace, you might exceed your shopping budget by month-end.", icon: AlertTriangle, color: "yellow" },
              ].map((insight, index) => (
                <motion.div 
                  key={insight.title}
                  className={`p-6 rounded-3xl border ${
                    insight.color === 'blue' ? 'bg-blue-50 border-blue-200' :
                    insight.color === 'green' ? 'bg-green-50 border-green-200' :
                    'bg-yellow-50 border-yellow-200'
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center mb-4">
                    <insight.icon className={`h-6 w-6 mr-3 ${
                      insight.color === 'blue' ? 'text-blue-600' :
                      insight.color === 'green' ? 'text-green-600' :
                      'text-yellow-600'
                    }`} />
                    <span className={`font-semibold ${
                      insight.color === 'blue' ? 'text-blue-700' :
                      insight.color === 'green' ? 'text-green-700' :
                      'text-yellow-700'
                    }`}>{insight.title}</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{insight.desc}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function WalletPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Wallet & Accounts</h1>
          <p className="text-slate-600">Manage all your financial accounts in one place</p>
        </div>
        <Button className="h-12 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-2xl floating-action font-semibold">
          <Plus className="h-5 w-5 mr-2" />
          Add Account
        </Button>
      </div>

      {/* Account Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {accounts.map((account, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${account.gradient} flex items-center justify-center text-2xl`}>
                      {account.logo}
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-bold text-lg">{account.name}</h3>
                      <p className="text-slate-500">{account.type}</p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl">
                        <Menu className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="rounded-2xl">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Transfer Money</DropdownMenuItem>
                      <DropdownMenuItem>Edit Account</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                
                <div className="mb-6">
                  <div className="text-4xl font-bold text-slate-900 mb-2">
                    {formatCurrency(account.balance)}
                  </div>
                  <div className={`flex items-center ${account.change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {account.change >= 0 ? <TrendingUp className="h-5 w-5 mr-2" /> : <TrendingDown className="h-5 w-5 mr-2" />}
                    <span className="font-semibold">{account.change >= 0 ? '+' : ''}{formatCurrency(account.change)}</span>
                    <span className="text-slate-500 ml-2">this month</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button size="sm" variant="outline" className="flex-1 h-10 border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl">
                    Transfer
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 h-10 border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl">
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
          <CardHeader>
            <CardTitle className="text-slate-900 font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: ArrowUpRight, label: "Send Money", gradient: "from-blue-500 to-cyan-500" },
                { icon: ArrowDownLeft, label: "Request Money", gradient: "from-green-500 to-emerald-500" },
                { icon: CreditCard, label: "Pay Bills", gradient: "from-purple-500 to-violet-500" },
                { icon: Smartphone, label: "Mobile Recharge", gradient: "from-orange-500 to-red-500" },
              ].map((action, index) => (
                <motion.div key={action.label} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    variant="outline" 
                    className="h-24 w-full flex-col border-slate-200 text-slate-700 hover:bg-slate-50 rounded-2xl smooth-hover space-y-2"
                  >
                    <div className={`p-2 rounded-xl bg-gradient-to-br ${action.gradient.replace('500', '100')}`}>
                      <action.icon className={`h-6 w-6 bg-gradient-to-br ${action.gradient} bg-clip-text text-transparent`} />
                    </div>
                    <span className="text-sm font-medium">{action.label}</span>
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function BudgetPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Budget Management</h1>
          <p className="text-slate-600">Track and control your spending across categories</p>
        </div>
        <Button className="h-12 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-2xl floating-action font-semibold">
          <Plus className="h-5 w-5 mr-2" />
          Create Budget
        </Button>
      </div>

      {/* Budget Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
          <CardHeader>
            <CardTitle className="text-slate-900 font-semibold">August 2024 Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-slate-900 mb-2">₹1,750</div>
                <div className="text-slate-600 font-medium">Total Spent</div>
                <div className="text-green-600 text-sm font-semibold">₹250 under budget</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-slate-900 mb-2">₹2,000</div>
                <div className="text-slate-600 font-medium">Total Budget</div>
                <div className="text-blue-600 text-sm font-semibold">87.5% used</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-slate-900 mb-2">5 days</div>
                <div className="text-slate-600 font-medium">Remaining</div>
                <div className="text-purple-600 text-sm font-semibold">Until month end</div>
              </div>
            </div>
            <div className="relative">
              <Progress value={87.5} className="h-4 rounded-full progress-glow" />
              <div 
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-20" 
                style={{ width: '87.5%' }} 
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Budget Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {budgets.map((budget, index) => {
          const percentage = (budget.spent / budget.budget) * 100;
          const isOverBudget = percentage > 100;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${budget.color}`} />
                      <h3 className="text-slate-900 font-bold text-lg">{budget.category}</h3>
                    </div>
                    {isOverBudget && (
                      <Badge variant="destructive" className="bg-red-100 text-red-700 border-red-200 rounded-xl">
                        Over Budget
                      </Badge>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-slate-600">Spent: {formatCurrency(budget.spent)}</span>
                      <span className="text-slate-600">Budget: {formatCurrency(budget.budget)}</span>
                    </div>
                    
                    <div className="relative">
                      <Progress 
                        value={Math.min(percentage, 100)} 
                        className={`h-3 rounded-full ${isOverBudget ? 'bg-red-100' : ''}`}
                      />
                      <div 
                        className={`absolute inset-0 rounded-full bg-gradient-to-r ${budget.color} opacity-30`}
                        style={{ width: `${Math.min(percentage, 100)}%` }} 
                      />
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className={`text-sm font-medium ${isOverBudget ? 'text-red-500' : 'text-slate-600'}`}>
                        {percentage.toFixed(1)}% used
                      </span>
                      <span className="text-slate-900 font-bold">
                        {formatCurrency(budget.budget - budget.spent)} left
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Budget Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
          <CardHeader>
            <CardTitle className="text-slate-900 font-semibold">Budget Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <motion.div 
                className="flex items-center p-6 bg-red-50 rounded-3xl border border-red-200"
                whileHover={{ scale: 1.01 }}
              >
                <AlertTriangle className="h-6 w-6 text-red-600 mr-4" />
                <div>
                  <p className="text-slate-900 font-semibold">Shopping budget exceeded</p>
                  <p className="text-slate-600">You've spent ₹20 more than your ₹500 shopping budget</p>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-center p-6 bg-yellow-50 rounded-3xl border border-yellow-200"
                whileHover={{ scale: 1.01 }}
              >
                <AlertTriangle className="h-6 w-6 text-yellow-600 mr-4" />
                <div>
                  <p className="text-slate-900 font-semibold">Food budget at 75%</p>
                  <p className="text-slate-600">You're approaching your monthly food budget limit</p>
                </div>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function GoalsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Savings Goals</h1>
          <p className="text-slate-600">Track your progress towards financial milestones</p>
        </div>
        <Button className="h-12 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-2xl floating-action font-semibold">
          <Plus className="h-5 w-5 mr-2" />
          Create Goal
        </Button>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((goal, index) => {
          const percentage = (goal.current / goal.target) * 100;
          const isCloseToGoal = percentage >= 75;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${goal.gradient}`}>
                        <goal.icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-slate-900 font-bold text-xl">{goal.title}</h3>
                        <p className="text-slate-500">Target by {goal.deadline}</p>
                      </div>
                    </div>
                    {isCloseToGoal && (
                      <Badge className="bg-green-100 text-green-700 border-green-200 rounded-xl">
                        <Star className="h-3 w-3 mr-1" />
                        Almost there!
                      </Badge>
                    )}
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-3">
                        <span className="text-slate-600 font-medium">Progress</span>
                        <span className="text-slate-900 font-bold text-lg">{percentage.toFixed(1)}%</span>
                      </div>
                      <div className="relative">
                        <Progress value={percentage} className="h-4 rounded-full progress-glow" />
                        <div 
                          className={`absolute inset-0 rounded-full bg-gradient-to-r ${goal.gradient} opacity-30`}
                          style={{ width: `${percentage}%` }} 
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-slate-600">Saved: {formatCurrency(goal.current)}</span>
                      <span className="text-slate-600">Target: {formatCurrency(goal.target)}</span>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-3xl font-bold text-slate-900 mb-2">
                        {formatCurrency(goal.target - goal.current)}
                      </div>
                      <div className="text-slate-600">remaining to reach goal</div>
                    </div>
                    
                    {isCloseToGoal && (
                      <motion.div 
                        className="p-4 bg-green-50 rounded-2xl border border-green-200"
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <p className="text-green-700 text-sm text-center font-medium">
                          🎉 Keep it up! You're so close to achieving this goal!
                        </p>
                      </motion.div>
                    )}
                    
                    <Button 
                      variant="outline" 
                      className="w-full h-12 border-slate-200 text-slate-700 hover:bg-slate-50 rounded-2xl smooth-hover font-semibold"
                    >
                      Add Money
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Goal Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
          <CardHeader>
            <CardTitle className="text-slate-900 font-semibold">Suggested Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Shield, title: "Emergency Fund", desc: "Build a safety net for unexpected expenses", gradient: "from-green-500 to-emerald-500" },
                { icon: Gift, title: "Holiday Fund", desc: "Save for your next vacation or holiday", gradient: "from-purple-500 to-violet-500" },
                { icon: Star, title: "Dream Purchase", desc: "Save for that special item you've been wanting", gradient: "from-blue-500 to-cyan-500" },
              ].map((suggestion, index) => (
                <motion.div 
                  key={suggestion.title}
                  className="p-6 border border-slate-200 rounded-3xl smooth-hover cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center mb-4">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${suggestion.gradient.replace('500', '100')} mr-4`}>
                      <suggestion.icon className={`h-6 w-6 bg-gradient-to-br ${suggestion.gradient} bg-clip-text text-transparent`} />
                    </div>
                    <span className="text-slate-900 font-bold">{suggestion.title}</span>
                  </div>
                  <p className="text-slate-600 mb-4 leading-relaxed">{suggestion.desc}</p>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl font-semibold"
                  >
                    Start Goal
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function NotificationsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Notifications</h1>
          <p className="text-slate-600">Stay updated with your financial activities</p>
        </div>
        <Button variant="outline" className="h-12 px-6 border-slate-200 text-slate-700 hover:bg-slate-50 rounded-2xl font-semibold">
          Mark All Read
        </Button>
      </div>

      {/* Notification List */}
      <Card className="enhanced-glass border-slate-200/50 rounded-3xl">
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100/50">
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 hover:bg-slate-50/30 transition-colors"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-2xl ${
                    notification.type === 'achievement' ? 'bg-green-100' :
                    notification.type === 'alert' ? 'bg-red-100' :
                    notification.type === 'reminder' ? 'bg-blue-100' :
                    'bg-gray-100'
                  }`}>
                    <notification.icon className={`h-6 w-6 ${
                      notification.type === 'achievement' ? 'text-green-600' :
                      notification.type === 'alert' ? 'text-red-600' :
                      notification.type === 'reminder' ? 'text-blue-600' :
                      'text-gray-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-900 font-semibold text-lg">{notification.title}</p>
                    <p className="text-slate-500">{notification.time}</p>
                  </div>
                  <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse-neon" />
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
          <CardHeader>
            <CardTitle className="text-slate-900 font-semibold">Notification Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { title: "Budget Alerts", desc: "Get notified when you exceed budgets", defaultChecked: true },
                { title: "Goal Achievements", desc: "Celebrate when you reach savings goals", defaultChecked: true },
                { title: "Payment Reminders", desc: "Remind me of upcoming bill payments", defaultChecked: true },
                { title: "Weekly Reports", desc: "Receive weekly spending summaries", defaultChecked: false },
              ].map((setting, index) => (
                <div key={setting.title} className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-900 font-semibold">{setting.title}</p>
                    <p className="text-slate-500 text-sm">{setting.desc}</p>
                  </div>
                  <Switch defaultChecked={setting.defaultChecked} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function ProfilePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [biometrics, setBiometrics] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Profile & Settings</h1>
        <p className="text-slate-600">Manage your account and app preferences</p>
      </div>

      {/* Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
          <CardContent className="p-8">
            <div className="flex items-center space-x-8">
              <motion.div whileHover={{ scale: 1.05 }}>
                <Avatar className="h-32 w-32 ring-4 ring-blue-100">
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-2xl font-bold">AM</AvatarFallback>
                </Avatar>
              </motion.div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Alex Morgan</h2>
                <p className="text-slate-600 text-lg">alex.morgan@email.com</p>
                <p className="text-slate-500">Member since January 2024</p>
                <div className="flex items-center mt-4">
                  <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 px-4 py-2 rounded-xl">
                    <Crown className="h-4 w-4 mr-2" />
                    Premium Member
                  </Badge>
                </div>
              </div>
              <Button variant="outline" className="h-12 px-6 border-slate-200 text-slate-700 hover:bg-slate-50 rounded-2xl font-semibold">
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Security Settings */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
            <CardHeader>
              <CardTitle className="text-slate-900 font-semibold flex items-center">
                <Shield className="h-6 w-6 mr-3" />
                Security & Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-900 font-semibold">Two-Factor Authentication</p>
                  <p className="text-slate-500 text-sm">Add extra security to your account</p>
                </div>
                <Button size="sm" variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl">
                  Setup
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-900 font-semibold">Biometric Login</p>
                  <p className="text-slate-500 text-sm">Use fingerprint or face ID</p>
                </div>
                <Switch checked={biometrics} onCheckedChange={setBiometrics} />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-900 font-semibold">Change Password</p>
                  <p className="text-slate-500 text-sm">Update your account password</p>
                </div>
                <Button size="sm" variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl">
                  Change
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* App Settings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="enhanced-glass border-slate-200/50 rounded-3xl card-hover">
            <CardHeader>
              <CardTitle className="text-slate-900 font-semibold flex items-center">
                <Settings className="h-6 w-6 mr-3" />
                App Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-900 font-semibold">Dark Mode</p>
                  <p className="text-slate-500 text-sm">Use dark theme</p>
                </div>
                <Switch checked={darkMode} onCheckedChange={setDarkMode} />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-900 font-semibold">Push Notifications</p>
                  <p className="text-slate-500 text-sm">Receive app notifications</p>
                </div>
                <Switch checked={notifications} onCheckedChange={setNotifications} />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-900 font-semibold">Currency</p>
                  <p className="text-slate-500 text-sm">Indian Rupee (₹)</p>
                </div>
                <Button size="sm" variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl">
                  Change
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Premium Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="enhanced-glass border-slate-200/50 rounded-3xl bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200 card-hover">
          <CardHeader>
            <CardTitle className="text-slate-900 font-semibold flex items-center">
              <Crown className="h-6 w-6 mr-3 text-yellow-600" />
              Premium Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { emoji: "📊", title: "Advanced Analytics", desc: "Detailed insights and forecasting" },
                { emoji: "🔄", title: "Auto-categorization", desc: "Smart transaction categorization" },
                { emoji: "📈", title: "Investment Tracking", desc: "Monitor your portfolio performance" },
              ].map((feature, index) => (
                <motion.div 
                  key={feature.title}
                  className="text-center p-6"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl mb-4">{feature.emoji}</div>
                  <h3 className="text-slate-900 font-bold mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button className="h-12 px-8 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white rounded-2xl floating-action font-semibold">
                <Sparkles className="h-5 w-5 mr-2" />
                Upgrade to Premium
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function Sidebar({ activeTab, onTabChange }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "transactions", label: "Transactions", icon: CreditCard },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "budget", label: "Budget", icon: Target },
    { id: "goals", label: "Goals", icon: Target },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "profile", label: "Profile", icon: Settings },
  ];

  return (
    <div className={`${isCollapsed ? 'w-20' : 'w-72'} enhanced-glass border-r border-slate-200/50 transition-all duration-300 flex flex-col`}>
      <div className="p-6 border-b border-slate-200/50">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div>
              <h2 className="text-2xl font-bold gradient-text">FinanceTracker</h2>
              <p className="text-slate-500 text-sm font-medium">Modern & Minimal</p>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navItems.map((item) => (
            <motion.div key={item.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant={activeTab === item.id ? "secondary" : "ghost"}
                className={`w-full justify-start h-12 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-2xl font-medium transition-all ${
                  activeTab === item.id ? 'bg-slate-100 text-slate-900 neon-border' : ''
                } ${isCollapsed ? 'px-3' : 'px-4'}`}
                onClick={() => onTabChange(item.id)}
              >
                <item.icon className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
                {!isCollapsed && item.label}
              </Button>
            </motion.div>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("onboarding");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleOnboardingComplete = () => {
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />;
      case "transactions":
        return <TransactionsPage />;
      case "analytics":
        return <AnalyticsPage />;
      case "wallet":
        return <WalletPage />;
      case "budget":
        return <BudgetPage />;
      case "goals":
        return <GoalsPage />;
      case "notifications":
        return <NotificationsPage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <DashboardPage />;
    }
  };

  if (!isAuthenticated) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="h-screen flex">
      <Sidebar activeTab={currentPage} onTabChange={setCurrentPage} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}