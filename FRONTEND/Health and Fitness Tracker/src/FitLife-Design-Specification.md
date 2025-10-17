# FitLife Fitness Tracker - UI Design Specification

## Design System

### Color Palette
- **Primary Pink**: #ec4899 (RGB: 236, 72, 153)
- **Primary Purple**: #a855f7 (RGB: 168, 85, 247)
- **Background Gradient**: Linear gradient from #fdf2f8 via #f3e8ff to #fdf2f8
- **Card Background**: White with 70% opacity (#ffffff/70) with backdrop blur
- **Text Primary**: #1f2937 (Gray-800)
- **Text Secondary**: #6b7280 (Gray-500)
- **Success Green**: #10b981
- **Border**: Pink-200 with 20% opacity

### Typography
- **App Title**: 18px, Medium weight, Gradient text (pink to purple)
- **Screen Headers**: 20px, Semibold
- **Card Titles**: 16px, Medium weight
- **Body Text**: 14px, Normal weight
- **Small Text**: 12px, Normal weight
- **Button Text**: 14px, Medium weight

### Layout & Spacing
- **Mobile Container**: iPhone frame presentation (375px width)
- **Card Padding**: 16px (p-4)
- **Section Spacing**: 24px (space-y-6)
- **Element Spacing**: 16px (gap-4)
- **Border Radius**: 12px (rounded-xl) for cards, 8px (rounded-lg) for buttons

---

## Screen Designs

### 1. Login & Onboarding (3 Steps)

#### Overall Layout
- **Background**: Full gradient background (pink-50 to purple-50 to pink-100)
- **Card**: Centered modal, white with 80% opacity, backdrop blur, no border
- **Icon**: 64px gradient circle with 💪 emoji at top

#### Step 1: Basic Information
- **Header**: "Welcome to FitLife" with gradient text
- **Subtitle**: "Let's set up your fitness journey"
- **Progress Dots**: 3 dots, active ones with pink-purple gradient
- **Form Fields**:
  - Full Name input field
  - Email input field
  - Both with pink-200 borders, purple-400 focus
- **Button**: Full-width gradient button "Continue"

#### Step 2: Physical Details
- **Header**: "Physical Details"
- **Gender Selection**: 3-column grid of buttons (Male 👨, Female 👩, Other 🧑)
- **Physical Stats**: 3-column grid
  - Age (number input)
  - Height in cm (number input)
  - Weight in kg (number input)
- **Navigation**: Continue button + Back button

#### Step 3: Activity Level
- **Header**: "Activity Level"
- **Options**: 4 full-width cards
  - Sedentary 🪑: "Little to no exercise"
  - Light Active 🚶: "Light exercise 1-3 days/week"
  - Moderate 🏃: "Moderate exercise 3-5 days/week"
  - Very Active 💪: "Hard exercise 6-7 days/week"
- **Button**: "Start Your Journey"

---

### 2. Main App Layout

#### Header (Sticky)
- **Background**: White with 80% opacity, backdrop blur
- **Left Side**: 
  - App icon (40px gradient circle with 👟)
  - Title "FitLife" with gradient text
  - Subtitle "Step into wellness"
- **Right Side**:
  - User avatar (32px pink circle with 👟)
  - First name display

#### Bottom Navigation
- **Background**: White with 90% opacity, backdrop blur
- **4 Tabs**: Steps, Activity, Progress, Reminders
- **Active State**: Purple-600 text, purple-50 background, gradient dot indicator
- **Icons**: Home, Sparkles, TrendingUp, Bell (16px)

---

### 3. Steps Dashboard (Primary Screen)

#### Hero Section
- **Background**: Gradient card from pink-400 via purple-500 to pink-500
- **Welcome Message**: "Good morning, Alex!" with subtitle
- **Character**: 👟 emoji with "Step Champion!" badge
- **Steps Progress**:
  - Large progress bar (white with 20% opacity background)
  - "8,547 / 10,000" display
  - "85% Complete" and "1,453 steps to go!"

#### Stats Grid (2x2)
- **Cards**: White with 70% opacity, backdrop blur
- **Metrics**: Steps, Distance, Calories, Active Time
- **Icons**: Colored backgrounds (purple-100/pink-100)
- **Progress Bars**: Small progress indicators with goals

#### Quick Actions
- **2-Column Grid**: "Start Workout" and "Yoga Session"
- **Buttons**: Outline style with gradient icons and hover effects

#### Weekly Overview
- **7-Day Progress**: Circular indicators for each day
- **Completed Days**: Gradient background with checkmarks
- **Today/Future**: Different styling for current and planned days
- **Achievement Banner**: Green gradient with trophy icon

#### Achievements & Challenges
- **Achievement Card**: Trophy emoji with XP badge
- **Step Challenge**: Purple gradient with accept button

---

### 4. Activity Hub

#### Tab Navigation
- **3 Tabs**: Mood Check, Choose Activity, For You
- **Auto-progression**: Mood selection advances to activities

#### Mood Check Tab
- **Mood Selection Grid**: Emoji-based mood selector
- **Success State**: Green gradient card with selected mood
- **Call-to-Action**: Button to advance to activities

#### Choose Activity Tab
- **Workout Section**:
  - Header card with dumbbell icon and 💪 emoji
  - Skill level filters (Beginner, Intermediate, Advanced)
  - Age-appropriate categories
- **Yoga Section**:
  - Header card with heart icon and 🧘‍♀️ emoji
  - Age-based categorization
  - Gentle to advanced options

#### Recommendations Tab
- **Personalized Cards**: Based on selected mood intensity
- **Activity Suggestions**: Low/Medium/High intensity recommendations
- **Daily Tips**: Hydration, rest, listening to body

---

### 5. Progress Reports

#### Header
- **Time Selector**: Dropdown (This Week, This Month, This Year)
- **Title**: "Track your fitness journey over time"

#### Key Metrics (3-Column Grid)
- **Weekly Average**: Steps with percentage change
- **Weight Change**: Monthly progress with trend arrow
- **Workout Streak**: Current streak with "New Record!" badge

#### Chart Tabs
- **4 Tabs**: Steps, Weight, Workouts, Calories
- **Chart Types**:
  - Steps: Bar chart with goal line
  - Weight: Line chart with trend points
  - Workouts: Area chart with frequency
  - Calories: Dual bar chart (burned vs consumed)

#### Achievements Section
- **Achievement Cards**: Emoji icons with titles and descriptions
- **Recent Timestamps**: "3 days ago", "1 week ago" format

---

### 6. Reminders

#### Header Section
- **Gradient Background**: Pink-100 via purple-100
- **Stats Display**: Active reminders count and total count
- **Bell Icon**: Gradient circle with bell icon

#### Add New Reminder
- **Dashed Border Card**: Purple gradient on hover
- **Plus Icon**: With "Add New Reminder" text

#### Reminder List
- **Reminder Cards**: White with 70% opacity
- **Components**:
  - Emoji icon (48px gradient background)
  - Title with type badge
  - Description and time with clock icon
  - Toggle switch for enable/disable

#### Quick Setup
- **Purple Gradient Card**: "Quick Setup" section
- **2-Column Grid**: "Daily Goals" and "Workout Times" buttons

---

## Component Specifications

### Buttons
- **Primary**: Gradient background (pink-500 to purple-500)
- **Secondary**: Outline with pink-200 border
- **Ghost**: Transparent with hover effects
- **Height**: 40px standard, 48px for important actions
- **Border Radius**: 12px

### Cards
- **Background**: White with 70% opacity (#ffffff/70)
- **Backdrop Filter**: Blur effect
- **Border**: Pink-200 with subtle shadow
- **Padding**: 16px
- **Radius**: 12px

### Input Fields
- **Background**: White with 70% opacity
- **Border**: Pink-200 default, purple-400 on focus
- **Height**: 40px
- **Padding**: 12px horizontal
- **Radius**: 8px

### Progress Bars
- **Height**: 12px for main progress, 8px for small
- **Background**: Gray-200 or white with 20% opacity
- **Fill**: Gradient from pink-500 to purple-500
- **Radius**: Full rounded

### Badges
- **Type Badges**: Colored backgrounds matching content type
- **XP Badges**: Purple-100 background with purple-800 text
- **Small Size**: 12px text, 4px padding

### Icons
- **Size**: 16px for navigation, 20px for headers, 24px for features
- **Colors**: Match the theme context (purple-600, pink-600)
- **Background Circles**: 32px-48px with gradient backgrounds

---

## Mobile-First Responsive Design

### Breakpoints
- **Mobile**: 375px (iPhone frame)
- **Content Width**: Full width with 16px side padding
- **Grid Systems**: 2-column for stats, 3-column for small items

### Touch Targets
- **Minimum Size**: 44px for all interactive elements
- **Spacing**: 8px minimum between touch targets
- **Button Height**: 40px minimum, 48px for primary actions

### Typography Scale
- **Mobile Optimized**: Slightly larger text for readability
- **Line Height**: 1.5 for body text, 1.4 for headings
- **Contrast**: WCAG AA compliant

---

## Animation & Interactions

### Transitions
- **Duration**: 200ms for micro-interactions, 300ms for state changes
- **Easing**: Ease-out for entrances, ease-in for exits
- **Properties**: Transform, opacity, background-color

### Hover States
- **Cards**: Subtle lift with shadow increase
- **Buttons**: Gradient color intensification
- **Interactive Elements**: Color shifts and border changes

### Loading States
- **Skeleton Loading**: For data-heavy components
- **Progress Indicators**: For multi-step processes
- **Spinner**: For async operations

---

## Accessibility Features

### Screen Reader Support
- **Semantic HTML**: Proper heading hierarchy
- **Alt Text**: Descriptive text for all images and icons
- **Labels**: Clear labeling for all form elements

### Keyboard Navigation
- **Tab Order**: Logical flow through interactive elements
- **Focus Indicators**: Visible focus states
- **Shortcuts**: Standard keyboard shortcuts where applicable

### Color & Contrast
- **High Contrast**: 4.5:1 ratio for normal text
- **Color Independence**: No color-only information conveyance
- **Alternative Indicators**: Icons and text alongside color coding

---

This specification provides all the details needed to recreate the FitLife fitness tracker design in Figma, ensuring pixel-perfect accuracy and comprehensive coverage of all user interface elements.