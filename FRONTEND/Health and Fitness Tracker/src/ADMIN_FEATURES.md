# Admin Dashboard Features

## Overview
The FitLife fitness tracker now includes a comprehensive admin dashboard for managing users and providing personalized fitness suggestions.

## How to Access Admin Panel

### For Admins:
1. On the login screen, click the **"Admin Access"** button at the bottom
2. Enter the admin password: `admin123`
3. You'll be redirected to the Admin Dashboard

### For Users:
- Users can view their profile and suggestions by clicking their name/avatar in the top-right corner
- Click the **Settings** icon to logout

## Admin Dashboard Features

### 1. **User Overview**
- Total user count
- Average age of users
- Activity level distribution (sedentary, light, moderate, very active)

### 2. **User Management**
- **Search Users**: Search by name or email
- **View User Details**: Click on any user card to see detailed information
- **User Metrics Display**:
  - Name, email, age, gender
  - Height and weight
  - BMI calculation with category (underweight, normal, overweight, obese)
  - Activity level
  - Registration date
  - Daily goals (steps and calories)

### 3. **AI-Generated Recommendations**
The system automatically generates personalized recommendations based on:
- **BMI Category**: Suggests appropriate exercises and nutrition focus
- **Age Group**: Age-appropriate fitness activities
  - Under 30: HIIT and strength training
  - 30-50: Muscle maintenance and flexibility
  - 50+: Low-impact exercises, balance training
- **Activity Level**: Tailored advice for current fitness level

### 4. **Custom Suggestions System**
Admins can add personalized advice for each user:

**Categories:**
- **Workout**: Exercise and training recommendations
- **Diet**: Nutrition and meal planning advice
- **Lifestyle**: General wellness and habit suggestions
- **Goal**: Specific fitness goal guidance

**Priority Levels:**
- **Low**: General suggestions (💡 icon)
- **Medium**: Important recommendations (⭐ icon)
- **High**: Critical actions (🔥 icon, shown with red badge)

**Features:**
- Add new suggestions with text, category, and priority
- View all suggestions with timestamps
- Delete suggestions when no longer relevant
- Suggestions are sorted by priority (high → medium → low)

### 5. **User Profile View (For Regular Users)**
Users can access their profile to see:
- Personal information and metrics
- Health metrics including BMI
- Daily goals (steps and calories)
- AI-generated recommendations
- Custom suggestions from their coach/admin
- Member since date

## Data Storage

All user data is stored locally using **localStorage**:
- User information persists across sessions
- Data includes: name, email, age, height, weight, gender, activity level
- Suggestions and recommendations are saved per user
- No server required - fully client-side application

## Key Files

- `/utils/user-storage.ts` - User data management and calculations
- `/components/admin-dashboard.tsx` - Admin interface
- `/components/user-profile.tsx` - User profile view
- `/App.tsx` - Main application with routing logic

## BMI Calculation & Recommendations

### BMI Categories:
- **< 18.5**: Underweight (Blue)
- **18.5 - 24.9**: Normal (Green)
- **25 - 29.9**: Overweight (Yellow)
- **≥ 30**: Obese (Red)

### Daily Goals Calculation:
Goals are automatically calculated based on activity level:

| Activity Level | Steps Goal | Calories Goal |
|---------------|-----------|---------------|
| Sedentary     | 5,000     | 1,800        |
| Light         | 7,000     | 2,000        |
| Moderate      | 10,000    | 2,400        |
| Very Active   | 12,000    | 2,800        |

*Goals are adjusted for age: 60+ gets 80% of base steps, under 30 gets 110%*

## Security Note

⚠️ **Demo Implementation**: The current admin authentication uses a simple password check (`admin123`). In a production environment, implement proper authentication with:
- Secure backend authentication
- Encrypted passwords
- Session management
- Role-based access control
- API endpoints for data management

## Future Enhancements

Potential features to add:
- User progress tracking over time
- Activity logs and history
- Workout plan assignment
- Push notifications for reminders
- Export user data to PDF/CSV
- Advanced analytics and charts
- Multi-admin support with different roles
- User messaging system
