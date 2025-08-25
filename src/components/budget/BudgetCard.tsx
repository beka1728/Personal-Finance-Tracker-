import { Edit3, AlertTriangle } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { calculateProgress, getStatusColor } from "./budgetHelpers";

interface BudgetCardProps {
  budget: {
    id: number;
    category: string;
    budgeted: number;
    spent: number;
    color: string;
    icon: string;
    status: string;
  };
  index: number;
}

export function BudgetCard({ budget, index }: BudgetCardProps) {
  const progress = calculateProgress(budget.spent, budget.budgeted);
  const remaining = budget.budgeted - budget.spent;
  const isOverBudget = budget.spent > budget.budgeted;

  return (
    <Card 
      key={budget.id} 
      className="glassmorphism border-white/20 hover-lift fade-in relative overflow-hidden group" 
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <CardHeader className="pb-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">{budget.icon}</div>
            <div>
              <CardTitle className="text-lg font-semibold text-white">{budget.category}</CardTitle>
              <p className={`text-sm ${getStatusColor(budget.status)}`}>
                {budget.status === 'over' ? 'Over Budget' : 
                 budget.status === 'warning' ? 'Close to Limit' : 'On Track'}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-white/60 hover:text-white hover:bg-white/10 rounded-lg">
            <Edit3 className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 relative z-10">
        {/* Progress */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-white/80 text-sm">Progress</span>
            <span className={`text-sm font-semibold ${isOverBudget ? 'text-red-400' : 'text-white'}`}>
              {progress.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r ${isOverBudget ? 'from-red-400 to-red-600' : budget.color} rounded-full transition-all duration-1000 ease-out ${isOverBudget ? '' : 'glow-effect'}`}
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          {isOverBudget && (
            <div className="mt-2 text-xs text-red-400 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              Over by ₹{(budget.spent - budget.budgeted).toLocaleString('en-IN')}
            </div>
          )}
        </div>

        {/* Amount Details */}
        <div className="grid grid-cols-3 gap-3 text-center pt-4 border-t border-white/10">
          <div>
            <div className="text-lg font-bold text-red-400">
              ₹{budget.spent.toLocaleString('en-IN')}
            </div>
            <div className="text-xs text-white/60">Spent</div>
          </div>
          <div>
            <div className={`text-lg font-bold ${remaining >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ₹{Math.abs(remaining).toLocaleString('en-IN')}
            </div>
            <div className="text-xs text-white/60">{remaining >= 0 ? 'Left' : 'Over'}</div>
          </div>
          <div>
            <div className="text-lg font-bold text-blue-400">
              ₹{budget.budgeted.toLocaleString('en-IN')}
            </div>
            <div className="text-xs text-white/60">Budget</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}