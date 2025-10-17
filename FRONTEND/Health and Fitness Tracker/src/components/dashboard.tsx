import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Activity, Target, Flame, Clock, Heart, Footprints } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

const dailyStats = [
  {
    title: "Steps",
    value: "8,547",
    goal: "10,000",
    progress: 85,
    icon: Footprints,
    color: "text-blue-600"
  },
  {
    title: "Calories",
    value: "542",
    goal: "750",
    progress: 72,
    icon: Flame,
    color: "text-orange-600"
  },
  {
    title: "Active Time",
    value: "45",
    goal: "60",
    progress: 75,
    unit: "min",
    icon: Clock,
    color: "text-green-600"
  },
  {
    title: "Heart Rate",
    value: "72",
    goal: "Average",
    progress: 0,
    unit: "bpm",
    icon: Heart,
    color: "text-red-600"
  }
];

const recentWorkouts = [
  {
    name: "Morning Run",
    duration: "32 min",
    calories: "245",
    type: "Cardio",
    time: "2 hours ago"
  },
  {
    name: "Upper Body Strength",
    duration: "45 min", 
    calories: "189",
    type: "Strength",
    time: "Yesterday"
  },
  {
    name: "Yoga Flow",
    duration: "25 min",
    calories: "108",
    type: "Flexibility",
    time: "2 days ago"
  }
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-blue-600 to-pink-600 p-6">
        <div className="relative z-10">
          <h2 className="text-white text-2xl mb-2">Good morning, Alex!</h2>
          <p className="text-blue-100">You're 85% towards your daily step goal. Keep it up!</p>
        </div>
        <div className="absolute right-4 top-4 opacity-20">
          <Activity className="w-16 h-16 text-white" />
        </div>
      </div>

      {/* Daily Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {dailyStats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-gray-500">{stat.title}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl">{stat.value}</span>
                    {stat.unit && <span className="text-sm text-gray-500">{stat.unit}</span>}
                  </div>
                  {stat.progress > 0 && (
                    <div className="space-y-1">
                      <Progress value={stat.progress} className="h-2" />
                      <p className="text-xs text-gray-500">Goal: {stat.goal}</p>
                    </div>
                  )}
                  {stat.progress === 0 && (
                    <p className="text-xs text-gray-500">{stat.goal}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Workouts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Recent Workouts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentWorkouts.map((workout, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium">{workout.name}</h4>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{workout.duration}</span>
                    <span>•</span>
                    <span>{workout.calories} cal</span>
                    <span>•</span>
                    <span>{workout.type}</span>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{workout.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Weekly Goal */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Weekly Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Workouts</span>
                  <span>4/5</span>
                </div>
                <Progress value={80} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Active Minutes</span>
                  <span>285/300</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Calories Burned</span>
                  <span>2,450/3,000</span>
                </div>
                <Progress value={82} className="h-2" />
              </div>
            </div>
            
            <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-700">
                Great job! You're ahead of last week's progress by 15%.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Motivational Banner */}
      <Card className="overflow-hidden">
        <div className="relative">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1653341859296-b92ef5dc553e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwcGVyc29uJTIwb3V0ZG9vcnN8ZW58MXx8fHwxNzU3NzAwNTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Person running outdoors"
            className="w-full h-32 object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-lg mb-2">Ready for your next workout?</h3>
              <p className="text-sm opacity-90">Start a new session and crush your goals!</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}