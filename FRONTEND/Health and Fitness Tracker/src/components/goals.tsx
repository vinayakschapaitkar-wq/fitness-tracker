import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Plus, Target, CheckCircle, Clock, Edit } from "lucide-react";

const currentGoals = [
  {
    id: 1,
    title: "Daily Steps",
    target: 10000,
    current: 8547,
    unit: "steps",
    category: "Activity",
    deadline: "Daily",
    progress: 85
  },
  {
    id: 2,
    title: "Weekly Workouts",
    target: 5,
    current: 4,
    unit: "workouts",
    category: "Exercise",
    deadline: "Weekly",
    progress: 80
  },
  {
    id: 3,
    title: "Weight Loss",
    target: 75,
    current: 74.1,
    unit: "kg",
    category: "Health",
    deadline: "Feb 28",
    progress: 92
  },
  {
    id: 4,
    title: "Water Intake",
    target: 8,
    current: 6,
    unit: "glasses",
    category: "Nutrition",
    deadline: "Daily",
    progress: 75
  },
  {
    id: 5,
    title: "Sleep Hours",
    target: 8,
    current: 7.2,
    unit: "hours",
    category: "Recovery",
    deadline: "Daily",
    progress: 90
  }
];

const completedGoals = [
  {
    title: "Run 5K without stopping",
    completedDate: "Jan 5, 2024",
    category: "Cardio"
  },
  {
    title: "Workout 4 times per week",
    completedDate: "Dec 20, 2023",
    category: "Exercise"
  },
  {
    title: "Reduce sugar intake",
    completedDate: "Nov 15, 2023",
    category: "Nutrition"
  }
];

const goalCategories = ["Activity", "Exercise", "Health", "Nutrition", "Recovery"];

export function Goals() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: "",
    target: "",
    unit: "",
    category: "",
    deadline: ""
  });

  const handleCreateGoal = () => {
    // In a real app, this would add the goal to a database
    console.log("Creating goal:", newGoal);
    setNewGoal({ title: "", target: "", unit: "", category: "", deadline: "" });
    setIsCreateDialogOpen(false);
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Activity: "bg-blue-100 text-blue-800",
      Exercise: "bg-green-100 text-green-800", 
      Health: "bg-red-100 text-red-800",
      Nutrition: "bg-orange-100 text-orange-800",
      Recovery: "bg-purple-100 text-purple-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Goals</h2>
          <p className="text-gray-600">Set and track your fitness objectives</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="goal-title">Goal Title</Label>
                <Input 
                  id="goal-title" 
                  placeholder="e.g., Walk 10,000 steps daily"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="goal-target">Target</Label>
                  <Input 
                    id="goal-target" 
                    type="number" 
                    placeholder="10000"
                    value={newGoal.target}
                    onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="goal-unit">Unit</Label>
                  <Input 
                    id="goal-unit" 
                    placeholder="steps, kg, hours"
                    value={newGoal.unit}
                    onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="goal-category">Category</Label>
                <Select value={newGoal.category} onValueChange={(value) => setNewGoal({ ...newGoal, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {goalCategories.map((category) => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="goal-deadline">Deadline</Label>
                <Select value={newGoal.deadline} onValueChange={(value) => setNewGoal({ ...newGoal, deadline: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select deadline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="custom">Custom Date</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateGoal}>Create Goal</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Goals</p>
                <p className="text-2xl">{currentGoals.length}</p>
              </div>
              <Target className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Completed</p>
                <p className="text-2xl">{completedGoals.length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Average Progress</p>
                <p className="text-2xl">84%</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Goals */}
      <div>
        <h3 className="mb-4">Current Goals</h3>
        <div className="space-y-4">
          {currentGoals.map((goal) => (
            <Card key={goal.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4>{goal.title}</h4>
                      <Badge className={getCategoryColor(goal.category)}>
                        {goal.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500">
                      {goal.current} / {goal.target} {goal.unit} • Due: {goal.deadline}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress</span>
                    <span>{goal.progress}%</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Completed Goals */}
      <div>
        <h3 className="mb-4">Completed Goals</h3>
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {completedGoals.map((goal, index) => (
                <div key={index} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <h4 className="text-gray-700">{goal.title}</h4>
                      <p className="text-sm text-gray-500">Completed on {goal.completedDate}</p>
                    </div>
                  </div>
                  <Badge className={getCategoryColor(goal.category)}>
                    {goal.category}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Motivational Section */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardContent className="p-6">
          <div className="text-center">
            <Target className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="text-green-800 mb-2">You're doing great!</h3>
            <p className="text-green-700 text-sm">
              Keep pushing towards your goals. Every step counts and you're making excellent progress!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}