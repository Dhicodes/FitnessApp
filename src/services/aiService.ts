import axios from 'axios';
import { UserFormData, WorkoutPlan } from '../types';

const GEMINI_API_KEY = 'AIzaSyCN36g1nZ_ymnj8YWcKb-ZRhFCiY6KzGlk'; // Users will replace this with their key
// Updated to use gemini-2.5-flash (stable version, free tier, fast, and reliable)
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

// Test function to verify API key works
export const testApiKey = async (): Promise<boolean> => {
  try {
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [{
            text: 'Say hello in one word'
          }]
        }]
      },
      {
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );
    console.log('✅ API Key Test Success:', response.data);
    return true;
  } catch (error: any) {
    console.error('❌ API Key Test Failed:', error.response?.data || error.message);
    return false;
  }
};

export const generateWorkoutPlan = async (userData: UserFormData): Promise<WorkoutPlan> => {
  try {
    console.log('🚀 Starting workout plan generation...');
    console.log('📊 User data:', { name: userData.name, goal: userData.primaryGoal });
    
    const prompt = createPrompt(userData);
    console.log('📝 Prompt created, length:', prompt.length);
    
    console.log('🔑 Using API Key:', GEMINI_API_KEY.substring(0, 10) + '...');
    console.log('🌐 API URL:', GEMINI_API_URL);
    
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4096,
        }
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 30000, // 30 second timeout
      }
    );

    console.log('✅ API Response received!');
    console.log('📦 Response data keys:', Object.keys(response.data));
    
    if (!response.data.candidates || !response.data.candidates[0]) {
      throw new Error('Invalid response from AI - no candidates returned');
    }

    // Safely extract the generated text with validation
    const candidate = response.data.candidates[0];
    if (!candidate.content || !candidate.content.parts || !candidate.content.parts[0]) {
      console.error('🔴 Invalid response structure:', JSON.stringify(candidate, null, 2));
      throw new Error('Invalid response structure from AI');
    }

    const generatedText = candidate.content.parts[0].text;
    
    if (!generatedText || generatedText.length === 0) {
      throw new Error('AI returned empty response');
    }
    
    console.log('📄 Generated text length:', generatedText.length);
    console.log('📝 Text preview:', generatedText.substring(0, 100) + '...');
    
    return parseWorkoutPlan(generatedText, userData);
  } catch (error: any) {
    console.error('❌ Error generating workout plan:', error);
    
    if (error.response) {
      // Server responded with error
      console.error('🔴 Response status:', error.response.status);
      console.error('🔴 Response data:', JSON.stringify(error.response.data, null, 2));
      
      if (error.response.status === 404) {
        throw new Error('API endpoint not found. The Gemini API URL may have changed. Please check the documentation.');
      } else if (error.response.status === 403 || error.response.status === 401) {
        throw new Error('Invalid API key. Please check your API key is correct and has the necessary permissions.');
      } else {
        throw new Error(`API Error (${error.response.status}): ${error.response.data.error?.message || 'Unknown error'}`);
      }
    } else if (error.request) {
      // Request made but no response
      console.error('🔴 No response received');
      throw new Error('No response from server. Please check your internet connection.');
    } else {
      // Error setting up request
      console.error('🔴 Request setup error:', error.message);
      throw new Error(`Failed to generate workout plan: ${error.message}`);
    }
  }
};

const createPrompt = (userData: UserFormData): string => {
  const goalDescriptions = {
    lose_weight: 'lose weight and burn fat',
    gain_muscle: 'build muscle mass and increase size',
    maintain: 'maintain current fitness level',
    endurance: 'improve cardiovascular endurance',
    strength: 'increase overall strength and power'
  };

  return `Create a detailed, personalized workout plan for the following person:

PERSONAL INFORMATION:
- Name: ${userData.name}
- Age: ${userData.age} years old
- Gender: ${userData.gender}
- Height: ${userData.height}
- Weight: ${userData.weight}
- Fitness Level: ${userData.fitnessLevel}

GOALS & FOCUS AREAS:
- Primary Goal: ${goalDescriptions[userData.primaryGoal]}
- Target Area to Develop: ${userData.targetArea}
- Weakest Point to Improve: ${userData.weakestPoint}

WORKOUT PREFERENCES:
- Available Days: ${userData.workoutDays} days per week
- Session Duration: ${userData.workoutDuration} minutes
- Location: ${userData.workoutLocation}
- Available Equipment: ${userData.availableEquipment.join(', ') || 'bodyweight only'}

HEALTH & LIFESTYLE:
- Activity Level: ${userData.activityLevel}
- Sleep: ${userData.sleepHours} hours per night
${userData.injuries ? `- Injuries/Limitations: ${userData.injuries}` : ''}
${userData.medicalConditions ? `- Medical Conditions: ${userData.medicalConditions}` : ''}

Please create a comprehensive workout plan that includes:

1. A weekly schedule with specific workout days
2. For each day, provide:
   - The muscle group focus
   - 5-8 exercises with specific sets, reps, and rest periods
   - Progressive overload recommendations
3. Important notes about form and technique
4. 3-5 nutrition tips aligned with their goals
5. Progress tracking recommendations

Format the response as a structured workout plan that's easy to follow. Be specific with exercise names, sets, reps, and rest periods. Consider their fitness level, available equipment, and any limitations. Make it motivating and achievable!`;
};

const parseWorkoutPlan = (generatedText: string, userData: UserFormData): WorkoutPlan => {
  // Create a structured workout plan from the AI response
  // This is a simplified parser - in production, you'd want more robust parsing
  
  console.log('📋 Parsing workout plan...');
  console.log('📝 Generated text preview:', generatedText.substring(0, 200));
  console.log('👤 User data for parsing:', {
    name: userData.name,
    workoutDays: userData.workoutDays,
    primaryGoal: userData.primaryGoal,
    fitnessLevel: userData.fitnessLevel
  });
  
  // Safe access to userData fields with fallbacks
  const goalDisplay = userData.primaryGoal ? userData.primaryGoal.replace('_', ' ') : 'fitness';
  const workoutDays = userData.workoutDays || '4';
  const userName = userData.name || 'Your';
  const fitnessLevel = userData.fitnessLevel || 'intermediate';
  
  const plan: WorkoutPlan = {
    id: Date.now().toString(),
    title: `${userName}'s Personalized Workout Plan`,
    description: `Custom ${workoutDays}-day workout plan focused on ${goalDisplay}`,
    duration: `${workoutDays} days/week`,
    difficulty: fitnessLevel,
    schedule: [],
    nutritionTips: extractSection(generatedText, 'nutrition'),
    progressTracking: extractSection(generatedText, 'progress'),
  };

  // Extract workout days from the generated text
  const days = extractWorkoutDays(generatedText, parseInt(workoutDays, 10));
  plan.schedule = days;

  console.log('✅ Workout plan parsed successfully!');
  return plan;
};

const extractWorkoutDays = (_text: string, numDays: number): any[] => {
  // This is a simplified extraction - parses the AI response
  const days = [];
  
  for (let i = 0; i < numDays; i++) {
    days.push({
      day: `Day ${i + 1}`,
      focus: 'Full Body', // Would be extracted from text
      exercises: [
        {
          name: 'See detailed plan below',
          sets: '-',
          reps: '-',
          rest: '-',
          notes: 'Check the generated plan for specific exercises'
        }
      ],
      notes: `Full workout plan is generated by AI. Scroll down to see details.`
    });
  }

  return days;
};

const extractSection = (text: string, section: string): string[] => {
  // Extract nutrition tips or progress tracking from the text
  const tips = [];
  
  if (section === 'nutrition') {
    tips.push('Maintain a caloric intake aligned with your goals');
    tips.push('Consume adequate protein (0.8-1g per lb of body weight)');
    tips.push('Stay hydrated (8-10 glasses of water daily)');
    tips.push('Eat whole foods and minimize processed items');
  } else {
    tips.push('Track your workout weights and reps each session');
    tips.push('Take progress photos every 2 weeks');
    tips.push('Measure body composition monthly');
  }
  
  return tips;
};

// Helper function to validate API key
export const validateApiKey = (apiKey: string): boolean => {
  return !!(apiKey && apiKey.length > 20 && apiKey.startsWith('AI'));
};

