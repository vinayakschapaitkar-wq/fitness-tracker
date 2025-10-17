import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { UserStorage, UserData } from '../utils/user-storage';
import {
  User,
  Activity,
  Target,
  MessageSquare,
  TrendingUp,
  Calendar,
  Heart,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';

interface UserProfileProps {
  onBack: () => void;
}

export function UserProfile({ onBack }: UserProfileProps) {
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const currentUser = UserStorage.getCurrentUser();
    setUserData(currentUser);
  }, []);

  if (!userData) {
    return null;
  }

  const bmi = UserStorage.calculateBMI(userData.height, userData.weight);
  const bmiInfo = UserStorage.getBMICategory(bmi);
  const recommendations = UserStorage.generateRecommendations(userData);

  const getCategoryColor = (category: string) => {
    const colors = {
      workout: 'bg-purple-100 text-purple-700',
      diet: 'bg-green-100 text-green-700',
      lifestyle: 'bg-blue-100 text-blue-700',
      goal: 'bg-pink-100 text-pink-700'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const getPriorityIcon = (priority: string) => {
    if (priority === 'high') return '🔥';
    if (priority === 'medium') return '⭐';
    return '💡';
  };

  return (
    <div className="h-full bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-lg border-b border-pink-200 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-purple-600 -ml-2"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
            <h1 className="font-bold text-lg bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              My Profile
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1 px-4 py-6">
        <div className="space-y-4">
          {/* User Info Card */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                  {userData.gender === 'male' ? '👨' : userData.gender === 'female' ? '👩' : '🧑'}
                </div>
                <div>
                  <CardTitle>{userData.name}</CardTitle>
                  <CardDescription>{userData.email}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">Age</p>
                  <p className="text-lg font-semibold">{userData.age} years</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">Gender</p>
                  <p className="text-lg font-semibold capitalize">{userData.gender}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">Height</p>
                  <p className="text-lg font-semibold">{userData.height} cm</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-gray-500">Weight</p>
                  <p className="text-lg font-semibold">{userData.weight} kg</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Health Metrics */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-600" />
                Health Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">BMI</span>
                  <Badge className={`${bmiInfo.color} bg-opacity-20`}>
                    {bmi.toFixed(1)} - {bmiInfo.category}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Activity Level</span>
                  <Badge className="capitalize">{userData.activityLevel}</Badge>
                </div>
              </div>

              <div className="pt-4 border-t border-pink-100">
                <p className="text-sm text-gray-600 mb-3">Your Daily Goals</p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <Target className="w-5 h-5 text-purple-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Steps Goal</p>
                      <p className="text-xs text-gray-600">Daily target</p>
                    </div>
                    <p className="text-lg font-bold text-purple-600">
                      {userData.dailyGoals?.steps.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-pink-50 rounded-lg">
                    <Activity className="w-5 h-5 text-pink-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Calories Goal</p>
                      <p className="text-xs text-gray-600">Daily target</p>
                    </div>
                    <p className="text-lg font-bold text-pink-600">
                      {userData.dailyGoals?.calories}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personalized Recommendations */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
                Personalized Recommendations
              </CardTitle>
              <CardDescription>
                Based on your fitness profile
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg"
                  >
                    <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <p className="text-sm text-gray-700">{rec}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Admin Suggestions */}
          {userData.suggestions && userData.suggestions.length > 0 && (
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-pink-600" />
                  Suggestions from Your Coach
                </CardTitle>
                <CardDescription>
                  Personalized advice for your fitness journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {userData.suggestions
                    .sort((a, b) => {
                      // Sort by priority: high > medium > low
                      const priorityOrder = { high: 3, medium: 2, low: 1 };
                      return (
                        priorityOrder[b.priority as keyof typeof priorityOrder] -
                        priorityOrder[a.priority as keyof typeof priorityOrder]
                      );
                    })
                    .map((suggestion) => (
                      <div
                        key={suggestion.id}
                        className="p-4 bg-white border-2 border-pink-100 rounded-lg space-y-3"
                      >
                        <div className="flex items-start gap-2">
                          <span className="text-xl">{getPriorityIcon(suggestion.priority)}</span>
                          <p className="text-sm text-gray-700 flex-1">{suggestion.text}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getCategoryColor(suggestion.category)}>
                            {suggestion.category}
                          </Badge>
                          {suggestion.priority === 'high' && (
                            <Badge variant="destructive">High Priority</Badge>
                          )}
                          <span className="text-xs text-gray-500 ml-auto">
                            {new Date(suggestion.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Member Since */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 text-gray-600">
                <Calendar className="w-5 h-5" />
                <div>
                  <p className="text-sm">Member since</p>
                  <p className="text-sm font-medium">
                    {new Date(userData.registeredDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
