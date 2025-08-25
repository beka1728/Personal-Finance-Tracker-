import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Download, 
  Upload, 
  LogOut, 
  Edit3, 
  Eye, 
  EyeOff,
  Moon,
  Sun,
  Smartphone,
  Mail,
  Lock,
  Database,
  FileText,
  Trash2,
  Save
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Switch } from "./ui/switch";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";

const notificationSettings = [
  {
    id: "budget_alerts",
    title: "Budget Alerts",
    description: "Get notified when you exceed your budget limits",
    enabled: true,
    type: "budget"
  },
  {
    id: "transaction_notifications",
    title: "Transaction Notifications",
    description: "Receive notifications for new transactions",
    enabled: true,
    type: "transaction"
  },
  {
    id: "goal_reminders",
    title: "Goal Reminders",
    description: "Monthly reminders about your financial goals",
    enabled: false,
    type: "goal"
  },
  {
    id: "weekly_summary",
    title: "Weekly Summary",
    description: "Weekly spending summary via email",
    enabled: true,
    type: "summary"
  },
  {
    id: "security_alerts",
    title: "Security Alerts",
    description: "Important account security notifications",
    enabled: true,
    type: "security"
  }
];

const securitySettings = [
  {
    id: "two_factor",
    title: "Two-Factor Authentication",
    description: "Add an extra layer of security to your account",
    enabled: false,
    type: "2fa"
  },
  {
    id: "login_alerts",
    title: "Login Alerts",
    description: "Get notified of new login attempts",
    enabled: true,
    type: "login"
  },
  {
    id: "session_timeout",
    title: "Auto Session Timeout",
    description: "Automatically log out after 30 minutes of inactivity",
    enabled: true,
    type: "timeout"
  }
];

const appearanceThemes = [
  {
    id: "dark",
    name: "Dark Mode",
    description: "Current theme with dark backgrounds",
    active: true,
    preview: "from-gray-900 to-gray-800"
  },
  {
    id: "light",
    name: "Light Mode",
    description: "Clean light theme for daytime use",
    active: false,
    preview: "from-gray-100 to-white"
  },
  {
    id: "auto",
    name: "Auto",
    description: "Automatically switch based on system preference",
    active: false,
    preview: "from-blue-900 to-purple-900"
  }
];

export function Settings() {
  const [showPassword, setShowPassword] = useState(false);
  const [notifications, setNotifications] = useState(notificationSettings);
  const [security, setSecurity] = useState(securitySettings);
  const [selectedTheme, setSelectedTheme] = useState("dark");
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567"
  });

  const toggleNotification = (id: string) => {
    setNotifications(prev => 
      prev.map(item => 
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const toggleSecurity = (id: string) => {
    setSecurity(prev => 
      prev.map(item => 
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  return (
    <div className="flex-1 p-6 overflow-auto relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-purple-400/5 to-pink-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-indigo-400/5 to-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-2">
              Settings
            </h1>
            <p className="text-white/60">Customize your Finance Tracker experience</p>
          </div>
          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 glow-effect">
            <Save className="w-5 h-5 mr-2" />
            Save Changes
          </Button>
        </div>

        {/* Settings Tabs */}
        <Tabs defaultValue="account" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8 glassmorphism border-white/20 p-2 rounded-xl">
            <TabsTrigger 
              value="account" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500/30 data-[state=active]:to-purple-600/30 data-[state=active]:text-white text-white/70 rounded-lg transition-all duration-300 py-3 font-medium"
            >
              <User className="w-4 h-4 mr-2" />
              Account
            </TabsTrigger>
            <TabsTrigger 
              value="notifications" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500/30 data-[state=active]:to-emerald-600/30 data-[state=active]:text-white text-white/70 rounded-lg transition-all duration-300 py-3 font-medium"
            >
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger 
              value="security" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500/30 data-[state=active]:to-pink-600/30 data-[state=active]:text-white text-white/70 rounded-lg transition-all duration-300 py-3 font-medium"
            >
              <Shield className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
            <TabsTrigger 
              value="appearance" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/30 data-[state=active]:to-indigo-600/30 data-[state=active]:text-white text-white/70 rounded-lg transition-all duration-300 py-3 font-medium"
            >
              <Palette className="w-4 h-4 mr-2" />
              Appearance
            </TabsTrigger>
            <TabsTrigger 
              value="data" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500/30 data-[state=active]:to-orange-600/30 data-[state=active]:text-white text-white/70 rounded-lg transition-all duration-300 py-3 font-medium"
            >
              <Database className="w-4 h-4 mr-2" />
              Data
            </TabsTrigger>
          </TabsList>

          {/* Account Settings */}
          <TabsContent value="account" className="fade-in">
            <div className="grid grid-cols-2 gap-6">
              <Card className="glassmorphism border-white/20 hover-lift">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-white">Profile Information</CardTitle>
                  <p className="text-white/60 text-sm">Update your personal details</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-white">First Name</Label>
                      <Input
                        id="firstName"
                        value={profileData.firstName}
                        onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                        className="glassmorphism border-white/20 text-white placeholder:text-white/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-white">Last Name</Label>
                      <Input
                        id="lastName"
                        value={profileData.lastName}
                        onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                        className="glassmorphism border-white/20 text-white placeholder:text-white/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                        className="pl-10 glassmorphism border-white/20 text-white placeholder:text-white/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white">Phone Number</Label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                        className="pl-10 glassmorphism border-white/20 text-white placeholder:text-white/50"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glassmorphism border-white/20 hover-lift">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-white">Password & Security</CardTitle>
                  <p className="text-white/60 text-sm">Manage your account security</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword" className="text-white">Current Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
                      <Input
                        id="currentPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter current password"
                        className="pl-10 pr-10 glassmorphism border-white/20 text-white placeholder:text-white/50"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword" className="text-white">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      placeholder="Enter new password"
                      className="glassmorphism border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-white">Confirm New Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm new password"
                      className="glassmorphism border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-xl">
                    Update Password
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications Settings */}
          <TabsContent value="notifications" className="fade-in">
            <Card className="glassmorphism border-white/20 hover-lift">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-white">Notification Preferences</CardTitle>
                <p className="text-white/60 text-sm">Choose what notifications you want to receive</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {notifications.map((notification, index) => (
                    <div key={notification.id} className="flex items-center justify-between p-4 glassmorphism border-white/10 rounded-lg hover:bg-white/5 transition-all duration-300 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 glassmorphism border-white/20 rounded-lg flex items-center justify-center">
                          <Bell className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                          <div className="text-white font-medium">{notification.title}</div>
                          <div className="text-white/60 text-sm">{notification.description}</div>
                        </div>
                      </div>
                      <Switch
                        checked={notification.enabled}
                        onCheckedChange={() => toggleNotification(notification.id)}
                        className="data-[state=checked]:bg-blue-600"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security" className="fade-in">
            <div className="grid grid-cols-2 gap-6">
              <Card className="glassmorphism border-white/20 hover-lift">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-white">Security Features</CardTitle>
                  <p className="text-white/60 text-sm">Enhanced security options for your account</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {security.map((setting, index) => (
                      <div key={setting.id} className="flex items-center justify-between p-4 glassmorphism border-white/10 rounded-lg hover:bg-white/5 transition-all duration-300 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 glassmorphism border-white/20 rounded-lg flex items-center justify-center">
                            <Shield className="w-5 h-5 text-red-400" />
                          </div>
                          <div>
                            <div className="text-white font-medium">{setting.title}</div>
                            <div className="text-white/60 text-sm">{setting.description}</div>
                          </div>
                        </div>
                        <Switch
                          checked={setting.enabled}
                          onCheckedChange={() => toggleSecurity(setting.id)}
                          className="data-[state=checked]:bg-red-600"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glassmorphism border-white/20 hover-lift">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-white">Account Actions</CardTitle>
                  <p className="text-white/60 text-sm">Manage your account and sessions</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 glassmorphism border-white/10 rounded-lg">
                      <div>
                        <div className="text-white font-medium">Active Sessions</div>
                        <div className="text-white/60 text-sm">3 devices currently logged in</div>
                      </div>
                      <Button variant="outline" size="sm" className="glassmorphism border-white/20 text-white hover:bg-white/10">
                        View All
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 glassmorphism border-white/10 rounded-lg">
                      <div>
                        <div className="text-white font-medium">Download Activity Log</div>
                        <div className="text-white/60 text-sm">Export your account activity</div>
                      </div>
                      <Button variant="outline" size="sm" className="glassmorphism border-white/20 text-white hover:bg-white/10">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                    <Separator className="bg-white/10" />
                    <div className="flex items-center justify-between p-3 glassmorphism border-red-500/20 rounded-lg">
                      <div>
                        <div className="text-red-400 font-medium">Delete Account</div>
                        <div className="text-white/60 text-sm">Permanently delete your account</div>
                      </div>
                      <Button variant="outline" size="sm" className="border-red-500/30 text-red-400 hover:bg-red-500/10">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="fade-in">
            <Card className="glassmorphism border-white/20 hover-lift">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-white">Appearance & Theme</CardTitle>
                <p className="text-white/60 text-sm">Customize how Finance Tracker looks and feels</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-medium mb-4">Theme Selection</h4>
                    <div className="grid grid-cols-3 gap-4">
                      {appearanceThemes.map((theme, index) => (
                        <div 
                          key={theme.id}
                          onClick={() => setSelectedTheme(theme.id)}
                          className={`p-4 glassmorphism border-white/20 rounded-lg cursor-pointer transition-all duration-300 hover:bg-white/5 fade-in ${
                            selectedTheme === theme.id ? 'ring-2 ring-blue-500 bg-blue-500/10' : ''
                          }`}
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <div className={`w-full h-16 bg-gradient-to-r ${theme.preview} rounded-lg mb-3`} />
                          <div className="text-white font-medium">{theme.name}</div>
                          <div className="text-white/60 text-sm">{theme.description}</div>
                          {selectedTheme === theme.id && (
                            <Badge className="mt-2 bg-blue-500 text-white">Active</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Separator className="bg-white/10" />
                  
                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Display Options</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-white">Compact Mode</div>
                          <div className="text-white/60 text-sm">Reduce spacing and padding</div>
                        </div>
                        <Switch className="data-[state=checked]:bg-purple-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-white">Animation Effects</div>
                          <div className="text-white/60 text-sm">Enable smooth transitions and effects</div>
                        </div>
                        <Switch defaultChecked className="data-[state=checked]:bg-purple-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-white">High Contrast</div>
                          <div className="text-white/60 text-sm">Improve visibility for accessibility</div>
                        </div>
                        <Switch className="data-[state=checked]:bg-purple-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Data Management */}
          <TabsContent value="data" className="fade-in">
            <div className="grid grid-cols-2 gap-6">
              <Card className="glassmorphism border-white/20 hover-lift">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-white">Export Data</CardTitle>
                  <p className="text-white/60 text-sm">Download your financial data</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white font-semibold rounded-xl justify-start">
                      <FileText className="w-5 h-5 mr-3" />
                      Export Transactions (CSV)
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-xl justify-start">
                      <Download className="w-5 h-5 mr-3" />
                      Export Budget Data (JSON)
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-semibold rounded-xl justify-start">
                      <Database className="w-5 h-5 mr-3" />
                      Full Account Backup
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="glassmorphism border-white/20 hover-lift">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-white">Import Data</CardTitle>
                  <p className="text-white/60 text-sm">Import data from other sources</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold rounded-xl justify-start">
                      <Upload className="w-5 h-5 mr-3" />
                      Import Bank Statements
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold rounded-xl justify-start">
                      <FileText className="w-5 h-5 mr-3" />
                      Import CSV Data
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white font-semibold rounded-xl justify-start">
                      <Database className="w-5 h-5 mr-3" />
                      Restore from Backup
                    </Button>
                  </div>
                  <div className="mt-6 p-4 glassmorphism border-yellow-500/20 rounded-lg">
                    <div className="text-yellow-400 font-medium text-sm mb-2">Import Guidelines</div>
                    <ul className="text-white/60 text-xs space-y-1">
                      <li>• Supported formats: CSV, OFX, QIF</li>
                      <li>• Maximum file size: 10MB</li>
                      <li>• Review data before importing</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Logout Section */}
        <Card className="glassmorphism border-white/20 hover-lift mt-8 fade-in">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-semibold">Session Management</h3>
                <p className="text-white/60 text-sm">Signed in as {profileData.email}</p>
              </div>
              <Button variant="outline" className="glassmorphism border-red-500/30 text-red-400 hover:bg-red-500/10">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}