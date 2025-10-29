# 💪 FitGenius - AI-Powered Fitness App

<div align="center">

![FitGenius](https://img.shields.io/badge/FitGenius-AI%20Fitness-FF6B6B?style=for-the-badge&logo=react&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.82.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![AI Powered](https://img.shields.io/badge/AI-Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)

**Your Personal AI Fitness Coach - Create Personalized Workout Plans in Seconds!**

[Features](#-features) • [Screenshots](#-app-flow) • [Setup](#-quick-start) • [AI Setup](#-ai-setup) • [Architecture](#-architecture)

</div>

---

## 🌟 Overview

FitGenius is a premium, AI-powered fitness application built with React Native that generates personalized workout plans tailored to each user's unique goals, fitness level, and preferences. Say goodbye to generic workout routines and hello to AI-customized fitness plans!

### Why FitGenius?

- ✅ **100% Personalized** - Every plan is unique to you
- ✅ **AI-Powered** - Leverages Google's Gemini AI
- ✅ **Free to Use** - No subscriptions, completely free
- ✅ **Beautiful UI** - Premium design with smooth animations
- ✅ **Comprehensive** - Considers goals, equipment, injuries, and more
- ✅ **Smart Questions** - 6-step onboarding captures everything needed

---

## ✨ Features

### 🎯 Personalized Workout Generation
- AI analyzes your goals, fitness level, and preferences
- Generates custom workout plans in seconds
- Considers available equipment and limitations
- Adapts to your schedule (3-7 days/week options)

### 📝 Comprehensive Onboarding
The app asks all the right questions:
- **Personal Info:** Name, age, gender, height, weight
- **Fitness Level:** Beginner, intermediate, or advanced
- **Goals:** Weight loss, muscle gain, strength, endurance
- **Focus Areas:** Target muscles and weak points
- **Schedule:** Days per week, session duration, location
- **Equipment:** What you have access to
- **Health:** Injuries and medical conditions
- **Lifestyle:** Activity level and sleep hours

### 🎨 Premium UI/UX
- Beautiful gradient-based design
- Smooth animations and transitions
- Card-based layouts
- Progress indicators
- Expandable workout day cards
- Modal overlays for detailed information

### 🤖 AI Integration
- Powered by **Google Gemini** (free tier)
- Generates detailed workout plans
- Includes exercise selection, sets, reps, rest periods
- Provides nutrition tips and progress tracking advice
- Motivational messages tailored to your goals

### 💾 Features Included
- View complete AI-generated plans
- Nutrition recommendations
- Progress tracking tips
- Exercise breakdown by day
- Rest period guidance
- Form and technique notes

---

## 📱 App Flow

### 1️⃣ Welcome Screen
- Eye-catching gradient design
- Feature highlights
- Clear call-to-action

### 2️⃣ Onboarding (6 Steps)
- **Step 1:** Personal Information
- **Step 2:** Physical Stats
- **Step 3:** Goals & Focus Areas
- **Step 4:** Workout Preferences
- **Step 5:** Equipment & Lifestyle
- **Step 6:** Health & Safety

### 3️⃣ Loading Screen
- AI generation progress
- Animated status updates
- Professional loading experience

### 4️⃣ Workout Plan
- Summary cards with quick stats
- Weekly schedule breakdown
- Expandable daily workouts
- Nutrition tips section
- Progress tracking guidance
- View full AI response
- Create new plan option

---

## 🚀 Quick Start

### Prerequisites
```bash
Node.js 20+
React Native environment setup
iOS: Xcode (Mac only)
Android: Android Studio
```

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd /path/to/FitnessApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup iOS (Mac only):**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Configure AI (IMPORTANT!):**
   - See [AI_SETUP_GUIDE.md](./AI_SETUP_GUIDE.md) for detailed instructions
   - Get your free API key: https://makersuite.google.com/app/apikey
   - Update `src/services/aiService.ts` with your key

5. **Run the app:**
   ```bash
   # iOS
   npm run ios

   # Android
   npm run android
   ```

---

## 🤖 AI Setup

### Get Your FREE API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy your key (starts with "AIza...")
5. Update `src/services/aiService.ts`:
   ```typescript
   const GEMINI_API_KEY = 'YOUR_ACTUAL_KEY_HERE';
   ```

**Free Tier Limits:**
- 60 requests/minute
- 1,500 requests/day
- 1 million requests/month

Perfect for personal use! 🎉

📖 **Detailed Guide:** See [AI_SETUP_GUIDE.md](./AI_SETUP_GUIDE.md)

---

## 🏗️ Architecture

### Tech Stack
- **Framework:** React Native 0.82.1
- **Language:** TypeScript 5.8.3
- **AI:** Google Gemini Pro
- **UI Libraries:** 
  - react-native-linear-gradient (gradients)
  - react-native-safe-area-context (safe areas)
- **Networking:** Axios
- **State Management:** React Hooks (useState)

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── GradientButton.tsx
│   ├── FormInput.tsx
│   ├── SelectButton.tsx
│   ├── ProgressBar.tsx
│   └── MultiSelectChips.tsx
├── screens/            # Main app screens
│   ├── WelcomeScreen.tsx
│   ├── OnboardingFormScreen.tsx
│   ├── LoadingScreen.tsx
│   └── WorkoutPlanScreen.tsx
├── services/           # External service integrations
│   └── aiService.ts    # Google Gemini AI
└── types/              # TypeScript definitions
    └── index.ts
```

### Key Components

**GradientButton** - Premium button with gradient background
```typescript
<GradientButton 
  title="Get Started" 
  onPress={handlePress}
  colors={['#FF6B6B', '#FF8E53']}
/>
```

**FormInput** - Styled text input with label
```typescript
<FormInput 
  label="What's your name?"
  value={name}
  onChangeText={setName}
/>
```

**SelectButton** - Option selection with visual feedback
```typescript
<SelectButton
  label="Male"
  selected={gender === 'male'}
  onPress={() => setGender('male')}
  icon="👨"
/>
```

---

## 📊 Data Flow

```
User Input → Form Data Collection → AI Prompt Generation → 
Gemini API Call → Response Parsing → Plan Display
```

1. User completes 6-step onboarding
2. Form data is structured into `UserFormData` type
3. `createPrompt()` generates detailed AI prompt
4. API call to Google Gemini with prompt
5. AI generates comprehensive workout plan
6. Response parsed into `WorkoutPlan` type
7. Beautiful display with expandable sections

---

## 🎨 Design System

### Colors
- **Primary Gradient:** #FF6B6B → #FF8E53 → #FFA94D
- **Text Dark:** #333333
- **Text Light:** #666666
- **Text Muted:** #999999
- **Background:** #F8F9FA
- **Card:** #FFFFFF
- **Border:** #E9ECEF

### Typography
- **Headers:** 800 weight, large sizes (24-48px)
- **Body:** 500-600 weight, medium sizes (14-18px)
- **Labels:** 600 weight, small sizes (12-16px)

### Spacing
- Card padding: 20-24px
- Section margins: 32px
- Element spacing: 12-16px

---

## 📝 TypeScript Interfaces

### UserFormData
Comprehensive user information collected during onboarding:
```typescript
interface UserFormData {
  name: string;
  age: string;
  gender: 'male' | 'female' | 'other';
  height: string;
  weight: string;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  primaryGoal: 'lose_weight' | 'gain_muscle' | 'maintain' | 'endurance' | 'strength';
  targetArea: string;
  weakestPoint: string;
  workoutDays: string;
  workoutDuration: '30' | '45' | '60' | '90';
  workoutLocation: 'gym' | 'home' | 'both';
  availableEquipment: string[];
  injuries: string;
  medicalConditions: string;
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';
  sleepHours: string;
}
```

### WorkoutPlan
Structured workout plan returned by AI:
```typescript
interface WorkoutPlan {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  schedule: WorkoutDay[];
  nutritionTips?: string[];
  progressTracking?: string[];
}
```

---

## 🔧 Customization

### Change Color Scheme
Update gradient colors in components:
```typescript
colors={['#YOUR_COLOR_1', '#YOUR_COLOR_2']}
```

### Add More Questions
1. Edit `src/screens/OnboardingFormScreen.tsx`
2. Add new step in switch statement
3. Update `TOTAL_STEPS` constant
4. Add field to `UserFormData` interface

### Modify AI Prompt
Edit `src/services/aiService.ts` → `createPrompt()` function

### Change AI Model
Switch to different Gemini model:
```typescript
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
// Change 'gemini-pro' to 'gemini-pro-vision' or other models
```

---

## 🐛 Troubleshooting

### Common Issues

**AI Not Working:**
- Check API key is correctly set
- Verify internet connection
- Check API quota (free tier limits)
- See [AI_SETUP_GUIDE.md](./AI_SETUP_GUIDE.md)

**Build Failures:**
```bash
# Clean and rebuild
rm -rf node_modules
npm install

# iOS
cd ios && pod install && cd ..

# Android
cd android && ./gradlew clean && cd ..
```

**Gradients Not Showing:**
- Ensure react-native-linear-gradient is linked
- Run `pod install` for iOS
- Rebuild Android app

---

## 📚 Documentation

- **[AI_SETUP_GUIDE.md](./AI_SETUP_GUIDE.md)** - Detailed AI configuration
- **[SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)** - Complete setup guide

---

## 🚀 Future Enhancements

- [ ] Local workout plan storage
- [ ] Workout logging and tracking
- [ ] Progress photos feature
- [ ] Exercise video tutorials
- [ ] Rest timer during workouts
- [ ] Calendar integration
- [ ] Social sharing
- [ ] Multiple saved plans
- [ ] Nutrition meal plans (AI-generated)
- [ ] Push notifications

---

## 📄 License

MIT License - Feel free to use for personal or commercial projects!

---

## 🙏 Acknowledgments

- **Google Gemini** - For the amazing free AI API
- **React Native** - For the cross-platform framework
- **Community** - For open-source libraries used

---

## 💬 Contact & Support

For questions, issues, or feature requests:
- Check the troubleshooting section
- Review documentation files
- Check console logs for errors

---

<div align="center">

**Built with ❤️ and powered by AI**

⭐ **Star this repo if you found it helpful!** ⭐

**Now go crush those fitness goals! 💪🏋️‍♂️**

</div>
