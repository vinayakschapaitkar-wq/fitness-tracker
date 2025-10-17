import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Plus, Clock, Flame, Play, Pause, Square } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

const workoutTemplates = [
  {
    name: "Full Body HIIT",
    duration: "30 min",
    calories: "350-450",
    difficulty: "High",
    type: "HIIT",
    exercises: 8
  },
  {
    name: "Upper Body Strength", 
    duration: "45 min",
    calories: "200-300",
    difficulty: "Medium",
    type: "Strength",
    exercises: 6
  },
  {
    name: "Morning Yoga",
    duration: "25 min", 
    calories: "100-150",
    difficulty: "Low",
    type: "Flexibility",
    exercises: 12
  },
  {
    name: "Cardio Blast",
    duration: "20 min",
    calories: "300-400", 
    difficulty: "High",
    type: "Cardio",
    exercises: 5
  }
];

const recentWorkouts = [
  {
    name: "Morning Run",
    date: "Today",
    duration: "32 min",
    calories: 245,
    type: "Cardio"
  },
  {
    name: "Upper Body Strength",
    date: "Yesterday", 
    duration: "45 min",
    calories: 189,
    type: "Strength"
  },
  {
    name: "HIIT Circuit",
    date: "Jan 10",
    duration: "28 min",
    calories: 312,
    type: "HIIT"
  },
  {
    name: "Yoga Flow",
    date: "Jan 9",
    duration: "25 min", 
    calories: 108,
    type: "Flexibility"
  }
];

export function Workouts() {
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [currentTime, setCurrentTime] = useState("00:00");
  const [activeWorkout, setActiveWorkout] = useState<string | null>(null);

  const startWorkout = (workoutName: string) => {
    setActiveWorkout(workoutName);
    setIsTimerRunning(true);
    // In a real app, you'd start an actual timer here
  };

  const stopWorkout = () => {
    setActiveWorkout(null);
    setIsTimerRunning(false);
    setCurrentTime("00:00");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Workouts</h2>
          <p className="text-gray-600">Choose a workout or create your own</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Workout
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Workout</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="workout-name">Workout Name</Label>
                <Input id="workout-name" placeholder="Enter workout name" />
              </div>
              <div>
                <Label htmlFor="workout-type">Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select workout type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cardio">Cardio</SelectItem>
                    <SelectItem value="strength">Strength</SelectItem>
                    <SelectItem value="hiit">HIIT</SelectItem>
                    <SelectItem value="flexibility">Flexibility</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="duration">Duration (min)</Label>
                  <Input id="duration" type="number" placeholder="30" />
                </div>
                <div>
                  <Label htmlFor="difficulty">Difficulty</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Create Workout</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Active Workout Timer */}
      {activeWorkout && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-green-800">Active Workout</h3>
                <p className="text-green-600">{activeWorkout}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-2xl text-green-800">{currentTime}</div>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                  >
                    {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                  <Button size="sm" variant="outline" onClick={stopWorkout}>
                    <Square className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Workout Templates */}
      <div>
        <h3 className="mb-4">Quick Start Workouts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {workoutTemplates.map((workout, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4>{workout.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {workout.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        {workout.calories} cal
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <Badge 
                      variant={workout.difficulty === 'High' ? 'destructive' : workout.difficulty === 'Medium' ? 'default' : 'secondary'}
                    >
                      {workout.difficulty}
                    </Badge>
                    <Badge variant="outline">{workout.type}</Badge>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{workout.exercises} exercises</p>
                <Button 
                  className="w-full" 
                  onClick={() => startWorkout(workout.name)}
                  disabled={activeWorkout !== null}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Workout
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Workouts */}
      <div>
        <h3 className="mb-4">Recent Workouts</h3>
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {recentWorkouts.map((workout, index) => (
                <div key={index} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div>
                          <h4>{workout.name}</h4>
                          <p className="text-sm text-gray-500">{workout.date}</p>
                        </div>
                        <Badge variant="outline">{workout.type}</Badge>
                      </div>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                      <div>{workout.duration}</div>
                      <div>{workout.calories} cal</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Workout Banner */}
      <Card className="overflow-hidden">
        <div className="relative">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1756115484694-009466dbaa67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29ya291dCUyMGd5bXxlbnwxfHx8fDE3NTc2NjU2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Fitness workout"
            className="w-full h-32 object-cover"  
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-lg mb-2">Create Custom Workouts</h3>
              <p className="text-sm opacity-90">Design personalized routines for your fitness goals</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}