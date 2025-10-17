import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Heart, Play, Clock, Users, Star } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

const ageGroups = [
  {
    id: "kids",
    name: "Kids (3-12)",
    description: "Fun, animated yoga sessions for children",
    icon: "🧸",
    color: "bg-pink-100 border-pink-300",
    textColor: "text-pink-800",
    image: "https://images.unsplash.com/photo-1630571050152-49d673ccfe13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIweW9nYSUyMGNoaWxkcmVuJTIwbWVkaXRhdGlvbnxlbnwxfHx8fDE3NTc3MDE0NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    sessions: [
      {
        name: "Animal Adventure Yoga",
        duration: "15 min",
        type: "Interactive Story",
        difficulty: "Beginner",
        hasAnimation: true,
        poses: 8
      },
      {
        name: "Superhero Poses",
        duration: "12 min", 
        type: "Fun & Games",
        difficulty: "Beginner",
        hasAnimation: true,
        poses: 6
      },
      {
        name: "Bedtime Calm",
        duration: "10 min",
        type: "Relaxation",
        difficulty: "Beginner",
        hasAnimation: true,
        poses: 5
      }
    ]
  },
  {
    id: "teens",
    name: "Teens (13-19)",
    description: "Building confidence and flexibility",
    icon: "🌟",
    color: "bg-purple-100 border-purple-300",
    textColor: "text-purple-800",
    image: "https://images.unsplash.com/photo-1591259354202-d1e6123e7b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWVuJTIweW9nYSUyMHlvdW5nJTIwYWR1bHQlMjBtZWRpdGF0aW9ufGVufDF8fHx8MTc1NzcwMTQ3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    sessions: [
      {
        name: "Confidence Flow",
        duration: "25 min",
        type: "Vinyasa",
        difficulty: "Beginner-Intermediate",
        hasAnimation: false,
        poses: 12
      },
      {
        name: "Stress Relief Yoga",
        duration: "20 min",
        type: "Restorative",
        difficulty: "Beginner",
        hasAnimation: false,
        poses: 8
      },
      {
        name: "Power Teen Flow",
        duration: "30 min",
        type: "Power Yoga",
        difficulty: "Intermediate",
        hasAnimation: false,
        poses: 15
      }
    ]
  },
  {
    id: "adults",
    name: "Adults (20-59)",
    description: "Comprehensive yoga for all fitness levels",
    icon: "🧘‍♀️",
    color: "bg-blue-100 border-blue-300",
    textColor: "text-blue-800",
    image: "https://images.unsplash.com/photo-1591259354202-d1e6123e7b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWVuJTIweW9nYSUyMHlvdW5nJTIwYWR1bHQlMjBtZWRpdGF0aW9ufGVufDF8fHx8MTc1NzcwMTQ3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    sessions: [
      {
        name: "Morning Energizer",
        duration: "30 min",
        type: "Vinyasa Flow",
        difficulty: "Intermediate",
        hasAnimation: false,
        poses: 18
      },
      {
        name: "Deep Stretch",
        duration: "35 min",
        type: "Yin Yoga",
        difficulty: "All Levels",
        hasAnimation: false,
        poses: 10
      },
      {
        name: "Power Yoga Challenge",
        duration: "45 min",
        type: "Power Yoga",
        difficulty: "Advanced",
        hasAnimation: false,
        poses: 25
      },
      {
        name: "Meditation & Breathwork",
        duration: "20 min",
        type: "Meditation",
        difficulty: "All Levels", 
        hasAnimation: false,
        poses: 5
      }
    ]
  },
  {
    id: "seniors",
    name: "Seniors (60+)",
    description: "Gentle, accessible yoga for mature bodies",
    icon: "🌸",
    color: "bg-green-100 border-green-300",
    textColor: "text-green-800",
    image: "https://images.unsplash.com/photo-1742632660758-3bd589205a70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5pb3IlMjB5b2dhJTIwZWxkZXJseSUyMHN0cmV0Y2hpbmd8ZW58MXx8fHwxNzU3NzAxNDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    sessions: [
      {
        name: "Chair Yoga",
        duration: "20 min",
        type: "Chair-Based",
        difficulty: "Gentle",
        hasAnimation: false,
        poses: 10
      },
      {
        name: "Gentle Morning Flow",
        duration: "25 min",
        type: "Gentle Hatha",
        difficulty: "Gentle",
        hasAnimation: false,
        poses: 12
      },
      {
        name: "Balance & Stability",
        duration: "18 min",
        type: "Therapeutic",
        difficulty: "Gentle",
        hasAnimation: false,
        poses: 8
      },
      {
        name: "Relaxation & Breathing",
        duration: "15 min",
        type: "Restorative",
        difficulty: "Gentle",
        hasAnimation: false,
        poses: 6
      }
    ]
  }
];

interface YogaSelectionProps {
  selectedMoodIntensity?: string;
}

export function YogaSelection({ selectedMoodIntensity }: YogaSelectionProps) {
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string | null>(null);
  const [activeSession, setActiveSession] = useState<string | null>(null);

  const getRecommendedIntensity = () => {
    if (selectedMoodIntensity === "low") return "Gentle or Restorative";
    if (selectedMoodIntensity === "high") return "Power or Advanced";
    return "Intermediate or Vinyasa";
  };

  const startYogaSession = (sessionName: string) => {
    setActiveSession(sessionName);
    // In a real app, this would start the yoga session
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart className="w-6 h-6 text-purple-600" />
          <h2 className="text-purple-800">Yoga Sessions</h2>
        </div>
        <p className="text-gray-600">Choose your age group for personalized yoga</p>
        {selectedMoodIntensity && (
          <Badge className="mt-2 bg-purple-100 text-purple-800">
            Recommended: {getRecommendedIntensity()}
          </Badge>
        )}
      </div>

      {/* Age Group Selection */}
      <div className="space-y-4">
        {ageGroups.map((group) => (
          <Card 
            key={group.id}
            className={`cursor-pointer transition-all ${
              selectedAgeGroup === group.id ? 'ring-2 ring-purple-500 shadow-lg' : ''
            }`}
            onClick={() => setSelectedAgeGroup(selectedAgeGroup === group.id ? null : group.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-lg ${group.color}`}>
                  <span className="text-xl">{group.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className={group.textColor}>{group.name}</h3>
                  <p className="text-sm text-gray-600">{group.description}</p>
                </div>
                <div className={`px-3 py-1 rounded-full ${group.color} ${group.textColor} text-xs`}>
                  {group.sessions.length} sessions
                </div>
              </div>

              {selectedAgeGroup === group.id && (
                <div className="space-y-3 border-t pt-4">
                  <div className="mb-3">
                    <ImageWithFallback 
                      src={group.image}
                      alt={`${group.name} yoga`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </div>

                  {group.sessions.map((session, index) => (
                    <div key={index} className="bg-white rounded-lg p-3 border">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4>{session.name}</h4>
                            {session.hasAnimation && (
                              <Badge className="bg-pink-100 text-pink-800 text-xs">
                                Animated
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {session.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {session.poses} poses
                            </span>
                            <span>{session.type}</span>
                          </div>
                        </div>
                        <Badge 
                          variant={session.difficulty.includes('Gentle') ? 'secondary' : 
                                  session.difficulty.includes('Advanced') ? 'destructive' : 'default'}
                        >
                          {session.difficulty}
                        </Badge>
                      </div>
                      <Button 
                        className="w-full"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          startYogaSession(session.name);
                        }}
                        disabled={activeSession !== null}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {session.hasAnimation ? 'Watch & Practice' : 'Start Session'}
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Session Indicator */}
      {activeSession && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-green-800">Yoga Session Active</h3>
                <p className="text-green-600">{activeSession}</p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setActiveSession(null)}
              >
                End Session
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}