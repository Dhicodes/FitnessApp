export interface UserFormData {
  // Personal Information
  name: string;
  age: string;
  gender: 'male' | 'female' | 'other';
  
  // Physical Stats
  height: string;
  weight: string;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  
  // Goals
  primaryGoal: 'lose_weight' | 'gain_muscle' | 'maintain' | 'endurance' | 'strength';
  targetArea: string; // Specific body part they want to focus on
  weakestPoint: string; // Area that needs most improvement
  
  // Workout Preferences
  workoutDays: string; // Number of days per week
  workoutDuration: '30' | '45' | '60' | '90';
  workoutLocation: 'gym' | 'home' | 'both';
  
  // Equipment Access
  availableEquipment: string[];
  
  // Medical/Physical Conditions
  injuries: string;
  medicalConditions: string;
  
  // Lifestyle
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';
  sleepHours: string;
}

export interface WorkoutPlan {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  schedule: WorkoutDay[];
  nutritionTips?: string[];
  progressTracking?: string[];
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
  notes?: string;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  notes?: string;
  targetMuscles?: string[];
}

export type Screen = 'welcome' | 'form' | 'loading' | 'plan';


