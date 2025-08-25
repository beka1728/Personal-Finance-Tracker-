export const budgets = [
  {
    id: 1,
    category: "Food & Dining",
    budgeted: 67200,  // $800 * 84
    spent: 54600,     // $650 * 84
    color: "from-blue-400 to-blue-600",
    icon: "🍽️",
    status: "good"
  },
  {
    id: 2,
    category: "Transportation",
    budgeted: 25200,  // $300 * 84
    spent: 31920,     // $380 * 84
    color: "from-red-400 to-red-600",
    icon: "🚗",
    status: "over"
  },
  {
    id: 3,
    category: "Entertainment",
    budgeted: 16800,  // $200 * 84
    spent: 14700,     // $175 * 84
    color: "from-purple-400 to-purple-600",
    icon: "🎬",
    status: "good"
  },
  {
    id: 4,
    category: "Shopping",
    budgeted: 33600,  // $400 * 84
    spent: 26880,     // $320 * 84
    color: "from-green-400 to-green-600",
    icon: "🛍️",
    status: "good"
  },
  {
    id: 5,
    category: "Bills & Utilities",
    budgeted: 50400,  // $600 * 84
    spent: 48720,     // $580 * 84
    color: "from-yellow-400 to-yellow-600",
    icon: "⚡",
    status: "warning"
  },
  {
    id: 6,
    category: "Healthcare",
    budgeted: 12600,  // $150 * 84
    spent: 3780,      // $45 * 84
    color: "from-cyan-400 to-cyan-600",
    icon: "🏥",
    status: "good"
  }
];

export const monthlyBudgetData = [
  { month: "Jan", budgeted: 205800, actual: 199920, difference: -5880 },
  { month: "Feb", budgeted: 205800, actual: 211680, difference: 5880 },
  { month: "Mar", budgeted: 205800, actual: 180600, difference: -25200 },
  { month: "Apr", budgeted: 205800, actual: 225120, difference: 19320 },
  { month: "May", budgeted: 205800, actual: 194880, difference: -10920 },
  { month: "Jun", budgeted: 205800, actual: 180600, difference: -25200 },
];

export const budgetAlerts = [
  {
    id: 1,
    type: "warning",
    category: "Transportation",
    message: "You've exceeded your transportation budget by ₹6,720",
    severity: "high"
  },
  {
    id: 2,
    type: "info",
    category: "Bills & Utilities",
    message: "You're close to your utilities budget limit",
    severity: "medium"
  },
  {
    id: 3,
    type: "success",
    category: "Healthcare",
    message: "Great job staying under budget!",
    severity: "low"
  }
];