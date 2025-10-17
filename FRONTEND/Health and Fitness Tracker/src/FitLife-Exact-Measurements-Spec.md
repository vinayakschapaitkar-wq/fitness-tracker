# FitLife Fitness Tracker - Exact Measurements & Design Specification

## Device Frame & Container
- **iPhone Frame**: 375px width × 812px height
- **Content Area**: Full width with overflow hidden
- **Safe Area**: Respect iOS safe area insets

## Color System (Exact Values)

### Primary Colors
```css
--primary: #ec4899        /* Pink-500 */
--accent: #a855f7         /* Purple-500 */
--background: #fdf2f8     /* Pink-50 */
--card: #ffffff           /* White */
--foreground: #1f2937     /* Gray-800 */
--muted-foreground: #6b7280 /* Gray-500 */
--border: rgba(236, 72, 153, 0.2) /* Pink-500 with 20% opacity */
```

### Gradients
```css
/* Primary Gradient */
background: linear-gradient(135deg, #ec4899 0%, #a855f7 100%)

/* Background Gradient */
background: linear-gradient(135deg, #fdf2f8 0%, #f3e8ff 50%, #fdf2f8 100%)

/* Card Backgrounds */
background: rgba(255, 255, 255, 0.7) /* White with 70% opacity */
background: rgba(255, 255, 255, 0.8) /* Header - 80% opacity */
background: rgba(255, 255, 255, 0.9) /* Bottom nav - 90% opacity */
```

---

## App Layout Structure

### Main Container
- **Height**: 100vh (812px)
- **Background**: Gradient (pink-50 → purple-50 → pink-100)
- **Display**: Flex column
- **Overflow**: Hidden

### Header (Sticky)
- **Height**: 72px (py-4 = 16px top/bottom + content height)
- **Background**: rgba(255, 255, 255, 0.8) with backdrop-blur-lg
- **Border**: Bottom 1px solid rgba(236, 72, 153, 0.2)
- **Padding**: 24px horizontal, 16px vertical
- **Position**: Sticky top
- **Z-index**: 10

#### Header Left Section
- **App Icon Container**: 40px × 40px
- **Border Radius**: 16px (rounded-2xl)
- **Background**: linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #ec4899 100%)
- **Shadow**: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
- **Icon**: 👟 emoji, 18px font-size, white color

#### Header Text
- **Title "FitLife"**:
  - Font-size: 18px
  - Font-weight: 700 (bold)
  - Background: linear-gradient(90deg, #db2777 0%, #9333ea 100%)
  - Background-clip: text
  - Color: transparent
- **Subtitle "Step into wellness"**:
  - Font-size: 12px
  - Color: #6b7280
  - Font-weight: 400

#### Header Right Section
- **User Avatar**: 32px × 32px, rounded-full
- **Background**: #fce7f3 (pink-100)
- **Icon**: 👟 emoji, 14px font-size
- **Username**: 14px font-size, #374151 color, 500 font-weight
- **Gap**: 8px between avatar and name

### Main Content Area
- **Padding**: 16px horizontal, 24px vertical
- **Height**: Flex-1 (remaining space)
- **Overflow**: Auto (scroll)

### Bottom Navigation
- **Height**: 80px total (64px button + 16px padding)
- **Background**: rgba(255, 255, 255, 0.9) with backdrop-blur-lg
- **Border**: Top 1px solid rgba(236, 72, 153, 0.2)
- **Shadow**: 0 -4px 6px -1px rgba(0, 0, 0, 0.1)
- **Padding**: 8px vertical

#### Navigation Buttons
- **Size**: 64px height × auto width
- **Padding**: 12px horizontal
- **Border-radius**: 8px
- **Gap**: 4px between icon and text
- **Display**: Flex column, center aligned

#### Navigation Icons
- **Size**: 20px × 20px
- **Colors**:
  - Active: #9333ea (purple-600)
  - Inactive: #6b7280 (gray-500)

#### Navigation Text
- **Font-size**: 12px
- **Font-weight**: 400
- **Line-height**: 1

#### Active State Indicator
- **Dot**: 4px × 4px
- **Background**: linear-gradient(90deg, #ec4899 0%, #a855f7 100%)
- **Border-radius**: 50%
- **Position**: Below text

---

## Login/Onboarding Screens

### Container Card
- **Width**: 100% max-width 448px (max-w-md)
- **Background**: rgba(255, 255, 255, 0.8) with backdrop-blur-sm
- **Border-radius**: 16px
- **Shadow**: 0 25px 50px -12px rgba(0, 0, 0, 0.25)
- **Border**: None (border-0)
- **Margin**: Auto center
- **Padding**: See sections below

### Header Section
- **Padding**: 24px horizontal, 24px vertical top, 8px bottom
- **Text-align**: Center

#### App Icon
- **Size**: 64px × 64px
- **Background**: linear-gradient(135deg, #f472b6 0%, #8b5cf6 100%)
- **Border-radius**: 16px
- **Margin**: 0 auto 8px auto
- **Icon**: 💪 emoji, 24px font-size, center aligned

#### Title
- **Text**: "Welcome to FitLife"
- **Font-size**: 24px
- **Font-weight**: 600
- **Background**: linear-gradient(90deg, #db2777 0%, #9333ea 100%)
- **Background-clip**: text
- **Color**: transparent
- **Margin-bottom**: 8px

#### Subtitle
- **Text**: "Let's set up your fitness journey"
- **Font-size**: 14px
- **Color**: #6b7280
- **Font-weight**: 400

#### Progress Indicators
- **Container**: Flex, center, gap 8px, padding-top 16px
- **Dots**: 8px × 8px each
- **Border-radius**: 50%
- **Active**: linear-gradient(90deg, #ec4899 0%, #a855f7 100%)
- **Inactive**: #e5e7eb (gray-200)
- **Transition**: colors 200ms ease

### Content Section
- **Padding**: 0 24px 24px 24px
- **Gap**: 24px between elements

### Form Elements

#### Input Fields
- **Height**: 40px
- **Padding**: 12px horizontal
- **Background**: rgba(255, 255, 255, 0.7)
- **Border**: 1px solid #fce7f3 (pink-200)
- **Border-radius**: 8px
- **Font-size**: 16px
- **Focus Border**: #c084fc (purple-400)
- **Transition**: border-color 200ms ease

#### Labels
- **Font-size**: 14px
- **Font-weight**: 500
- **Color**: #374151
- **Margin-bottom**: 8px

#### Gender Selection Buttons
- **Grid**: 3 columns, 8px gap
- **Button Size**: Auto height, full width
- **Padding**: 12px
- **Border**: 2px solid
- **Border-radius**: 12px
- **Transition**: all 200ms ease

**Inactive State**:
- Border: #e5e7eb (gray-200)
- Background: rgba(255, 255, 255, 0.7)
- Hover Border: #fce7f3 (pink-300)

**Active State**:
- Border: #c084fc (purple-400)
- Background: #f3e8ff (purple-50)

**Content**:
- Emoji: 24px font-size, margin-bottom 4px
- Text: 12px font-size, #6b7280 color

#### Number Inputs (Age, Height, Weight)
- **Grid**: 3 columns, 12px gap
- **Height**: 40px
- **Text-align**: Center
- **Same styling as regular inputs**

#### Activity Level Buttons
- **Width**: 100%
- **Padding**: 16px
- **Border**: 2px solid
- **Border-radius**: 12px
- **Text-align**: Left
- **Display**: Flex with 12px gap

**Content Layout**:
- Emoji: 24px font-size
- Text Container: Flex-1
- Title: 16px font-size, 500 weight, #1f2937 color
- Description: 14px font-size, #6b7280 color

### Action Buttons

#### Primary Button (Continue/Start Journey)
- **Width**: 100%
- **Height**: 48px
- **Background**: linear-gradient(90deg, #ec4899 0%, #a855f7 100%)
- **Border**: None
- **Border-radius**: 12px
- **Color**: White
- **Font-size**: 16px
- **Font-weight**: 600
- **Transition**: all 200ms ease
- **Hover**: Intensify gradient colors

#### Back Button
- **Width**: 100%
- **Height**: 40px
- **Background**: Transparent
- **Border**: None
- **Color**: #6b7280
- **Font-size**: 16px
- **Font-weight**: 400
- **Hover Color**: #374151

---

## Dashboard Components

### Hero Card (Steps Progress)
- **Background**: linear-gradient(135deg, #f472b6 0%, #8b5cf6 50%, #ec4899 100%)
- **Border-radius**: 12px
- **Padding**: 16px
- **Color**: White
- **Margin-bottom**: 24px

#### Welcome Section
- **Flex**: Space-between, margin-bottom 16px
- **Title**: 24px font-size, margin-bottom 4px
- **Subtitle**: 14px font-size, rgba(255, 255, 255, 0.8) color

#### Character Section
- **Emoji**: 👟, 24px font-size
- **Badge**: 12px font-size, rgba(255, 255, 255, 0.8) color

#### Progress Container
- **Background**: rgba(255, 255, 255, 0.2)
- **Border-radius**: 12px
- **Padding**: 16px

#### Steps Display
- **Flex**: Space-between, margin-bottom 12px
- **Icon**: 20px × 20px
- **Label**: 16px font-size, 500 weight
- **Numbers**: 18px font-size, 700 weight

#### Progress Bar
- **Height**: 12px
- **Background**: rgba(255, 255, 255, 0.2)
- **Border-radius**: 6px
- **Fill**: White
- **Width**: Based on percentage

#### Progress Text
- **Flex**: Space-between
- **Font-size**: 14px
- **Color**: rgba(255, 255, 255, 0.8)
- **Margin-top**: 8px

### Stats Grid (2×2)
- **Grid**: 2 columns, 16px gap
- **Margin-bottom**: 24px

#### Stat Cards
- **Background**: rgba(255, 255, 255, 0.7) with backdrop-blur-sm
- **Border**: 1px solid rgba(236, 72, 153, 0.2)
- **Border-radius**: 12px
- **Padding**: 16px
- **Shadow**: 0 1px 3px rgba(0, 0, 0, 0.1)

#### Card Header
- **Flex**: Space-between, margin-bottom 12px
- **Icon Container**: 32px × 32px, 8px border-radius
- **Icon**: 16px × 16px
- **Label**: 12px font-size, #6b7280 color

#### Card Content
- **Value**: 20px font-size, 600 weight, #1f2937 color
- **Progress Bar**: 8px height, margin 8px 0
- **Goal Text**: 12px font-size, #6b7280 color

### Quick Actions Card
- **Background**: rgba(255, 255, 255, 0.7) with backdrop-blur-sm
- **Border**: 1px solid rgba(236, 72, 153, 0.2)
- **Border-radius**: 12px
- **Padding**: 16px header, 16px content
- **Margin-bottom**: 24px

#### Header
- **Title**: 18px font-size, 500 weight, #1f2937 color
- **Padding-bottom**: 12px

#### Action Buttons Grid
- **Grid**: 2 columns, 12px gap
- **Button Height**: 64px
- **Border**: 2px solid rgba(236, 72, 153, 0.2)
- **Border-radius**: 8px
- **Display**: Flex column, center aligned
- **Gap**: 8px

#### Button Content
- **Icon Container**: 32px × 32px, 8px border-radius
- **Background**: Gradient based on type
- **Emoji**: 18px font-size
- **Text**: 12px font-size, #374151 color

### Weekly Progress Card
- **Same base styling as Quick Actions Card**

#### Weekly Dots
- **Container**: Flex space-between, margin-bottom 16px
- **Dot Size**: 32px × 32px
- **Border-radius**: 50%
- **Display**: Flex center
- **Font-size**: 12px

**Completed State**:
- Background: linear-gradient(135deg, #ec4899 0%, #a855f7 100%)
- Color: White
- Content: ✓ checkmark

**Incomplete State**:
- Background: #e5e7eb (gray-200)
- Color: #6b7280
- Content: First letter of day

**Future State**:
- Background: #fce7f3 (pink-100)
- Color: #db2777 (pink-600)
- Content: First letter of day

#### Day Labels
- **Font-size**: 12px
- **Color**: #6b7280
- **Text-align**: Center
- **Margin-top**: 8px

#### Achievement Banner
- **Background**: linear-gradient(90deg, #fce7f3 0%, #f3e8ff 100%)
- **Border**: 1px solid rgba(236, 72, 153, 0.2)
- **Border-radius**: 8px
- **Padding**: 12px
- **Display**: Flex, 8px gap

#### Banner Content
- **Icon**: 16px × 16px, #9333ea color
- **Text**: 14px font-size, #7c3aed color

### Achievement Cards
- **Background**: linear-gradient(90deg, #fce7f3 0%, #f3e8ff 100%)
- **Border**: 1px solid rgba(236, 72, 153, 0.2)
- **Border-radius**: 12px
- **Padding**: 16px
- **Margin-bottom**: 16px

#### Achievement Content
- **Display**: Flex, 12px gap
- **Emoji**: 32px font-size
- **Text Container**: Flex-1
- **Title**: 16px font-size, #7c3aed color, margin-bottom 4px
- **Description**: 14px font-size, #9333ea color
- **Badge**: Auto-size, #f3e8ff background, #7c3aed text

---

## Activity Hub Components

### Tab Navigation
- **Container**: Full width
- **Grid**: 3 columns
- **Tab Height**: 40px
- **Font-size**: 12px
- **Border-radius**: 8px

### Activity Cards
- **Background**: Gradient based on type
- **Border**: 2px solid matching color
- **Border-radius**: 12px
- **Padding**: 24px
- **Cursor**: Pointer
- **Transition**: all 200ms ease
- **Hover**: Shadow increase

#### Card Layout
- **Display**: Flex, 16px gap
- **Icon Container**: 48px × 48px, 16px border-radius
- **Icon**: 24px × 24px, white color
- **Text Container**: Flex-1
- **Title**: 18px font-size, 500 weight
- **Description**: 14px font-size
- **Emoji**: 32px font-size

### Mood Selection
- **Grid**: 3-4 columns based on options
- **Button Size**: 64px × 64px
- **Border-radius**: 16px
- **Border**: 2px solid
- **Emoji**: 24px font-size

---

## Progress Charts

### Key Metrics Cards (3 columns)
- **Same base styling as stats cards**
- **Grid**: 3 columns on desktop, 1 on mobile
- **Gap**: 16px

### Chart Container
- **Height**: 320px (h-80)
- **Background**: White
- **Border-radius**: 12px
- **Padding**: 16px

### Chart Components
- **ResponsiveContainer**: 100% width and height
- **Grid Lines**: Dashed, #e5e7eb color
- **Tooltips**: White background, shadow, border-radius 8px

---

## Reminders Components

### Reminder Cards
- **Background**: rgba(255, 255, 255, 0.7) with backdrop-blur-sm
- **Border**: 1px solid rgba(236, 72, 153, 0.2)
- **Border-radius**: 12px
- **Padding**: 16px
- **Margin-bottom**: 12px

#### Reminder Layout
- **Display**: Flex space-between
- **Icon Container**: 48px × 48px, 12px border-radius
- **Background**: linear-gradient(135deg, #fce7f3 0%, #f3e8ff 100%)
- **Text**: 18px emoji
- **Content Flex-1**: 12px margin-left
- **Switch**: Right-aligned

#### Reminder Text
- **Title**: 16px font-size, 500 weight, #1f2937 color
- **Badge**: Inline, type-based colors
- **Description**: 14px font-size, #6b7280 color, margin 4px 0
- **Time**: 12px font-size, #6b7280 color, with clock icon

### Add Reminder Button
- **Height**: 64px
- **Width**: 100%
- **Border**: 2px dashed rgba(236, 72, 153, 0.3)
- **Border-radius**: 8px
- **Background**: Transparent
- **Hover**: #f3e8ff background, #c084fc border

---

## Interactive States

### Hover Effects
- **Transition**: all 200ms ease-out
- **Cards**: Slight shadow increase (0 4px 6px rgba(0, 0, 0, 0.1))
- **Buttons**: Color intensification
- **Links**: Underline or color change

### Focus States
- **Outline**: 2px solid #ec4899
- **Outline-offset**: 2px
- **Border-radius**: Match element

### Loading States
- **Skeleton**: #f3f4f6 background with shimmer animation
- **Spinners**: 20px diameter, 2px stroke, primary color

### Disabled States
- **Opacity**: 0.5
- **Cursor**: not-allowed
- **Background**: Grayed out versions

---

## Responsive Breakpoints

### Mobile First (375px)
- **Container**: Full width, 16px padding
- **Grid**: 1-2 columns max
- **Text**: Base sizes as specified

### Tablet (768px+)
- **Container**: Max-width with auto margins
- **Grid**: Up to 3 columns
- **Text**: Slightly larger for readability

### Desktop (1024px+)
- **Container**: Fixed max-width centered
- **Grid**: Full 3-4 column layouts
- **Hover**: More pronounced effects

---

## Animation Specifications

### Transition Timing
- **Micro-interactions**: 150ms ease-out
- **State changes**: 200ms ease-out
- **Page transitions**: 300ms ease-in-out
- **Loading animations**: 1s infinite

### Transform Properties
- **Hover lift**: translateY(-2px)
- **Button press**: scale(0.98)
- **Modal entrance**: scale(0.95) to scale(1)

This specification provides pixel-perfect measurements for recreating the FitLife design in Figma with exact spacing, colors, and component dimensions.