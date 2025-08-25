import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, ProgressBar } from "recharts";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Trophy, 
  Flame, 
  Star, 
  Zap, 
  Crown,
  Plus,
  Laptop,
  Plane,
  Shield,
  IndianRupee
} from "lucide-react";

const summaryData = [
  {
    title: "Total Balance",
    amount: 2456789,
    icon: Wallet,
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    change: "+12.5%"
  },
  {
    title: "Monthly Income",
    amount: 850000,
    icon: TrendingUp,
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50",
    change: "+8.2%"
  },
  {
    title: "Monthly Expenses",
    amount: 456230,
    icon: TrendingDown,
    color: "from-red-500 to-red-600",
    bgColor: "bg-red-50",
    change: "-3.1%"
  },
  {
    title: "Savings This Month",
    amount: 393770,
    icon: Target,
    color: "from-yellow-500 to-yellow-600",
    bgColor: "bg-yellow-50",
    change: "+15.8%"
  }
];

const goalProgress = [
  { name: "Completed", value: 60, color: "#14B8A6" },
  { name: "Remaining", value: 40, color: "rgba(255, 255, 255, 0.2)" }
];

const badges = [
  {
    id: 1,
    title: "Goal Crusher",
    emoji: "🏆",
    description: "Achieved 3 savings goals",
    earned: true,
    color: "bg-gradient-to-r from-yellow-400 to-orange-500"
  },
  {
    id: 2,
    title: "Budget Hero",
    emoji: "💰",
    description: "Stayed under budget for 30 days",
    earned: true,
    color: "bg-gradient-to-r from-green-400 to-emerald-500"
  },
  {
    id: 3,
    title: "Debt Slayer",
    emoji: "⚡",
    description: "Paid off a major debt",
    earned: false,
    color: "bg-gradient-to-r from-purple-400 to-indigo-500"
  },
  {
    id: 4,
    title: "Savings Streak",
    emoji: "🔥",
    description: "Saved money for 7 days straight",
    earned: true,
    color: "bg-gradient-to-r from-red-400 to-pink-500"
  }
];

const savingsGoals = [
  {
    id: 1,
    title: "MacBook Pro",
    target: 300000,
    saved: 135000,
    icon: Laptop,
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50"
  },
  {
    id: 2,
    title: "Japan Trip",
    target: 500000,
    saved: 300000,
    icon: Plane,
    color: "from-pink-500 to-rose-600",
    bgColor: "bg-pink-50"
  },
  {
    id: 3,
    title: "Emergency Fund",
    target: 1000000,
    saved: 250000,
    icon: Shield,
    color: "from-emerald-500 to-green-600",
    bgColor: "bg-emerald-50"
  }
];

interface SummaryCardProps {
  title: string;
  amount: number;
  icon: any;
  color: string;
  bgColor: string;
  change: string;
  index: number;
}

function SummaryCard({ title, amount, icon: Icon, color, bgColor, change, index }: SummaryCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 150);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <Card className={`glassmorphism border-white/20 hover-lift p-6 ${isVisible ? 'bounce-in' : 'opacity-0'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-2xl bg-gradient-to-r ${color} bg-opacity-20 backdrop-blur-sm border border-white/10`}>
            <Icon className={`w-8 h-8 bg-gradient-to-r ${color} bg-clip-text text-transparent`} />
          </div>
          <div>
            <p className="text-sm font-medium text-white/70">{title}</p>
            <p className="text-2xl font-bold text-white">₹{amount.toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="text-right">
          <Badge className={`${change.startsWith('+') ? 'bg-green-500/20 text-green-300 border-green-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'} font-semibold`}>
            {change}
          </Badge>
        </div>
      </div>
    </Card>
  );
}

interface BadgeCardProps {
  badge: {
    id: number;
    title: string;
    emoji: string;
    description: string;
    earned: boolean;
    color: string;
  };
  index: number;
}

function BadgeCard({ badge, index }: BadgeCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 100 + 800);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <Card className={`glassmorphism border-white/20 hover-lift p-4 text-center ${isVisible ? 'bounce-in' : 'opacity-0'} ${!badge.earned ? 'opacity-50' : ''}`}>
      <div className={`w-16 h-16 mx-auto mb-3 rounded-full ${badge.color} flex items-center justify-center text-2xl ${badge.earned ? 'wiggle' : ''} shadow-lg`}>
        {badge.emoji}
      </div>
      <h3 className="font-bold text-white mb-1">{badge.title}</h3>
      <p className="text-xs text-white/60">{badge.description}</p>
      {badge.earned && (
        <div className="mt-2">
          <Star className="w-4 h-4 text-yellow-400 mx-auto confetti-animation" />
        </div>
      )}
    </Card>
  );
}

interface GoalCardProps {
  goal: {
    id: number;
    title: string;
    target: number;
    saved: number;
    icon: any;
    color: string;
    bgColor: string;
  };
  index: number;
}

function GoalCard({ goal, index }: GoalCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const progress = (goal.saved / goal.target) * 100;
  const Icon = goal.icon;
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 200 + 1200);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <Card className={`glassmorphism border-white/20 hover-lift p-6 ${isVisible ? 'bounce-in' : 'opacity-0'}`}>
      <div className="flex items-center space-x-3 mb-4">
        <div className={`p-2 rounded-xl bg-gradient-to-r ${goal.color} bg-opacity-20 backdrop-blur-sm border border-white/10`}>
          <Icon className={`w-6 h-6 bg-gradient-to-r ${goal.color} bg-clip-text text-transparent`} />
        </div>
        <h3 className="font-bold text-white">{goal.title}</h3>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Progress</span>
          <span className="font-semibold text-white">{Math.round(progress)}%</span>
        </div>
        
        <Progress value={progress} className="h-3" />
        
        <div className="flex justify-between text-sm">
          <span className="text-white/60">₹{goal.saved.toLocaleString('en-IN')} saved</span>
          <span className="text-white/60">₹{goal.target.toLocaleString('en-IN')} goal</span>
        </div>
      </div>
    </Card>
  );
}

function MascotMessage() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card className={`glassmorphism border-white/20 hover-lift p-6 text-center ${isVisible ? 'bounce-in' : 'opacity-0'}`}>
      <div className="text-6xl mb-4 float">🎯</div>
      <h3 className="font-bold text-xl text-white mb-2">You're crushing it!</h3>
      <p className="text-white/60">Keep going and you'll reach your Japan Trip goal in 3 months! 🚀</p>
    </Card>
  );
}

export function GamifiedSavingsDashboard() {
  const [streakDays, setStreakDays] = useState(12);

  return (
    <div className="min-h-screen p-6 relative">
      {/* Animated Background Elements - same as other pages */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 right-32 w-48 h-48 bg-gradient-to-br from-purple-400/5 to-pink-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-32 left-32 w-64 h-64 bg-gradient-to-br from-green-400/5 to-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute top-20 left-20 text-2xl text-purple-400/30 confetti-animation" style={{ animationDelay: '0s' }}>⭐</div>
        <div className="absolute top-40 right-32 text-xl text-pink-400/30 confetti-animation" style={{ animationDelay: '1s' }}>🎉</div>
        <div className="absolute bottom-40 left-32 text-3xl text-emerald-400/30 confetti-animation" style={{ animationDelay: '2s' }}>💎</div>
        <div className="absolute bottom-20 right-20 text-2xl text-blue-400/30 confetti-animation" style={{ animationDelay: '1.5s' }}>🚀</div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-2">
            Your Savings Adventure 🎉
          </h1>
          <p className="text-white/60 text-lg">Level up your financial game!</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {summaryData.map((item, index) => (
            <SummaryCard key={item.title} {...item} index={index} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Main Goal Progress */}
          <div className="lg:col-span-2">
            <Card className="glassmorphism border-white/20 hover-lift p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Japan Trip Goal 🗾</h2>
                <p className="text-white/60">60% complete - You're more than halfway there!</p>
              </div>
              
              <div className="w-64 h-64 mx-auto relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={goalProgress}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth={1}
                    >
                      {goalProgress.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                
                <div className="text-center mt-[-130px] relative z-10">
                  <div className="text-4xl font-bold text-white">60%</div>
                  <div className="text-white/60">Complete</div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-6 mt-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#14B8A6" }}></div>
                  <span className="text-white/70 text-sm">Completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}></div>
                  <span className="text-white/70 text-sm">Remaining</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Streak Tracker */}
          <div className="space-y-6">
            <Card className="glassmorphism border-white/20 hover-lift p-6 text-center">
              <div className="text-4xl mb-3 streak-fire">🔥</div>
              <h3 className="text-2xl font-bold text-white mb-1">{streakDays} Days</h3>
              <p className="text-white/60">Savings Streak</p>
              <div className="mt-4">
                <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">On Fire!</Badge>
              </div>
            </Card>

            <MascotMessage />
          </div>
        </div>

        {/* Badges Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Your Achievements 🏆</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {badges.map((badge, index) => (
              <BadgeCard key={badge.id} badge={badge} index={index} />
            ))}
          </div>
        </div>

        {/* Goals Grid */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Your Savings Goals 🎯</h2>
            <Button className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              <Plus className="w-5 h-5 mr-2" />
              Add New Goal
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {savingsGoals.map((goal, index) => (
              <GoalCard key={goal.id} goal={goal} index={index} />
            ))}
          </div>
        </div>

        {/* Motivational Footer */}
        <div className="text-center py-8">
          <div className="text-6xl mb-4">🌟</div>
          <h3 className="text-xl font-bold text-white mb-2">Keep Building Your Financial Future!</h3>
          <p className="text-white/60">Every rupee saved brings you closer to your dreams</p>
        </div>
      </div>
    </div>
  );
}