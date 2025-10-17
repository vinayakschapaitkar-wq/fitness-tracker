import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { UserStorage, UserData, Suggestion } from '../utils/user-storage';
import {
  Users,
  Search,
  TrendingUp,
  Activity,
  Target,
  Heart,
  Calendar,
  MessageSquare,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [users, setUsers] = useState<UserData[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [newSuggestion, setNewSuggestion] = useState({
    text: '',
    category: 'workout' as 'workout' | 'diet' | 'lifestyle' | 'goal',
    priority: 'medium' as 'low' | 'medium' | 'high'
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const allUsers = UserStorage.getAllUsers();
    setUsers(allUsers);
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddSuggestion = () => {
    if (selectedUser && newSuggestion.text.trim()) {
      UserStorage.addSuggestion(selectedUser.id, {
        text: newSuggestion.text,
        category: newSuggestion.category,
        priority: newSuggestion.priority
      });
      setNewSuggestion({ text: '', category: 'workout', priority: 'medium' });
      loadUsers();
      // Update selected user
      const updatedUser = UserStorage.getAllUsers().find(u => u.id === selectedUser.id);
      if (updatedUser) setSelectedUser(updatedUser);
    }
  };

  const handleDeleteSuggestion = (suggestionId: string) => {
    if (selectedUser) {
      UserStorage.deleteSuggestion(selectedUser.id, suggestionId);
      loadUsers();
      const updatedUser = UserStorage.getAllUsers().find(u => u.id === selectedUser.id);
      if (updatedUser) setSelectedUser(updatedUser);
    }
  };

  const calculateStats = () => {
    const totalUsers = users.length;
    const avgAge = users.reduce((sum, u) => sum + parseInt(u.age), 0) / totalUsers || 0;
    const activityDistribution = {
      sedentary: users.filter(u => u.activityLevel === 'sedentary').length,
      light: users.filter(u => u.activityLevel === 'light').length,
      moderate: users.filter(u => u.activityLevel === 'moderate').length,
      very: users.filter(u => u.activityLevel === 'very').length
    };

    return { totalUsers, avgAge, activityDistribution };
  };

  const stats = calculateStats();

  const getCategoryColor = (category: string) => {
    const colors = {
      workout: 'bg-purple-100 text-purple-700',
      diet: 'bg-green-100 text-green-700',
      lifestyle: 'bg-blue-100 text-blue-700',
      goal: 'bg-pink-100 text-pink-700'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-gray-100 text-gray-600',
      medium: 'bg-yellow-100 text-yellow-700',
      high: 'bg-red-100 text-red-700'
    };
    return colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-600';
  };

  if (selectedUser) {
    const bmi = UserStorage.calculateBMI(selectedUser.height, selectedUser.weight);
    const bmiInfo = UserStorage.getBMICategory(bmi);
    const recommendations = UserStorage.generateRecommendations(selectedUser);

    return (
      <div className="h-full bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex flex-col">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-lg border-b border-pink-200 shadow-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedUser(null)}
                className="text-purple-600"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Users
              </Button>
              <Badge className="bg-gradient-to-r from-pink-500 to-purple-500 text-white">
                Admin View
              </Badge>
            </div>
          </div>
        </div>

        {/* User Details */}
        <ScrollArea className="flex-1 px-4 py-6">
          <div className="max-w-4xl mx-auto space-y-4">
            {/* User Info Card */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                      {selectedUser.name}
                    </CardTitle>
                    <CardDescription>{selectedUser.email}</CardDescription>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                    {selectedUser.gender === 'male' ? '👨' : selectedUser.gender === 'female' ? '👩' : '🧑'}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500">Age</p>
                    <p className="text-lg font-semibold">{selectedUser.age} years</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500">Gender</p>
                    <p className="text-lg font-semibold capitalize">{selectedUser.gender}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500">Height</p>
                    <p className="text-lg font-semibold">{selectedUser.height} cm</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500">Weight</p>
                    <p className="text-lg font-semibold">{selectedUser.weight} kg</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500">BMI</p>
                    <p className={`text-lg font-semibold ${bmiInfo.color}`}>
                      {bmi.toFixed(1)} ({bmiInfo.category})
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-500">Activity Level</p>
                    <Badge className="capitalize">{selectedUser.activityLevel}</Badge>
                  </div>
                </div>

                <div className="pt-4 border-t border-pink-100">
                  <p className="text-sm text-gray-500 mb-2">Daily Goals</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">Steps Target</p>
                      <p className="text-xl font-bold text-purple-600">
                        {selectedUser.dailyGoals?.steps.toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-pink-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">Calories Target</p>
                      <p className="text-xl font-bold text-pink-600">
                        {selectedUser.dailyGoals?.calories}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-pink-100">
                  <p className="text-sm text-gray-500 mb-1">Registered</p>
                  <p className="text-sm">
                    {new Date(selectedUser.registeredDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* AI-Generated Recommendations */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  AI-Generated Recommendations
                </CardTitle>
                <CardDescription>
                  Based on BMI, age, and activity level
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recommendations.map((rec, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg"
                    >
                      <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-700">{rec}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Custom Suggestions */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-pink-600" />
                  Custom Suggestions
                </CardTitle>
                <CardDescription>
                  Add personalized fitness advice for this user
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Add New Suggestion */}
                <div className="space-y-3 p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg">
                  <div className="space-y-2">
                    <Label>Suggestion Text</Label>
                    <Textarea
                      placeholder="Enter your personalized suggestion..."
                      value={newSuggestion.text}
                      onChange={(e) =>
                        setNewSuggestion({ ...newSuggestion, text: e.target.value })
                      }
                      className="bg-white/80 border-pink-200 focus:border-purple-400"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <select
                        value={newSuggestion.category}
                        onChange={(e) =>
                          setNewSuggestion({
                            ...newSuggestion,
                            category: e.target.value as any
                          })
                        }
                        className="w-full p-2 rounded-lg border border-pink-200 bg-white/80 focus:border-purple-400 focus:outline-none"
                      >
                        <option value="workout">Workout</option>
                        <option value="diet">Diet</option>
                        <option value="lifestyle">Lifestyle</option>
                        <option value="goal">Goal</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label>Priority</Label>
                      <select
                        value={newSuggestion.priority}
                        onChange={(e) =>
                          setNewSuggestion({
                            ...newSuggestion,
                            priority: e.target.value as any
                          })
                        }
                        className="w-full p-2 rounded-lg border border-pink-200 bg-white/80 focus:border-purple-400 focus:outline-none"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>

                  <Button
                    onClick={handleAddSuggestion}
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Suggestion
                  </Button>
                </div>

                {/* Existing Suggestions */}
                <div className="space-y-3">
                  {selectedUser.suggestions && selectedUser.suggestions.length > 0 ? (
                    selectedUser.suggestions.map((suggestion) => (
                      <div
                        key={suggestion.id}
                        className="p-4 bg-white border border-pink-100 rounded-lg space-y-2"
                      >
                        <div className="flex items-start justify-between">
                          <p className="text-sm text-gray-700 flex-1">{suggestion.text}</p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteSuggestion(suggestion.id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getCategoryColor(suggestion.category)}>
                            {suggestion.category}
                          </Badge>
                          <Badge className={getPriorityColor(suggestion.priority)}>
                            {suggestion.priority}
                          </Badge>
                          <span className="text-xs text-gray-500 ml-auto">
                            {new Date(suggestion.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-30" />
                      <p>No custom suggestions yet</p>
                      <p className="text-sm">Add personalized advice above</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>
    );
  }

  // Main Admin Dashboard View
  return (
    <div className="h-full bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-lg border-b border-pink-200 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-xs text-gray-500">Manage users and fitness plans</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="border-pink-200 text-purple-600 hover:bg-purple-50"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="px-4 py-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total Users</p>
                  <p className="text-3xl font-bold">{stats.totalUsers}</p>
                </div>
                <Users className="w-10 h-10 opacity-80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-500 to-pink-600 text-white border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Avg Age</p>
                  <p className="text-3xl font-bold">{stats.avgAge.toFixed(0)}</p>
                </div>
                <Calendar className="w-10 h-10 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Distribution */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-600" />
              Activity Level Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(stats.activityDistribution).map(([level, count]) => (
                <div key={level} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500"></div>
                    <span className="text-sm capitalize">{level}</span>
                  </div>
                  <Badge variant="secondary">{count} users</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Search */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search users by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/70 border-pink-200 focus:border-purple-400"
              />
            </div>
          </CardContent>
        </Card>

        {/* User List */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-700">All Users</h3>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => {
              const bmi = UserStorage.calculateBMI(user.height, user.weight);
              const bmiInfo = UserStorage.getBMICategory(bmi);

              return (
                <Card
                  key={user.id}
                  className="bg-white/80 backdrop-blur-sm border-0 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                  onClick={() => setSelectedUser(user)}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-xl flex-shrink-0">
                          {user.gender === 'male' ? '👨' : user.gender === 'female' ? '👩' : '🧑'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-800 truncate">{user.name}</h4>
                          <p className="text-sm text-gray-600 truncate">{user.email}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="secondary" className="text-xs">
                              {user.age}y
                            </Badge>
                            <Badge className={`text-xs ${bmiInfo.color} bg-opacity-20`}>
                              BMI {bmi.toFixed(1)}
                            </Badge>
                            <Badge variant="outline" className="text-xs capitalize">
                              {user.activityLevel}
                            </Badge>
                          </div>
                          {user.suggestions && user.suggestions.length > 0 && (
                            <div className="flex items-center gap-1 mt-2 text-xs text-purple-600">
                              <MessageSquare className="w-3 h-3" />
                              <span>{user.suggestions.length} suggestions</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <TrendingUp className="w-5 h-5 text-gray-400" />
                    </div>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="text-center py-8 text-gray-500">
                  <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-30" />
                  <p>No users found</p>
                  <p className="text-sm">Users will appear here after registration</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
