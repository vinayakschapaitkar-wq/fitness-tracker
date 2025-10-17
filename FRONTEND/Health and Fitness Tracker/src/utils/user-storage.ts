// User data management with localStorage

export interface UserData {
  id: string;
  name: string;
  email: string;
  age: string;
  height: string;
  weight: string;
  gender: string;
  activityLevel: string;
  registeredDate: string;
  suggestions?: Suggestion[];
  dailyGoals?: {
    steps: number;
    calories: number;
  };
}

export interface Suggestion {
  id: string;
  text: string;
  category: 'workout' | 'diet' | 'lifestyle' | 'goal';
  createdAt: string;
  priority: 'low' | 'medium' | 'high';
}

const USERS_KEY = 'fitlife_users';
const CURRENT_USER_KEY = 'fitlife_current_user';

export const UserStorage = {
  // Get all users
  getAllUsers(): UserData[] {
    const usersJson = localStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  },

  // Save a new user
  saveUser(userDetails: any): UserData {
    const users = this.getAllUsers();
    const userId = `user_${Date.now()}`;
    
    const newUser: UserData = {
      id: userId,
      ...userDetails,
      registeredDate: new Date().toISOString(),
      suggestions: [],
      dailyGoals: this.calculateRecommendedGoals(userDetails)
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(CURRENT_USER_KEY, userId);
    
    return newUser;
  },

  // Get current logged-in user
  getCurrentUser(): UserData | null {
    const userId = localStorage.getItem(CURRENT_USER_KEY);
    if (!userId) return null;
    
    const users = this.getAllUsers();
    return users.find(u => u.id === userId) || null;
  },

  // Update user data
  updateUser(userId: string, updates: Partial<UserData>): void {
    const users = this.getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  },

  // Add suggestion to user
  addSuggestion(userId: string, suggestion: Omit<Suggestion, 'id' | 'createdAt'>): void {
    const users = this.getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
      const newSuggestion: Suggestion = {
        id: `suggestion_${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...suggestion
      };
      
      users[userIndex].suggestions = users[userIndex].suggestions || [];
      users[userIndex].suggestions.push(newSuggestion);
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  },

  // Delete suggestion
  deleteSuggestion(userId: string, suggestionId: string): void {
    const users = this.getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
      users[userIndex].suggestions = users[userIndex].suggestions?.filter(
        s => s.id !== suggestionId
      ) || [];
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  },

  // Calculate BMI
  calculateBMI(height: string, weight: string): number {
    const heightM = parseFloat(height) / 100; // Convert cm to m
    const weightKg = parseFloat(weight);
    return weightKg / (heightM * heightM);
  },

  // Get BMI category
  getBMICategory(bmi: number): { category: string; color: string } {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-600' };
    if (bmi < 25) return { category: 'Normal', color: 'text-green-600' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-600' };
    return { category: 'Obese', color: 'text-red-600' };
  },

  // Calculate recommended daily goals
  calculateRecommendedGoals(user: any): { steps: number; calories: number } {
    const age = parseInt(user.age);
    const activityLevel = user.activityLevel;
    
    let baseSteps = 8000;
    let baseCalories = 2000;

    // Adjust based on activity level
    switch (activityLevel) {
      case 'sedentary':
        baseSteps = 5000;
        baseCalories = 1800;
        break;
      case 'light':
        baseSteps = 7000;
        baseCalories = 2000;
        break;
      case 'moderate':
        baseSteps = 10000;
        baseCalories = 2400;
        break;
      case 'very':
        baseSteps = 12000;
        baseCalories = 2800;
        break;
    }

    // Adjust for age
    if (age > 60) {
      baseSteps = Math.floor(baseSteps * 0.8);
    } else if (age < 30) {
      baseSteps = Math.floor(baseSteps * 1.1);
    }

    return { steps: baseSteps, calories: baseCalories };
  },

  // Generate personalized recommendations
  generateRecommendations(user: UserData): string[] {
    const age = parseInt(user.age);
    const bmi = this.calculateBMI(user.height, user.weight);
    const recommendations: string[] = [];

    // BMI-based recommendations
    const bmiCategory = this.getBMICategory(bmi);
    if (bmiCategory.category === 'Underweight') {
      recommendations.push('Consider strength training to build muscle mass');
      recommendations.push('Focus on nutrient-dense, calorie-rich foods');
    } else if (bmiCategory.category === 'Overweight' || bmiCategory.category === 'Obese') {
      recommendations.push('Increase daily step count gradually');
      recommendations.push('Consider low-impact cardio exercises like swimming or cycling');
      recommendations.push('Focus on portion control and balanced meals');
    }

    // Age-based recommendations
    if (age < 30) {
      recommendations.push('Great time to build a strong fitness foundation with varied workouts');
      recommendations.push('Try high-intensity interval training (HIIT) 2-3 times per week');
    } else if (age >= 30 && age < 50) {
      recommendations.push('Maintain muscle mass with regular strength training');
      recommendations.push('Include flexibility exercises to prevent injuries');
    } else {
      recommendations.push('Focus on low-impact exercises and balance training');
      recommendations.push('Prioritize mobility and flexibility work');
      recommendations.push('Consider activities like yoga, tai chi, or water aerobics');
    }

    // Activity level recommendations
    if (user.activityLevel === 'sedentary') {
      recommendations.push('Start with 15-20 minute walks daily and gradually increase');
      recommendations.push('Set reminders to move every hour during the day');
    } else if (user.activityLevel === 'very') {
      recommendations.push('Ensure adequate rest days for recovery');
      recommendations.push('Consider cross-training to prevent overuse injuries');
    }

    return recommendations;
  },

  // Logout current user
  logout(): void {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};
