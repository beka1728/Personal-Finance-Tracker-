import { Search, Plus, Upload, ShoppingBag, Car, Home, Coffee, Gamepad2, IndianRupee, Filter } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { AddTransactionDialog } from "./AddTransactionDialog";
import { ModernTabBar } from "./ModernTabBar";

const todayTransactions = [
  {
    id: 1,
    merchant: "Starbucks Coffee",
    category: "Food & Dining",
    time: "2:30 PM",
    amount: -714,  // $8.50 * 84 (approx exchange rate)
    icon: Coffee,
    type: "expense"
  },
  {
    id: 2,
    merchant: "Salary Deposit",
    category: "Income",
    time: "9:00 AM",
    amount: 294000,  // $3500 * 84
    icon: IndianRupee,
    type: "income"
  },
  {
    id: 3,
    merchant: "Amazon Purchase",
    category: "Shopping",
    time: "11:45 AM",
    amount: -3863,  // $45.99 * 84
    icon: ShoppingBag,
    type: "expense"
  },
];

const yesterdayTransactions = [
  {
    id: 4,
    merchant: "Uber Ride",
    category: "Transportation",
    time: "6:15 PM",
    amount: -1050,  // $12.50 * 84
    icon: Car,
    type: "expense"
  },
  {
    id: 5,
    merchant: "Monthly Rent",
    category: "Housing",
    time: "8:00 AM",
    amount: -100800,  // $1200 * 84
    icon: Home,
    type: "expense"
  },
  {
    id: 6,
    merchant: "Netflix Subscription",
    category: "Entertainment",
    time: "7:30 PM",
    amount: -1343,  // $15.99 * 84
    icon: Gamepad2,
    type: "expense"
  },
];

interface TransactionItemProps {
  transaction: {
    id: number;
    merchant: string;
    category: string;
    time: string;
    amount: number;
    icon: any;
    type: string;
  };
  index: number;
}

function TransactionItem({ transaction, index }: TransactionItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = transaction.icon;
  const isIncome = transaction.type === "income";
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 100);
    return () => clearTimeout(timer);
  }, [index]);
  
  return (
    <div className={`flex items-center justify-between p-4 transition-all duration-500 hover:bg-white/5 group relative ${isVisible ? 'slide-in' : 'opacity-0 translate-y-4'}`}>
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 glassmorphism rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${isIncome ? 'border-green-500/30' : 'border-red-500/30'}`}>
          <Icon className={`w-6 h-6 ${isIncome ? 'text-green-400' : 'text-red-400'}`} />
        </div>
        <div>
          <div className="text-white font-medium text-base">{transaction.merchant}</div>
          <div className="text-white/60 text-sm">{transaction.category}</div>
        </div>
      </div>
      <div className="text-right">
        <div className={`font-semibold text-lg ${isIncome ? "text-green-400 glow-effect" : "text-red-400"} transition-all duration-300`}>
          {isIncome ? "+" : ""}₹{Math.abs(transaction.amount).toLocaleString('en-IN')}
        </div>
        <div className="text-white/60 text-sm">{transaction.time}</div>
      </div>
    </div>
  );
}

export function Transactions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  
  const allTransactions = [...todayTransactions, ...yesterdayTransactions];
  const incomeTransactions = allTransactions.filter(t => t.type === "income");
  const expenseTransactions = allTransactions.filter(t => t.type === "expense");

  const filterTransactions = (transactions: any[]) => {
    return transactions.filter(transaction =>
      transaction.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <div className="h-full flex flex-col relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 right-32 w-48 h-48 bg-gradient-to-br from-green-400/5 to-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-32 left-32 w-64 h-64 bg-gradient-to-br from-purple-400/5 to-pink-600/5 rounded-full blur-3xl" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col p-6">
        {/* Top Bar - Fixed */}
        <div className="flex justify-between items-center mb-8 flex-shrink-0">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent mb-2">
              Transactions
            </h1>
            <p className="text-white/60">Track your financial activities</p>
          </div>
          <div className="flex gap-3">
            <AddTransactionDialog />
            <Button variant="outline" className="glassmorphism border-white/20 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105">
              <Upload className="w-5 h-5 mr-2" />
              Import Transactions
            </Button>
          </div>
        </div>

        {/* Search Bar - Fixed */}
        <div className="relative mb-6 flex-shrink-0">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
          <Input
            placeholder="Search transactions, merchants, or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-12 glassmorphism border-white/20 text-white placeholder:text-white/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 py-4 text-base rounded-xl"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white hover:bg-white/10 rounded-lg"
          >
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Tabs - Scrollable Content */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Modern Tab Bar */}
          <ModernTabBar
            tabs={[
              { id: "all", label: "All Transactions", count: allTransactions.length },
              { id: "income", label: "Income", count: incomeTransactions.length },
              { id: "expenses", label: "Expenses", count: expenseTransactions.length }
            ]}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            className="mb-6 flex-shrink-0"
          />

          {/* Scrollable Tab Content */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === "all" && (
              <div className="space-y-6 fade-in">
                {/* Today */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 pulse-glow" />
                    Today
                  </h3>
                  <Card className="glassmorphism border-white/20 overflow-hidden hover-lift">
                    {filterTransactions(todayTransactions).map((transaction, index) => (
                      <TransactionItem key={transaction.id} transaction={transaction} index={index} />
                    ))}
                    {filterTransactions(todayTransactions).length === 0 && (
                      <div className="p-8 text-center text-white/60">
                        No transactions found for today
                      </div>
                    )}
                  </Card>
                </div>

                {/* Yesterday */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 pulse-glow" />
                    Yesterday
                  </h3>
                  <Card className="glassmorphism border-white/20 overflow-hidden hover-lift">
                    {filterTransactions(yesterdayTransactions).map((transaction, index) => (
                      <TransactionItem key={transaction.id} transaction={transaction} index={index + 3} />
                    ))}
                    {filterTransactions(yesterdayTransactions).length === 0 && (
                      <div className="p-8 text-center text-white/60">
                        No transactions found for yesterday
                      </div>
                    )}
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "income" && (
              <div className="space-y-6 fade-in">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3 pulse-glow" />
                    Income Transactions
                  </h3>
                  <Card className="glassmorphism border-white/20 overflow-hidden hover-lift">
                    {filterTransactions(incomeTransactions).length > 0 ? (
                      filterTransactions(incomeTransactions).map((transaction, index) => (
                        <TransactionItem key={transaction.id} transaction={transaction} index={index} />
                      ))
                    ) : (
                      <div className="p-12 text-center">
                        <IndianRupee className="w-16 h-16 text-green-400/50 mx-auto mb-4" />
                        <p className="text-white/60 text-lg">No income transactions found</p>
                      </div>
                    )}
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "expenses" && (
              <div className="space-y-6 fade-in">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3 pulse-glow" />
                    Expense Transactions
                  </h3>
                  <Card className="glassmorphism border-white/20 overflow-hidden hover-lift">
                    {filterTransactions(expenseTransactions).length > 0 ? (
                      filterTransactions(expenseTransactions).map((transaction, index) => (
                        <TransactionItem key={transaction.id} transaction={transaction} index={index} />
                      ))
                    ) : (
                      <div className="p-12 text-center">
                        <ShoppingBag className="w-16 h-16 text-red-400/50 mx-auto mb-4" />
                        <p className="text-white/60 text-lg">No expense transactions found</p>
                      </div>
                    )}
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}