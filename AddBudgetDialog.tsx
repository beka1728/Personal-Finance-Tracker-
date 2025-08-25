import { useState } from "react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Plus } from "lucide-react";

interface AddBudgetDialogProps {
  children?: React.ReactNode;
}

export function AddBudgetDialog({ children }: AddBudgetDialogProps) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [period, setPeriod] = useState("monthly");
  const [description, setDescription] = useState("");

  const categories = [
    "Food & Dining",
    "Transportation",
    "Shopping",
    "Entertainment",
    "Bills & Utilities",
    "Healthcare",
    "Education",
    "Travel",
    "Rent/Mortgage",
    "Insurance",
    "Savings",
    "Investment",
    "Other"
  ];

  const periods = [
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "yearly", label: "Yearly" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would typically send the data to your backend
    console.log({
      category,
      amount: parseFloat(amount),
      period,
      description
    });

    // Reset form
    setCategory("");
    setAmount("");
    setPeriod("monthly");
    setDescription("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" className="glassmorphism border-white/20 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105">
            <Plus className="w-5 h-5 mr-2" />
            Add Budget
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="glassmorphism border-white/20 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold bg-gradient-to-r from-white to-green-200 bg-clip-text text-transparent">
            Create New Budget
          </DialogTitle>
          <DialogDescription className="text-white/60">
            Set a spending limit for a specific category
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category */}
          <div className="space-y-2">
            <Label className="text-white/80">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="glassmorphism border-white/20 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent className="glassmorphism border-white/20 bg-black/80 text-white">
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat} className="hover:bg-white/10 focus:bg-white/10">
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-white/80">Budget Amount (₹)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="glassmorphism border-white/20 text-white placeholder:text-white/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Period */}
          <div className="space-y-2">
            <Label className="text-white/80">Budget Period</Label>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="glassmorphism border-white/20 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="glassmorphism border-white/20 bg-black/80 text-white">
                {periods.map((p) => (
                  <SelectItem key={p.value} value={p.value} className="hover:bg-white/10 focus:bg-white/10">
                    {p.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-white/80">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="What is this budget for?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="glassmorphism border-white/20 text-white placeholder:text-white/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={3}
            />
          </div>

          {/* Budget Tips */}
          <div className="glassmorphism border-white/10 rounded-lg p-4">
            <h4 className="font-medium text-blue-200 mb-2">💡 Budget Tips:</h4>
            <ul className="text-sm text-white/70 space-y-1">
              <li>• Start with realistic amounts based on past spending</li>
              <li>• Review and adjust your budgets monthly</li>
              <li>• Consider seasonal variations in spending</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1 glassmorphism border-white/20 text-white hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Create Budget
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}