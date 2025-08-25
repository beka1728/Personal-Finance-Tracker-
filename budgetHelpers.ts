import { AlertTriangle, CheckCircle } from "lucide-react";

export const calculateProgress = (spent: number, budgeted: number) => {
  return Math.min((spent / budgeted) * 100, 100);
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case "good": return "text-green-400";
    case "warning": return "text-yellow-400";
    case "over": return "text-red-400";
    default: return "text-white";
  }
};

export const getAlertIcon = (type: string) => {
  switch (type) {
    case "warning": return AlertTriangle;
    case "success": return CheckCircle;
    default: return AlertTriangle;
  }
};

export const calculateTotals = (budgets: any[]) => {
  const totalBudgeted = budgets.reduce((sum, budget) => sum + budget.budgeted, 0);
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0);
  const totalRemaining = totalBudgeted - totalSpent;
  const overBudgetCount = budgets.filter(b => b.spent > b.budgeted).length;

  return {
    totalBudgeted,
    totalSpent,
    totalRemaining,
    overBudgetCount
  };
};