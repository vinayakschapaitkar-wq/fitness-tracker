import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Calendar, Target } from "lucide-react";

const weeklySteps = [
  { day: 'Mon', steps: 8547, goal: 10000 },
  { day: 'Tue', steps: 12234, goal: 10000 },
  { day: 'Wed', steps: 9876, goal: 10000 },
  { day: 'Thu', steps: 11543, goal: 10000 },
  { day: 'Fri', steps: 8765, goal: 10000 },
  { day: 'Sat', steps: 13456, goal: 10000 },
  { day: 'Sun', steps: 10234, goal: 10000 }
];

const monthlyWeight = [
  { week: 'Week 1', weight: 75.2 },
  { week: 'Week 2', weight: 74.8 },
  { week: 'Week 3', weight: 74.5 },
  { week: 'Week 4', weight: 74.1 }
];

const workoutFrequency = [
  { month: 'Aug', workouts: 12 },
  { month: 'Sep', workouts: 16 },
  { month: 'Oct', workouts: 14 },
  { month: 'Nov', workouts: 18 },
  { month: 'Dec', workouts: 20 },
  { month: 'Jan', workouts: 22 }
];

const caloriesData = [
  { day: 'Mon', burned: 542, consumed: 1847 },
  { day: 'Tue', burned: 687, consumed: 1923 },
  { day: 'Wed', burned: 423, consumed: 1756 },
  { day: 'Thu', burned: 734, consumed: 2012 },
  { day: 'Fri', burned: 612, consumed: 1889 },
  { day: 'Sat', burned: 834, consumed: 2156 },
  { day: 'Sun', burned: 567, consumed: 1798 }
];

const achievements = [
  {
    title: "Step Master",
    description: "Walked 10,000+ steps for 7 days straight",
    date: "3 days ago",
    icon: "🏃‍♂️"
  },
  {
    title: "Consistency King",
    description: "Completed 15 workouts this month",
    date: "1 week ago", 
    icon: "💪"
  },
  {
    title: "Early Bird",
    description: "Completed 5 morning workouts",
    date: "2 weeks ago",
    icon: "🌅"
  }
];

export function Progress() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Progress</h2>
          <p className="text-gray-600">Track your fitness journey over time</p>
        </div>
        <Select defaultValue="week">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Weekly Average</p>
                <p className="text-2xl">10,951</p>
                <p className="text-xs text-gray-500">steps/day</p>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">+12%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Weight Change</p>
                <p className="text-2xl">-1.1 kg</p>
                <p className="text-xs text-gray-500">this month</p>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span className="text-sm">-1.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Workout Streak</p>
                <p className="text-2xl">12</p>
                <p className="text-xs text-gray-500">days</p>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">New Record!</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="steps" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="steps">Steps</TabsTrigger>
          <TabsTrigger value="weight">Weight</TabsTrigger>
          <TabsTrigger value="workouts">Workouts</TabsTrigger>
          <TabsTrigger value="calories">Calories</TabsTrigger>
        </TabsList>

        <TabsContent value="steps" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Daily Steps - This Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklySteps}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="steps" fill="#3b82f6" />
                    <Line dataKey="goal" stroke="#ef4444" strokeDasharray="5 5" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weight" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="w-5 h-5" />
                Weight Progress - This Month
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyWeight}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="weight" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="workouts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Monthly Workout Frequency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={workoutFrequency}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="workouts" 
                      stroke="#8b5cf6" 
                      fill="#8b5cf6" 
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calories" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Calories Burned vs Consumed - This Week
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={caloriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="burned" fill="#f59e0b" name="Burned" />
                    <Bar dataKey="consumed" fill="#06b6d4" name="Consumed" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h4>{achievement.title}</h4>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
                <span className="text-xs text-gray-400">{achievement.date}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}