import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { User, Settings, Bell, Shield, Trophy, Camera } from "lucide-react";

const userStats = [
  { label: "Total Workouts", value: "247" },
  { label: "Days Active", value: "89" },
  { label: "Calories Burned", value: "45,230" },
  { label: "Distance Covered", value: "342 km" }
];

const achievements = [
  { name: "First Workout", icon: "🏃‍♂️", earned: true },
  { name: "Week Warrior", icon: "💪", earned: true },
  { name: "Step Master", icon: "👣", earned: true },
  { name: "Consistency King", icon: "🔥", earned: true },
  { name: "Goal Crusher", icon: "🎯", earned: false },
  { name: "Marathon Runner", icon: "🏃‍♀️", earned: false }
];

export function Profile() {
  const [notifications, setNotifications] = useState({
    workoutReminders: true,
    goalUpdates: true,
    weeklyReports: false,
    achievements: true
  });

  const [profile, setProfile] = useState({
    name: "Alex Johnson",
    email: "alex@example.com",
    age: "28",
    height: "175",
    weight: "74.1",
    activityLevel: "moderate"
  });

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handleProfileChange = (key: string, value: string) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="relative">
          <Avatar className="w-16 h-16">
            <AvatarImage src="/placeholder-avatar.jpg" />
            <AvatarFallback className="text-lg bg-gradient-to-br from-purple-600 to-pink-600 text-white">AJ</AvatarFallback>
          </Avatar>
          <Button size="sm" variant="outline" className="absolute -bottom-1 -right-1 w-6 h-6 p-0 bg-white">
            <Camera className="w-3 h-3" />
          </Button>
        </div>
        <div className="flex-1">
          <h2 className="text-lg">{profile.name}</h2>
          <p className="text-gray-600 text-sm">{profile.email}</p>
          <div className="flex flex-col gap-1 mt-2 text-xs text-gray-500">
            <span>Member since Dec 2023</span>
            <span>🔥 89 day streak</span>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-auto">
          <TabsTrigger value="overview" className="text-xs py-2">Overview</TabsTrigger>
          <TabsTrigger value="personal" className="text-xs py-2">Personal</TabsTrigger>
        </TabsList>
        <TabsList className="grid w-full grid-cols-2 h-auto mt-2">
          <TabsTrigger value="settings" className="text-xs py-2">Settings</TabsTrigger>
          <TabsTrigger value="achievements" className="text-xs py-2">Achievements</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {userStats.map((stat, index) => (
              <Card key={index} className="bg-gradient-to-br from-purple-50 to-pink-50">
                <CardContent className="p-3 text-center">
                  <p className="text-lg mb-1 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-white border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <User className="w-4 h-4 text-purple-600" />
                Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-500 text-xs">Current Weight</p>
                  <p className="font-medium">{profile.weight} kg</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-500 text-xs">Height</p>
                  <p className="font-medium">{profile.height} cm</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-500 text-xs">BMI</p>
                  <p className="font-medium">24.2 (Normal)</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-gray-500 text-xs">Activity Level</p>
                  <p className="font-medium capitalize">{profile.activityLevel}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Personal Tab */}
        <TabsContent value="personal" className="space-y-4">
          <Card className="bg-white border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-3">
                <div>
                  <Label htmlFor="name" className="text-sm">Full Name</Label>
                  <Input 
                    id="name" 
                    value={profile.name}
                    onChange={(e) => handleProfileChange('name', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    value={profile.email}
                    onChange={(e) => handleProfileChange('email', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="age" className="text-sm">Age</Label>
                    <Input 
                      id="age" 
                      type="number" 
                      value={profile.age}
                      onChange={(e) => handleProfileChange('age', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="height" className="text-sm">Height (cm)</Label>
                    <Input 
                      id="height" 
                      type="number" 
                      value={profile.height}
                      onChange={(e) => handleProfileChange('height', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="weight" className="text-sm">Current Weight (kg)</Label>
                  <Input 
                    id="weight" 
                    type="number" 
                    step="0.1"
                    value={profile.weight}
                    onChange={(e) => handleProfileChange('weight', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="activity-level" className="text-sm">Activity Level</Label>
                  <Select value={profile.activityLevel} onValueChange={(value) => handleProfileChange('activityLevel', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary</SelectItem>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="very-active">Very Active</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card className="bg-white border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Bell className="w-4 h-4 text-purple-600" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-3">
                  <p className="text-sm">Workout Reminders</p>
                  <p className="text-xs text-gray-500">Get notified when it's time to exercise</p>
                </div>
                <Switch 
                  checked={notifications.workoutReminders}
                  onCheckedChange={(checked) => handleNotificationChange('workoutReminders', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-3">
                  <p className="text-sm">Goal Updates</p>
                  <p className="text-xs text-gray-500">Notifications about your goal progress</p>
                </div>
                <Switch 
                  checked={notifications.goalUpdates}
                  onCheckedChange={(checked) => handleNotificationChange('goalUpdates', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-3">
                  <p className="text-sm">Weekly Reports</p>
                  <p className="text-xs text-gray-500">Summary of your weekly activity</p>
                </div>
                <Switch 
                  checked={notifications.weeklyReports}
                  onCheckedChange={(checked) => handleNotificationChange('weeklyReports', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex-1 pr-3">
                  <p className="text-sm">Achievement Alerts</p>
                  <p className="text-xs text-gray-500">Celebrate when you unlock achievements</p>
                </div>
                <Switch 
                  checked={notifications.achievements}
                  onCheckedChange={(checked) => handleNotificationChange('achievements', checked)}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="w-4 h-4 text-purple-600" />
                Privacy & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start text-sm h-10">
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start text-sm h-10">
                Export Data
              </Button>
              <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 text-sm h-10">
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-4">
          <Card className="bg-white border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Trophy className="w-4 h-4 text-purple-600" />
                Your Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index}
                    className={`p-3 rounded-lg border text-center ${
                      achievement.earned 
                        ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200' 
                        : 'bg-gray-50 border-gray-200 opacity-60'
                    }`}
                  >
                    <div className="text-2xl mb-1">{achievement.icon}</div>
                    <p className="text-xs mb-1">{achievement.name}</p>
                    {achievement.earned && (
                      <Badge className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0">Earned</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Achievement Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Goal Crusher</span>
                    <span>8/10 goals completed</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Marathon Runner</span>
                    <span>156/300 km total distance</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full" style={{ width: '52%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}