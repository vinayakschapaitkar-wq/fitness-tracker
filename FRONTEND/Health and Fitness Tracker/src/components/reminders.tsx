import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Bell, Plus, Clock, Target, Zap } from "lucide-react";

interface Reminder {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "workout" | "water" | "steps" | "custom";
  enabled: boolean;
  icon: string;
}

export function Reminders() {
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: "1",
      title: "Morning Workout",
      description: "Time for your daily workout session",
      time: "07:00",
      type: "workout",
      enabled: true,
      icon: "💪"
    },
    {
      id: "2", 
      title: "Step Goal Check",
      description: "Check your step progress",
      time: "12:00",
      type: "steps",
      enabled: true,
      icon: "👟"
    },
    {
      id: "3",
      title: "Evening Walk",
      description: "Take a relaxing evening walk",
      time: "18:00",
      type: "workout",
      enabled: false,
      icon: "🚶"
    },
    {
      id: "4",
      title: "Bedtime Stretch",
      description: "Wind down with some light stretching",
      time: "21:00",
      type: "workout",
      enabled: true,
      icon: "🧘"
    }
  ]);

  const toggleReminder = (id: string) => {
    setReminders(prev => 
      prev.map(reminder => 
        reminder.id === id 
          ? { ...reminder, enabled: !reminder.enabled }
          : reminder
      )
    );
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "workout": return "bg-purple-100 text-purple-700";
      case "steps": return "bg-pink-100 text-pink-700";
      case "water": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const activeReminders = reminders.filter(r => r.enabled).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-pink-100 via-purple-100 to-pink-100 rounded-xl p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-1">Reminders</h2>
            <p className="text-sm text-gray-600">Stay on track with your goals</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center text-white text-xl mb-2">
              <Bell className="w-6 h-6" />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-white/70 rounded-xl p-3 flex-1">
            <div className="text-lg font-semibold text-gray-800">{activeReminders}</div>
            <div className="text-sm text-gray-600">Active Reminders</div>
          </div>
          <div className="bg-white/70 rounded-xl p-3 flex-1">
            <div className="text-lg font-semibold text-gray-800">{reminders.length}</div>
            <div className="text-sm text-gray-600">Total Set</div>
          </div>
        </div>
      </div>

      {/* Add New Reminder */}
      <Card className="bg-white/70 backdrop-blur-sm border-pink-200">
        <CardContent className="p-4">
          <Button 
            variant="outline" 
            className="w-full h-16 border-2 border-dashed border-pink-300 hover:border-purple-400 hover:bg-purple-50 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl flex items-center justify-center">
                <Plus className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-left">
                <div className="font-medium text-gray-800">Add New Reminder</div>
                <div className="text-sm text-gray-600">Set a custom reminder</div>
              </div>
            </div>
          </Button>
        </CardContent>
      </Card>

      {/* Reminders List */}
      <div className="space-y-3">
        {reminders.map((reminder) => (
          <Card key={reminder.id} className="bg-white/70 backdrop-blur-sm border-pink-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl flex items-center justify-center text-lg">
                    {reminder.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-gray-800">{reminder.title}</h3>
                      <Badge variant="secondary" className={getTypeColor(reminder.type)}>
                        {reminder.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{reminder.description}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {reminder.time}
                    </div>
                  </div>
                </div>
                <Switch
                  checked={reminder.enabled}
                  onCheckedChange={() => toggleReminder(reminder.id)}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-purple-800 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Quick Setup
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-14 flex-col gap-1 border-purple-200 hover:bg-purple-100">
              <Target className="w-4 h-4 text-purple-600" />
              <span className="text-xs">Daily Goals</span>
            </Button>
            <Button variant="outline" className="h-14 flex-col gap-1 border-purple-200 hover:bg-purple-100">
              <Bell className="w-4 h-4 text-purple-600" />
              <span className="text-xs">Workout Times</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}