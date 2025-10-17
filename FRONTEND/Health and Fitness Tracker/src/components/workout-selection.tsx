import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dumbbell, Heart, Play, Clock, Flame, Star } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

const workoutCategories = [
  {
    id: "beginner",
    name: "Beginner",
    description: "Perfect for starting your fitness journey",
    icon: "🌱",
    color: "bg-green-100 border-green-300",
    textColor: "text-green-800",
    workouts: [
      {
        name: "Basic Strength Training",
        duration: "20 min",
        calories: "150-200",
        difficulty: "Easy",
        exercises: 6
      },
      {
        name: "Walking Workout",
        duration: "15 min", 
        calories: "100-150",
        difficulty: "Easy",
        exercises: 4
      },
      {
        name: "Gentle Cardio",
        duration: "25 min",
        calories: "180-250",
        difficulty: "Easy",
        exercises: 5
      }
    ]
  },
  {
    id: "intermediate", 
    name: "Intermediate",
    description: "Build strength and endurance",
    icon: "🔥",
    color: "bg-orange-100 border-orange-300",
    textColor: "text-orange-800",
    workouts: [
      {
        name: "Full Body Circuit",
        duration: "35 min",
        calories: "300-400", 
        difficulty: "Medium",
        exercises: 8
      },
      {
        name: "HIIT Training",
        duration: "25 min",
        calories: "350-450",
        difficulty: "Medium",
        exercises: 6
      },
      {
        name: "Strength & Cardio Mix",
        duration: "40 min",
        calories: "400-500",
        difficulty: "Medium", 
        exercises: 10
      }
    ]
  },
  {
    id: "advanced",
    name: "Advanced",
    description: "Push your limits with intense workouts",
    icon: "⚡",
    color: "bg-red-100 border-red-300",
    textColor: "text-red-800",
    workouts: [
      {
        name: "Elite HIIT Challenge",
        duration: "45 min",
        calories: "500-650",
        difficulty: "Hard",
        exercises: 12
      },
      {
        name: "Power Lifting",
        duration: "50 min", 
        calories: "400-550",
        difficulty: "Hard",
        exercises: 8
      },
      {
        name: "Athlete Training",
        duration: "60 min",
        calories: "600-800",
        difficulty: "Hard",
        exercises: 15
      }
    ]
  }
];

interface WorkoutSelectionProps {
  selectedMoodIntensity?: string;
}

export function WorkoutSelection({ selectedMoodIntensity }: WorkoutSelectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeWorkout, setActiveWorkout] = useState<string | null>(null);

  const getRecommendedCategory = () => {
    if (selectedMoodIntensity === "low") return "beginner";
    if (selectedMoodIntensity === "high") return "advanced";
    return "intermediate";
  };

  const recommendedCategory = getRecommendedCategory();

  const startWorkout = (workoutName: string) => {
    setActiveWorkout(workoutName);
    // In a real app, this would start the workout timer/session
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Dumbbell className="w-6 h-6 text-purple-600" />
          <h2 className="text-purple-800">Workout Programs</h2>
        </div>
        <p className="text-gray-600">Choose your fitness level and start training</p>
        {selectedMoodIntensity && (
          <Badge className="mt-2 bg-purple-100 text-purple-800">
            Recommended: {workoutCategories.find(c => c.id === recommendedCategory)?.name}
          </Badge>
        )}
      </div>

      {/* Category Selection */}
      <div className="space-y-3">
        {workoutCategories.map((category) => (
          <Card 
            key={category.id}
            className={`cursor-pointer transition-all ${
              selectedCategory === category.id ? 'ring-2 ring-purple-500 shadow-lg' : ''
            } ${category.id === recommendedCategory ? 'border-purple-300' : ''}`}
            onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${category.color}`}>
                    <span className="text-xl">{category.icon}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className={category.textColor}>{category.name}</h3>
                      {category.id === recommendedCategory && (
                        <Star className="w-4 h-4 text-purple-600 fill-current" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{category.description}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full ${category.color} ${category.textColor} text-xs`}>
                  {category.workouts.length} workouts
                </div>
              </div>

              {selectedCategory === category.id && (
                <div className="mt-4 space-y-3 border-t pt-4">
                  {category.workouts.map((workout, index) => (
                    <div key={index} className="bg-white rounded-lg p-3 border">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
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
                            <span>{workout.exercises} exercises</span>
                          </div>
                        </div>
                        <Badge variant={workout.difficulty === 'Easy' ? 'secondary' : workout.difficulty === 'Medium' ? 'default' : 'destructive'}>
                          {workout.difficulty}
                        </Badge>
                      </div>
                      <Button 
                        className="w-full"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          startWorkout(workout.name);
                        }}
                        disabled={activeWorkout !== null}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Start Workout
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Workout Indicator */}
      {activeWorkout && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-green-800">Workout in Progress</h3>
                <p className="text-green-600">{activeWorkout}</p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setActiveWorkout(null)}
              >
                Stop
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}