import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Heart, Zap, Users } from "lucide-react";

const moods = [
  {
    emoji: "😊",
    name: "Happy",
    intensity: "medium",
    color: "bg-yellow-100 border-yellow-300",
    textColor: "text-yellow-800"
  },
  {
    emoji: "😴",
    name: "Tired",
    intensity: "low",
    color: "bg-blue-100 border-blue-300", 
    textColor: "text-blue-800"
  },
  {
    emoji: "💪",
    name: "Energetic",
    intensity: "high",
    color: "bg-green-100 border-green-300",
    textColor: "text-green-800"
  },
  {
    emoji: "😌",
    name: "Calm",
    intensity: "low",
    color: "bg-purple-100 border-purple-300",
    textColor: "text-purple-800"
  },
  {
    emoji: "😤",
    name: "Stressed",
    intensity: "medium",
    color: "bg-red-100 border-red-300",
    textColor: "text-red-800"
  },
  {
    emoji: "🤗",
    name: "Motivated",
    intensity: "high", 
    color: "bg-orange-100 border-orange-300",
    textColor: "text-orange-800"
  },
  {
    emoji: "😐",
    name: "Neutral",
    intensity: "medium",
    color: "bg-gray-100 border-gray-300",
    textColor: "text-gray-800"
  },
  {
    emoji: "🧘‍♀️",
    name: "Peaceful",
    intensity: "low",
    color: "bg-teal-100 border-teal-300",
    textColor: "text-teal-800"
  }
];

const intensityRecommendations = {
  low: {
    icon: Heart,
    title: "Gentle & Restorative",
    description: "Light stretching, breathing exercises, or gentle yoga",
    color: "text-blue-600"
  },
  medium: {
    icon: Users,
    title: "Moderate Activity", 
    description: "Regular workout routine, moderate intensity exercises",
    color: "text-purple-600"
  },
  high: {
    icon: Zap,
    title: "High Energy",
    description: "Intense workouts, HIIT, challenging routines",
    color: "text-green-600"
  }
};

interface MoodTrackerProps {
  onMoodSelect?: (mood: typeof moods[0]) => void;
  selectedMood?: typeof moods[0] | null;
}

export function MoodTracker({ onMoodSelect, selectedMood }: MoodTrackerProps) {
  const [currentMood, setCurrentMood] = useState<typeof moods[0] | null>(selectedMood || null);

  const handleMoodSelect = (mood: typeof moods[0]) => {
    setCurrentMood(mood);
    onMoodSelect?.(mood);
  };

  const recommendation = currentMood ? intensityRecommendations[currentMood.intensity] : null;
  const RecommendationIcon = recommendation?.icon;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-center">How are you feeling today?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-3">
            {moods.map((mood, index) => (
              <button
                key={index}
                onClick={() => handleMoodSelect(mood)}
                className={`
                  flex flex-col items-center p-3 rounded-xl border-2 transition-all
                  ${currentMood?.name === mood.name 
                    ? `${mood.color} scale-105 shadow-md` 
                    : 'bg-white border-gray-200 hover:bg-gray-50'
                  }
                `}
              >
                <span className="text-2xl mb-1">{mood.emoji}</span>
                <span className={`text-xs ${currentMood?.name === mood.name ? mood.textColor : 'text-gray-600'}`}>
                  {mood.name}
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {currentMood && recommendation && (
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-white ${recommendation.color}`}>
                <RecommendationIcon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-purple-800">{recommendation.title}</h4>
                <p className="text-sm text-purple-600">{recommendation.description}</p>
              </div>
              <Badge className="bg-purple-100 text-purple-800 capitalize">
                {currentMood.intensity}
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}