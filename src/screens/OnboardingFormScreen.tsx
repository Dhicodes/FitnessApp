import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { UserFormData } from '../types';
import { FormInput } from '../components/FormInput';
import { SelectButton } from '../components/SelectButton';
import { MultiSelectChips } from '../components/MultiSelectChips';
import { ProgressBar } from '../components/ProgressBar';
import { GradientButton } from '../components/GradientButton';

interface OnboardingFormScreenProps {
  onComplete: (data: UserFormData) => void;
}

const TOTAL_STEPS = 6;

export const OnboardingFormScreen: React.FC<OnboardingFormScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    fitnessLevel: 'beginner',
    primaryGoal: 'gain_muscle',
    targetArea: '',
    weakestPoint: '',
    workoutDays: '4',
    workoutDuration: '60',
    workoutLocation: 'gym',
    availableEquipment: [],
    injuries: '',
    medicalConditions: '',
    activityLevel: 'moderately_active',
    sleepHours: '7',
  });

  const updateFormData = (field: keyof UserFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleEquipment = (equipment: string) => {
    setFormData(prev => ({
      ...prev,
      availableEquipment: prev.availableEquipment.includes(equipment)
        ? prev.availableEquipment.filter(e => e !== equipment)
        : [...prev.availableEquipment, equipment],
    }));
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        // Step 1: Name, Age, Gender are MANDATORY
        return formData.name.trim().length > 0 && 
               formData.age.length > 0;
      
      case 2:
        // Step 2: Height, Weight, Fitness Level are MANDATORY
        return formData.height.length > 0 && 
               formData.weight.length > 0;
      
      case 3:
        // Step 3: Primary Goal is MANDATORY (has default 'gain_muscle')
        // Target Area and Weakest Point are OPTIONAL (but recommended)
        return true; // Primary goal has a default value
      
      case 4:
        // Step 4: Workout Days is MANDATORY (has default '4')
        // Duration and Location have defaults, so always valid
        return formData.workoutDays.length > 0;
      
      case 5:
        // Step 5: Everything is OPTIONAL
        // Users can proceed even without selecting equipment
        return true;
      
      case 6:
        // Step 6: Health info is OPTIONAL but recommended
        // Users can skip if they have no injuries/conditions
        return true;
      
      default:
        return false;
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />
        <Text style={styles.requiredNote}>* Required fields</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {currentStep === 1 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Let's get to know you! 👋</Text>
            <Text style={styles.stepDescription}>Tell us about yourself</Text>

            <FormInput
              label="What's your name? *"
              value={formData.name}
              onChangeText={(text) => updateFormData('name', text)}
              placeholder="Enter your name (required)"
            />

            <FormInput
              label="How old are you? *"
              value={formData.age}
              onChangeText={(text) => updateFormData('age', text)}
              placeholder="Enter your age (required)"
              keyboardType="numeric"
            />

            <Text style={styles.label}>Gender *</Text>
            <SelectButton
              label="Male"
              selected={formData.gender === 'male'}
              onPress={() => updateFormData('gender', 'male')}
              icon="👨"
            />
            <SelectButton
              label="Female"
              selected={formData.gender === 'female'}
              onPress={() => updateFormData('gender', 'female')}
              icon="👩"
            />
            <SelectButton
              label="Other"
              selected={formData.gender === 'other'}
              onPress={() => updateFormData('gender', 'other')}
              icon="🧑"
            />
          </View>
        )}

        {currentStep === 2 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Your Physical Stats 📏</Text>
            <Text style={styles.stepDescription}>Help us understand your body metrics</Text>

            <FormInput
              label="Height (cm) *"
              value={formData.height}
              onChangeText={(text) => updateFormData('height', text)}
              placeholder="e.g., 175 (required)"
              keyboardType="numeric"
            />

            <FormInput
              label="Weight (kg) *"
              value={formData.weight}
              onChangeText={(text) => updateFormData('weight', text)}
              placeholder="e.g., 70 (required)"
              keyboardType="numeric"
            />

            <Text style={styles.label}>Current Fitness Level *</Text>
            <SelectButton
              label="Beginner - Just starting out"
              selected={formData.fitnessLevel === 'beginner'}
              onPress={() => updateFormData('fitnessLevel', 'beginner')}
              icon="🌱"
            />
            <SelectButton
              label="Intermediate - Working out regularly"
              selected={formData.fitnessLevel === 'intermediate'}
              onPress={() => updateFormData('fitnessLevel', 'intermediate')}
              icon="🔥"
            />
            <SelectButton
              label="Advanced - Experienced athlete"
              selected={formData.fitnessLevel === 'advanced'}
              onPress={() => updateFormData('fitnessLevel', 'advanced')}
              icon="💪"
            />
          </View>
        )}

        {currentStep === 3 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Your Goals & Focus 🎯</Text>
            <Text style={styles.stepDescription}>What do you want to achieve?</Text>

            <Text style={styles.label}>Primary Goal *</Text>
            <SelectButton
              label="Lose Weight & Burn Fat"
              selected={formData.primaryGoal === 'lose_weight'}
              onPress={() => updateFormData('primaryGoal', 'lose_weight')}
              icon="🔥"
            />
            <SelectButton
              label="Build Muscle Mass"
              selected={formData.primaryGoal === 'gain_muscle'}
              onPress={() => updateFormData('primaryGoal', 'gain_muscle')}
              icon="💪"
            />
            <SelectButton
              label="Increase Strength"
              selected={formData.primaryGoal === 'strength'}
              onPress={() => updateFormData('primaryGoal', 'strength')}
              icon="🏋️"
            />
            <SelectButton
              label="Improve Endurance"
              selected={formData.primaryGoal === 'endurance'}
              onPress={() => updateFormData('primaryGoal', 'endurance')}
              icon="🏃"
            />
            <SelectButton
              label="Maintain Current Fitness"
              selected={formData.primaryGoal === 'maintain'}
              onPress={() => updateFormData('primaryGoal', 'maintain')}
              icon="⚖️"
            />

            <FormInput
              label="Which area do you want to develop most? (optional)"
              value={formData.targetArea}
              onChangeText={(text) => updateFormData('targetArea', text)}
              placeholder="e.g., chest, legs, arms, abs"
            />

            <FormInput
              label="What's your weakest point that needs improvement? (optional)"
              value={formData.weakestPoint}
              onChangeText={(text) => updateFormData('weakestPoint', text)}
              placeholder="e.g., lower back, cardio, flexibility"
            />
          </View>
        )}

        {currentStep === 4 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Workout Preferences ⏰</Text>
            <Text style={styles.stepDescription}>Let's plan your schedule</Text>

            <Text style={styles.label}>How many days per week can you workout? *</Text>
            <View style={styles.optionsRow}>
              {['3', '4', '5', '6', '7'].map(days => (
                <SelectButton
                  key={days}
                  label={`${days} days`}
                  selected={formData.workoutDays === days}
                  onPress={() => updateFormData('workoutDays', days)}
                />
              ))}
            </View>

            <Text style={styles.label}>Session Duration</Text>
            <SelectButton
              label="30 minutes - Quick & efficient"
              selected={formData.workoutDuration === '30'}
              onPress={() => updateFormData('workoutDuration', '30')}
              icon="⚡"
            />
            <SelectButton
              label="45 minutes - Balanced"
              selected={formData.workoutDuration === '45'}
              onPress={() => updateFormData('workoutDuration', '45')}
              icon="⏱️"
            />
            <SelectButton
              label="60 minutes - Standard"
              selected={formData.workoutDuration === '60'}
              onPress={() => updateFormData('workoutDuration', '60')}
              icon="⏰"
            />
            <SelectButton
              label="90 minutes - Intense"
              selected={formData.workoutDuration === '90'}
              onPress={() => updateFormData('workoutDuration', '90')}
              icon="🔥"
            />

            <Text style={styles.label}>Where will you workout?</Text>
            <SelectButton
              label="Gym - Full equipment access"
              selected={formData.workoutLocation === 'gym'}
              onPress={() => updateFormData('workoutLocation', 'gym')}
              icon="🏋️"
            />
            <SelectButton
              label="Home - Limited equipment"
              selected={formData.workoutLocation === 'home'}
              onPress={() => updateFormData('workoutLocation', 'home')}
              icon="🏠"
            />
            <SelectButton
              label="Both - Flexible"
              selected={formData.workoutLocation === 'both'}
              onPress={() => updateFormData('workoutLocation', 'both')}
              icon="🔄"
            />
          </View>
        )}

        {currentStep === 5 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Equipment & Tools 🏋️</Text>
            <Text style={styles.stepDescription}>What equipment do you have access to?</Text>

            <MultiSelectChips
              label="Select all that apply"
              options={[
                'Dumbbells',
                'Barbell',
                'Resistance Bands',
                'Pull-up Bar',
                'Bench',
                'Squat Rack',
                'Cable Machine',
                'Kettlebell',
                'Treadmill',
                'None (Bodyweight)',
              ]}
              selectedOptions={formData.availableEquipment}
              onToggle={toggleEquipment}
            />

            <Text style={styles.label}>Activity Level</Text>
            <SelectButton
              label="Sedentary - Desk job, minimal activity"
              selected={formData.activityLevel === 'sedentary'}
              onPress={() => updateFormData('activityLevel', 'sedentary')}
              icon="💺"
            />
            <SelectButton
              label="Lightly Active - Light exercise 1-3 days/week"
              selected={formData.activityLevel === 'lightly_active'}
              onPress={() => updateFormData('activityLevel', 'lightly_active')}
              icon="🚶"
            />
            <SelectButton
              label="Moderately Active - Exercise 3-5 days/week"
              selected={formData.activityLevel === 'moderately_active'}
              onPress={() => updateFormData('activityLevel', 'moderately_active')}
              icon="🏃"
            />
            <SelectButton
              label="Very Active - Intense exercise 6-7 days/week"
              selected={formData.activityLevel === 'very_active'}
              onPress={() => updateFormData('activityLevel', 'very_active')}
              icon="🔥"
            />

            <FormInput
              label="Average Sleep Hours per Night"
              value={formData.sleepHours}
              onChangeText={(text) => updateFormData('sleepHours', text)}
              placeholder="e.g., 7"
              keyboardType="numeric"
            />
          </View>
        )}

        {currentStep === 6 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Health & Safety 🏥</Text>
            <Text style={styles.stepDescription}>Important for creating a safe plan</Text>

            <FormInput
              label="Any injuries or physical limitations? (optional)"
              value={formData.injuries}
              onChangeText={(text) => updateFormData('injuries', text)}
              placeholder="Leave blank if none"
              multiline
              numberOfLines={3}
            />

            <FormInput
              label="Any medical conditions we should know about? (optional)"
              value={formData.medicalConditions}
              onChangeText={(text) => updateFormData('medicalConditions', text)}
              placeholder="Leave blank if none"
              multiline
              numberOfLines={3}
            />

            <View style={styles.finalNote}>
              <Text style={styles.finalNoteTitle}>🎉 Almost Ready!</Text>
              <Text style={styles.finalNoteText}>
                We'll use AI to create a personalized workout plan just for you based on all this information.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.buttonRow}>
          {currentStep > 1 && (
            <GradientButton
              title="Back"
              onPress={handleBack}
              colors={['#E9ECEF', '#CED4DA']}
              style={styles.backButton}
            />
          )}
          <GradientButton
            title={currentStep === TOTAL_STEPS ? 'Generate Plan' : 'Next'}
            onPress={handleNext}
            disabled={!isStepValid()}
            style={styles.nextButton}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  requiredNote: {
    fontSize: 12,
    color: '#FF6B6B',
    marginTop: 8,
    fontWeight: '600',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  stepContainer: {
    padding: 24,
  },
  stepTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#333333',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 32,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
  },
  optionsRow: {
    marginBottom: 20,
  },
  finalNote: {
    backgroundColor: '#FFE5E5',
    padding: 20,
    borderRadius: 16,
    marginTop: 20,
  },
  finalNoteTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF6B6B',
    marginBottom: 8,
  },
  finalNoteText: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  footer: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  backButton: {
    flex: 1,
  },
  nextButton: {
    flex: 2,
  },
});

