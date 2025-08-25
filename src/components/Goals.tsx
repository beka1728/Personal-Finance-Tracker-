import { Plus, Target, Calendar, IndianRupee, Home, Plane, Car, GraduationCap } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";

const goals = [
  {
    id: 1,
    name: "Emergency Fund",
    target: 840000,    // $10,000 * 84
    current: 546000,   // $6,500 * 84
    deadline: "Dec 2024",
    icon: Target,
    color: "from-red-400 to-red-600",
    category: "Essential"
  },
  {
    id: 2,
    name: "Vacation to Japan",
    target: 420000,    // $5,000 * 84
    current: 235200,   // $2,800 * 84
    deadline: "Jun 2025",
    icon: Plane,
    color: "from-blue-400 to-blue-600",
    category: "Lifestyle"
  },
  {
    id: 3,
    name: "New Car",
    target: 2100000,   // $25,000 * 84
    current: 714000,   // $8,500 * 84
    deadline: "Mar 2025",
    icon: Car,
    color: "from-green-400 to-green-600",
    category: "Transportation"
  },
  {
    id: 4,
    name: "House Down Payment",
    target: 4200000,   // $50,000 * 84
    current: 1260000,  // $15,000 * 84
    deadline: "Dec 2025",
    icon: Home,
    color: "from-purple-400 to-purple-600",
    category: "Property"
  },
  {
    id: 5,
    name: "MBA Program",
    target: 6720000,   // $80,000 * 84
    current: 1008000,  // $12,000 * 84
    deadline: "Aug 2026",
    icon: GraduationCap,
    color: "from-yellow-400 to-yellow-600",
    category: "Education"
  }
];

const categories = ["All", "Essential", "Lifestyle", "Transportation", "Property", "Education"];

export function Goals() {
  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const calculateMonthsLeft = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const now = new Date();
    const diffTime = deadlineDate.getTime() - now.getTime();
    const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30));
    return Math.max(0, diffMonths);
  };

  const getTotalGoalsValue = () => {
    return goals.reduce((sum, goal) => sum + goal.target, 0);
  };

  const getTotalSaved = () => {
    return goals.reduce((sum, goal) => sum + goal.current, 0);
  };

  const getAverageProgress = () => {
    const totalProgress = goals.reduce((sum, goal) => sum + calculateProgress(goal.current, goal.target), 0);
    return totalProgress / goals.length;
  };

  return (
    <div className="flex-1 p-6 overflow-auto relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-purple-400/5 to-pink-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-blue-400/5 to-cyan-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-2">
              Financial Goals
            </h1>
            <p className="text-white/60">Track your savings progress and achieve your dreams</p>
          </div>
          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 glow-effect">
            <Plus className="w-5 h-5 mr-2" />
            Add New Goal
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Total Goals Value</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-2xl font-bold text-white">
                ₹{getTotalGoalsValue().toLocaleString('en-IN')}
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.1s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Total Saved</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-2xl font-bold text-white">
                ₹{getTotalSaved().toLocaleString('en-IN')}
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Average Progress</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-2xl font-bold text-white">
                {getAverageProgress().toFixed(1)}%
              </div>
            </CardContent>
          </Card>

          <Card className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: '0.3s' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardHeader className="pb-3 relative z-10">
              <CardTitle className="text-white/80 text-sm font-medium">Active Goals</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="text-2xl font-bold text-white">
                {goals.length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category Filters */}
        <div className="flex gap-3 mb-8">
          {categories.map((category, index) => (
            <Badge
              key={category}
              variant="secondary"
              className="px-6 py-3 rounded-full text-sm glassmorphism border-white/20 text-white hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-600/20 cursor-pointer transition-all duration-300 transform hover:scale-105 fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-2 gap-6">
          {goals.map((goal, index) => {
            const Icon = goal.icon;
            const progress = calculateProgress(goal.current, goal.target);
            const monthsLeft = calculateMonthsLeft(goal.deadline);
            const remaining = goal.target - goal.current;

            return (
              <Card key={goal.id} className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardHeader className="pb-4 relative z-10">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 bg-gradient-to-br ${goal.color} rounded-xl flex items-center justify-center glow-effect`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl font-semibold text-white">{goal.name}</CardTitle>
                        <p className="text-white/60 text-sm">{goal.category}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs glassmorphism border-white/20 text-white/80">
                      {monthsLeft} months left
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 relative z-10">
                  {/* Progress */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-white/80 text-sm">Progress</span>
                      <span className="text-white font-semibold">{progress.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${goal.color} rounded-full transition-all duration-1000 ease-out glow-effect`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Amount Details */}
                  <div className="grid grid-cols-3 gap-4 text-center pt-4 border-t border-white/10">
                    <div>
                      <div className="text-lg font-bold text-green-400">
                        ₹{goal.current.toLocaleString('en-IN')}
                      </div>
                      <div className="text-xs text-white/60">Saved</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-red-400">
                        ₹{remaining.toLocaleString('en-IN')}
                      </div>
                      <div className="text-xs text-white/60">Remaining</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-blue-400">
                        ₹{goal.target.toLocaleString('en-IN')}
                      </div>
                      <div className="text-xs text-white/60">Target</div>
                    </div>
                  </div>

                  {/* Deadline Info */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <Calendar className="w-4 h-4 text-white/60" />
                    <span className="text-sm text-white/60">Target: {goal.deadline}</span>
                    <div className="flex-1" />
                    <div className="text-sm font-medium text-purple-400">
                      ₹{Math.round(remaining / Math.max(1, monthsLeft)).toLocaleString('en-IN')}/month needed
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}