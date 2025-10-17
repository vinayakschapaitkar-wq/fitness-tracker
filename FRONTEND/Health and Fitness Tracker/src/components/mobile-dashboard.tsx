import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Activity, Target, Flame, Clock, Footprints, TrendingUp, MapPin } from "lucide-react";

const todayStats = [
  {
    title: "Steps",
    value: "8,547",
    goal: "10,000", 
    progress: 85,
    icon: Footprints,
    color: "text-purple-600",
    bgColor: "bg-purple-100"
  },
  {
    title: "Distance",
    value: "6.2 km",
    goal: "8 km",
    progress: 78,
    icon: MapPin,
    color: "text-pink-600", 
    bgColor: "bg-pink-100"
  },
  {
    title: "Calories",
    value: "542",
    goal: "750",
    progress: 72,
    icon: Flame,
    color: "text-purple-600",
    bgColor: "bg-purple-100"
  },
  {
    title: "Active Time",
    value: "45 min",
    goal: "60 min",
    progress: 75,
    icon: Clock,
    color: "text-pink-600",
    bgColor: "bg-pink-100"
  }
];

const quickActions = [
  { name: "Start Workout", emoji: "💪", color: "bg-purple-500" },
  { name: "Yoga Session", emoji: "🧘‍♀️", color: "bg-pink-500" }
];

const weeklyOverview = [
  { day: "Mon", completed: true, activity: "Yoga" },
  { day: "Tue", completed: true, activity: "HIIT" },
  { day: "Wed", completed: false, activity: "Rest" },
  { day: "Thu", completed: true, activity: "Strength" },
  { day: "Fri", completed: true, activity: "Cardio" },
  { day: "Sat", completed: false, activity: "Planned" },
  { day: "Sun", completed: false, activity: "Planned" }
];

export function MobileDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-br from-pink-400 via-purple-500 to-pink-500 rounded-xl p-4 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl mb-1">Good morning, Alex!</h2>
            <p className="text-pink-100 text-sm">Ready to step towards your goals?</p>
          </div>
          <div className="text-right">
            <div className="text-2xl mb-1">👟</div>
            <div className="text-xs text-pink-100">Step Champion!</div>
          </div>
        </div>
        
        {/* Steps Progress Focus */}
        <div className="bg-white/20 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Footprints className="w-5 h-5" />
              <span className="font-medium">Today's Steps</span>
            </div>
            <span className="text-lg font-bold">8,547 / 10,000</span>
          </div>
          <Progress value={85} className="h-3 bg-white/20" />
          <div className="flex justify-between text-sm text-pink-100 mt-2">
            <span>85% Complete</span>
            <span>1,453 steps to go!</span>
          </div>
        </div>
      </div>

      {/* Today's Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {todayStats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index} className="bg-white/70 backdrop-blur-sm border-pink-200 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <IconComponent className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <span className="text-xs text-gray-600">{stat.title}</span>
                </div>
                <div className="space-y-2">
                  <div className="text-xl font-semibold text-gray-800">{stat.value}</div>
                  {stat.progress > 0 && (
                    <div className="space-y-1">
                      <Progress value={stat.progress} className="h-2" />
                      <p className="text-xs text-gray-500">Goal: {stat.goal}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="bg-white/70 backdrop-blur-sm border-pink-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-gray-800">Quick Start</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-16 flex-col gap-2 border-2 border-pink-200 hover:border-purple-400 hover:bg-purple-50"
              >
                <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center text-lg`}>
                  {action.emoji}
                </div>
                <span className="text-xs text-gray-700">{action.name}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Step Progress */}
      <Card className="bg-white/70 backdrop-blur-sm border-pink-200">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
            <Target className="w-5 h-5 text-purple-600" />
            This Week's Steps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-4">
            {weeklyOverview.map((day, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                  day.completed 
                    ? 'bg-gradient-to-br from-pink-500 to-purple-500 text-white' 
                    : index < 5 
                      ? 'bg-gray-200 text-gray-500'
                      : 'bg-pink-100 text-pink-600'
                }`}>
                  {day.completed ? '✓' : day.day.charAt(0)}
                </div>
                <span className="text-xs text-gray-500">{day.day}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-600" />
              <span className="text-sm text-purple-800">Great progress! 4 days above goal</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step Achievement */}
      <Card className="bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🏆</div>
            <div className="flex-1">
              <h4 className="text-purple-800 mb-1">Step Champion!</h4>
              <p className="text-sm text-purple-600">You've walked over 60,000 steps this week</p>
            </div>
            <Badge className="bg-purple-100 text-purple-800">+100 XP</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Today's Step Challenge */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-purple-800 mb-1">Step Challenge</h4>
              <p className="text-sm text-purple-600">Reach 12,000 steps today for bonus points!</p>
            </div>
            <Button size="sm" className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600">
              Accept
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}