import { Badge } from "../ui/badge";
import { getAlertIcon } from "./budgetHelpers";

interface BudgetAlertProps {
  alert: {
    id: number;
    type: string;
    category: string;
    message: string;
    severity: string;
  };
  index: number;
}

export function BudgetAlert({ alert, index }: BudgetAlertProps) {
  const Icon = getAlertIcon(alert.type);
  
  return (
    <div 
      key={alert.id} 
      className="flex items-center gap-4 p-4 glassmorphism border-white/10 rounded-lg hover:bg-white/5 transition-all duration-300 fade-in" 
      style={{ animationDelay: `${0.5 + index * 0.1}s` }}
    >
      <Icon className={`w-5 h-5 ${
        alert.type === 'warning' ? 'text-yellow-400' : 
        alert.type === 'success' ? 'text-green-400' : 'text-blue-400'
      }`} />
      <div className="flex-1">
        <div className="text-white font-medium">{alert.category}</div>
        <div className="text-white/70 text-sm">{alert.message}</div>
      </div>
      <Badge variant="outline" className={`glassmorphism border-white/20 ${
        alert.severity === 'high' ? 'text-red-400' : 
        alert.severity === 'medium' ? 'text-yellow-400' : 'text-green-400'
      }`}>
        {alert.severity}
      </Badge>
    </div>
  );
}