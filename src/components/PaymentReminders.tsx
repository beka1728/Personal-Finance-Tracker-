import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { 
  Plus, 
  Clock, 
  IndianRupee, 
  Check, 
  Send, 
  AlertTriangle,
  User,
  CalendarIcon,
  MessageSquare,
  CheckCircle,
  XCircle
} from "lucide-react";

// Using built-in date formatting instead of date-fns
const formatDate = (date: Date, formatStr: string) => {
  if (formatStr === 'MMM dd') {
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
  }
  if (formatStr === 'MMM dd, yyyy') {
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  }
  return date.toLocaleDateString();
};

interface Reminder {
  id: string;
  personName: string;
  amount: number;
  dueDate: Date;
  status: 'pending' | 'paid' | 'overdue';
  type: 'receive' | 'pay';
  avatar?: string;
  description?: string;
}

const mockReminders: Reminder[] = [
  {
    id: '1',
    personName: 'Amit Sharma',
    amount: 15000,
    dueDate: new Date('2025-08-25'),
    status: 'pending',
    type: 'receive',
    description: 'Loan repayment'
  },
  {
    id: '2',
    personName: 'Priya Singh',
    amount: 5000,
    dueDate: new Date('2025-08-20'),
    status: 'overdue',
    type: 'receive',
    description: 'Money lent for emergency'
  },
  {
    id: '3',
    personName: 'Raj Electronics',
    amount: 25000,
    dueDate: new Date('2025-08-30'),
    status: 'pending',
    type: 'pay',
    description: 'Laptop purchase'
  },
  {
    id: '4',
    personName: 'Mumbai Metro Card',
    amount: 2000,
    dueDate: new Date('2025-08-22'),
    status: 'overdue',
    type: 'pay',
    description: 'Monthly metro card recharge'
  }
];

const settledReminders = [
  {
    id: '5',
    personName: 'Neha Kapoor',
    amount: 8000,
    settledDate: new Date('2025-08-18'),
    type: 'receive' as const
  },
  {
    id: '6',
    personName: 'Electricity Board',
    amount: 3500,
    settledDate: new Date('2025-08-15'),
    type: 'pay' as const
  }
];

export function PaymentReminders() {
  const [reminders, setReminders] = useState<Reminder[]>(mockReminders);
  const [selectedReminder, setSelectedReminder] = useState<Reminder | null>(null);
  const [showReminderDialog, setShowReminderDialog] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newReminder, setNewReminder] = useState({
    personName: '',
    amount: '',
    dueDate: undefined as Date | undefined,
    type: 'receive' as 'receive' | 'pay',
    description: ''
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-400/30">Pending</Badge>;
      case 'paid':
        return <Badge className="bg-green-500/20 text-green-400 border-green-400/30">Paid</Badge>;
      case 'overdue':
        return <Badge className="bg-red-500/20 text-red-400 border-red-400/30">Overdue</Badge>;
      default:
        return null;
    }
  };

  const getDaysUntilDue = (dueDate: Date) => {
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUpcomingReminders = () => {
    return reminders.filter(reminder => {
      const daysUntilDue = getDaysUntilDue(reminder.dueDate);
      return daysUntilDue <= 3 && daysUntilDue >= 0 && reminder.status === 'pending';
    });
  };

  const markAsSettled = (reminderId: string) => {
    setReminders(prev => prev.filter(r => r.id !== reminderId));
  };

  const sendReminder = (reminder: Reminder, template: 'friendly' | 'formal') => {
    const message = template === 'friendly' 
      ? `Hey 👋, just a reminder about the ₹${reminder.amount.toLocaleString('en-IN')} ${reminder.type === 'receive' ? 'I lent you' : 'I owe you'}, due on ${formatDate(reminder.dueDate, 'MMM dd')}.`
      : `Payment reminder: ₹${reminder.amount.toLocaleString('en-IN')} is due by ${formatDate(reminder.dueDate, 'MMM dd')}.`;
    
    // In a real app, this would send the message
    alert(`Reminder sent to ${reminder.personName}:\n\n${message}`);
    setShowReminderDialog(false);
  };

  const addReminder = () => {
    if (!newReminder.personName || !newReminder.amount || !newReminder.dueDate) return;

    const reminder: Reminder = {
      id: Date.now().toString(),
      personName: newReminder.personName,
      amount: parseFloat(newReminder.amount),
      dueDate: newReminder.dueDate,
      status: getDaysUntilDue(newReminder.dueDate) < 0 ? 'overdue' : 'pending',
      type: newReminder.type,
      description: newReminder.description
    };

    setReminders(prev => [...prev, reminder]);
    setNewReminder({
      personName: '',
      amount: '',
      dueDate: undefined,
      type: 'receive',
      description: ''
    });
    setShowAddDialog(false);
  };

  const renderReminderCard = (reminder: Reminder) => (
    <Card key={reminder.id} className="glassmorphism hover-lift p-6 fade-in">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={reminder.avatar} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              {reminder.personName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h3 className="text-white font-medium">{reminder.personName}</h3>
            {reminder.description && (
              <p className="text-white/60 text-sm">{reminder.description}</p>
            )}
            
            <div className="flex items-center space-x-4 mt-2">
              <div className="flex items-center space-x-1 text-white">
                <IndianRupee className="w-4 h-4" />
                <span className="font-semibold">₹{reminder.amount.toLocaleString('en-IN')}</span>
              </div>
              
              <div className="flex items-center space-x-1 text-white/70">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{formatDate(reminder.dueDate, 'MMM dd')}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end space-y-2">
          {getStatusBadge(reminder.status)}
          
          {reminder.status === 'overdue' && (
            <div className="flex items-center space-x-1 text-red-400 text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>{Math.abs(getDaysUntilDue(reminder.dueDate))} days overdue</span>
            </div>
          )}
          
          {reminder.status === 'pending' && getDaysUntilDue(reminder.dueDate) <= 3 && (
            <div className="flex items-center space-x-1 text-yellow-400 text-sm">
              <Clock className="w-4 h-4" />
              <span>Due in {getDaysUntilDue(reminder.dueDate)} days</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
        <Button
          onClick={() => markAsSettled(reminder.id)}
          className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
        >
          <Check className="w-4 h-4 mr-2" />
          Mark as {reminder.type === 'receive' ? 'Received' : 'Paid'}
        </Button>
        
        <Button
          variant="outline"
          onClick={() => {
            setSelectedReminder(reminder);
            setShowReminderDialog(true);
          }}
          className="border-white/20 text-white hover:bg-white/10"
        >
          <Send className="w-4 h-4 mr-2" />
          Send Reminder
        </Button>
      </div>
    </Card>
  );

  const upcomingReminders = getUpcomingReminders();

  return (
    <div className="h-full overflow-auto bg-gradient-to-br from-slate-900/50 via-blue-900/20 to-purple-900/20">
      <div className="p-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white">Payment Reminders</h1>
            <p className="text-white/60 mt-2">Keep track of payments to receive and make</p>
          </div>
        </div>

        {/* Notification Banner */}
        {upcomingReminders.length > 0 && (
          <Card className="glassmorphism p-4 border-yellow-400/30 bg-yellow-500/10">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              <div>
                <p className="text-yellow-400 font-medium">Upcoming Payment Reminders</p>
                <p className="text-white/70 text-sm">
                  {upcomingReminders.length} payment{upcomingReminders.length > 1 ? 's' : ''} due within 3 days
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Main Content */}
        <Tabs defaultValue="receive" className="space-y-6">
          <TabsList className="glassmorphism border border-white/10">
            <TabsTrigger value="receive" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500/20 data-[state=active]:to-purple-600/20 data-[state=active]:text-white">
              To Receive
            </TabsTrigger>
            <TabsTrigger value="pay" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500/20 data-[state=active]:to-purple-600/20 data-[state=active]:text-white">
              To Pay
            </TabsTrigger>
          </TabsList>

          <TabsContent value="receive" className="space-y-4">
            {reminders.filter(r => r.type === 'receive').length === 0 ? (
              <Card className="glassmorphism p-8 text-center">
                <User className="w-12 h-12 text-white/40 mx-auto mb-4" />
                <p className="text-white/60">No payments to receive</p>
              </Card>
            ) : (
              <div className="grid gap-4">
                {reminders.filter(r => r.type === 'receive').map(renderReminderCard)}
              </div>
            )}
          </TabsContent>

          <TabsContent value="pay" className="space-y-4">
            {reminders.filter(r => r.type === 'pay').length === 0 ? (
              <Card className="glassmorphism p-8 text-center">
                <IndianRupee className="w-12 h-12 text-white/40 mx-auto mb-4" />
                <p className="text-white/60">No payments to make</p>
              </Card>
            ) : (
              <div className="grid gap-4">
                {reminders.filter(r => r.type === 'pay').map(renderReminderCard)}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* History Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-medium text-white">Recently Settled</h2>
          <div className="grid gap-3">
            {settledReminders.map(settled => (
              <Card key={settled.id} className="glassmorphism p-4 opacity-60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <div>
                      <p className="text-white font-medium">{settled.personName}</p>
                      <p className="text-white/60 text-sm">
                        ₹{settled.amount.toLocaleString('en-IN')} • {settled.type === 'receive' ? 'Received' : 'Paid'} on {formatDate(settled.settledDate, 'MMM dd')}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Add Button */}
      <div className="fixed bottom-8 right-8">
        <Button
          onClick={() => setShowAddDialog(true)}
          className="h-14 w-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 pulse-glow"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      {/* Send Reminder Dialog */}
      <Dialog open={showReminderDialog} onOpenChange={setShowReminderDialog}>
        <DialogContent className="glassmorphism border-white/20">
          <DialogHeader>
            <DialogTitle className="text-white">Send Payment Reminder</DialogTitle>
            <DialogDescription className="text-white/60">
              Choose a message template to send a payment reminder.
            </DialogDescription>
          </DialogHeader>
          
          {selectedReminder && (
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-white font-medium">{selectedReminder.personName}</p>
                <p className="text-white/60">₹{selectedReminder.amount.toLocaleString('en-IN')} • Due {formatDate(selectedReminder.dueDate, 'MMM dd')}</p>
              </div>
              
              <div className="space-y-3">
                <Button
                  onClick={() => sendReminder(selectedReminder, 'friendly')}
                  className="w-full justify-start bg-green-500/20 border border-green-400/30 text-green-400 hover:bg-green-500/30"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Friendly Message
                </Button>
                
                <Button
                  onClick={() => sendReminder(selectedReminder, 'formal')}
                  className="w-full justify-start bg-blue-500/20 border border-blue-400/30 text-blue-400 hover:bg-blue-500/30"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Formal Message
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Reminder Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="glassmorphism border-white/20">
          <DialogHeader>
            <DialogTitle className="text-white">Add Payment Reminder</DialogTitle>
            <DialogDescription className="text-white/60">
              Create a new payment reminder to track money you need to receive or pay.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="personName" className="text-white">Person/Entity Name</Label>
              <Input
                id="personName"
                value={newReminder.personName}
                onChange={(e) => setNewReminder(prev => ({ ...prev, personName: e.target.value }))}
                className="glassmorphism border-white/20 text-white placeholder:text-white/40"
                placeholder="Enter name"
              />
            </div>
            
            <div>
              <Label htmlFor="amount" className="text-white">Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                value={newReminder.amount}
                onChange={(e) => setNewReminder(prev => ({ ...prev, amount: e.target.value }))}
                className="glassmorphism border-white/20 text-white placeholder:text-white/40"
                placeholder="Enter amount"
              />
            </div>
            
            <div>
              <Label htmlFor="type" className="text-white">Type</Label>
              <Select
                value={newReminder.type}
                onValueChange={(value: 'receive' | 'pay') => setNewReminder(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger className="glassmorphism border-white/20 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glassmorphism border-white/20">
                  <SelectItem value="receive">Money to Receive</SelectItem>
                  <SelectItem value="pay">Money to Pay</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="dueDate" className="text-white">Due Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start glassmorphism border-white/20 text-white hover:bg-white/10"
                  >
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    {newReminder.dueDate ? formatDate(newReminder.dueDate, 'MMM dd, yyyy') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="glassmorphism border-white/20 p-0">
                  <Calendar
                    mode="single"
                    selected={newReminder.dueDate}
                    onSelect={(date) => setNewReminder(prev => ({ ...prev, dueDate: date }))}
                    className="rounded-md"
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div>
              <Label htmlFor="description" className="text-white">Description (Optional)</Label>
              <Textarea
                id="description"
                value={newReminder.description}
                onChange={(e) => setNewReminder(prev => ({ ...prev, description: e.target.value }))}
                className="glassmorphism border-white/20 text-white placeholder:text-white/40"
                placeholder="Add a description"
              />
            </div>
            
            <Button
              onClick={addReminder}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
            >
              Add Reminder
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}