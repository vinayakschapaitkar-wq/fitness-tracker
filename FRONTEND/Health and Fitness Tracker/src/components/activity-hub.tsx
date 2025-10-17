import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { MoodTracker } from "./mood-tracker";
import { WorkoutSelection } from "./workout-selection";
import { YogaSelection } from "./yoga-selection";
import { Dumbbell, Heart, Sparkles } from "lucide-react";

export function ActivityHub() {
  const [selectedMood, setSelectedMood] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("mood");

  const handleMoodSelect = (mood: any) => {
    setSelectedMood(mood);
    // Auto-advance to activity selection after mood is selected
    setTimeout(() => {
      setActiveTab("activities");
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-6 h-6 text-purple-600" />
          <h2 className="text-purple-800">Activity Hub</h2>
        </div>
        <p className="text-gray-600">Start with your mood, then choose your activity</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="mood" className="text-xs">
            Mood Check
          </TabsTrigger>
          <TabsTrigger value="activities" className="text-xs">
            Choose Activity
          </TabsTrigger>
          <TabsTrigger value="recommendations" className="text-xs">
            For You
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mood" className="space-y-4">
          <MoodTracker onMoodSelect={handleMoodSelect} selectedMood={selectedMood} />
          
          {selectedMood && (
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-3xl mb-2">{selectedMood.emoji}</div>
                  <h3 className="text-green-800 mb-2">Perfect! You're feeling {selectedMood.name}</h3>
                  <p className="text-sm text-green-600 mb-3">
                    Ready to choose your activity? Tap "Choose Activity" above!
                  </p>
                  <Button 
                    onClick={() => setActiveTab("activities")}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Let's Go!
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="activities" className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {/* Workout Option */}
            <Card className="cursor-pointer transition-all hover:shadow-lg border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center">
                    <Dumbbell className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-purple-800 mb-1">Workout Programs</h3>
                    <p className="text-sm text-purple-600">Beginner to Advanced fitness routines</p>
                  </div>
                  <div className="text-2xl">💪</div>
                </div>
              </CardContent>
            </Card>

            {/* Workout Selection */}
            <WorkoutSelection selectedMoodIntensity={selectedMood?.intensity} />

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-sm text-gray-500">OR</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            {/* Yoga Option */}
            <Card className="cursor-pointer transition-all hover:shadow-lg border-2 border-pink-200 bg-gradient-to-r from-pink-50 to-purple-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-pink-600 rounded-2xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-pink-800 mb-1">Yoga Sessions</h3>
                    <p className="text-sm text-pink-600">Age-appropriate yoga for everyone</p>
                  </div>
                  <div className="text-2xl">🧘‍♀️</div>
                </div>
              </CardContent>
            </Card>

            {/* Yoga Selection */}
            <YogaSelection selectedMoodIntensity={selectedMood?.intensity} />
          </div>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Personalized Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedMood ? (
                <div className="space-y-3">
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="text-purple-800 mb-2">Based on your {selectedMood.name} mood:</h4>
                    <div className="space-y-2">
                      {selectedMood.intensity === "low" && (
                        <>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">🧘‍♀️</span>
                            <span className="text-sm">Gentle Yoga or Meditation</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">🚶‍♀️</span>
                            <span className="text-sm">Light Walking or Stretching</span>
                          </div>
                        </>
                      )}
                      {selectedMood.intensity === "medium" && (
                        <>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">🏃‍♀️</span>
                            <span className="text-sm">Moderate Cardio or Yoga Flow</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">💪</span>
                            <span className="text-sm">Strength Training (Intermediate)</span>
                          </div>
                        </>
                      )}
                      {selectedMood.intensity === "high" && (
                        <>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">🔥</span>
                            <span className="text-sm">HIIT or Advanced Workouts</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">⚡</span>
                            <span className="text-sm">Power Yoga or Intense Cardio</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="text-blue-800 mb-2">Today's Suggestions:</h4>
                    <div className="space-y-2 text-sm">
                      <div>• Try a 20-minute session to match your energy</div>
                      <div>• Stay hydrated during your activity</div>
                      <div>• Listen to your body and rest when needed</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-3">😊</div>
                  <h3 className="text-gray-800 mb-2">Check your mood first!</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Tell us how you're feeling to get personalized recommendations
                  </p>
                  <Button onClick={() => setActiveTab("mood")}>
                    Check My Mood
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}