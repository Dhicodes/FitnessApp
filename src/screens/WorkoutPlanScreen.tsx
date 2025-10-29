import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { WorkoutPlan, WorkoutDay } from '../types';
import { GradientButton } from '../components/GradientButton';

interface WorkoutPlanScreenProps {
  plan: WorkoutPlan;
  onStartOver: () => void;
  fullAIResponse: string;
}

export const WorkoutPlanScreen: React.FC<WorkoutPlanScreenProps> = ({
  plan,
  onStartOver,
  fullAIResponse,
}) => {
  const [showAPIModal, setShowAPIModal] = useState(false);
  const [showFullPlan, setShowFullPlan] = useState(false);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FF6B6B', '#FF8E53']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Your Workout Plan</Text>
        <Text style={styles.headerSubtitle}>{plan.title}</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryIcon}>📅</Text>
              <Text style={styles.summaryLabel}>Duration</Text>
              <Text style={styles.summaryValue}>{plan.duration}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryIcon}>🎯</Text>
              <Text style={styles.summaryLabel}>Level</Text>
              <Text style={styles.summaryValue}>{plan.difficulty}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryIcon}>💪</Text>
              <Text style={styles.summaryLabel}>Days</Text>
              <Text style={styles.summaryValue}>{plan.schedule.length}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.description}>{plan.description}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Weekly Schedule</Text>
          {plan.schedule.map((day, index) => (
            <DayCard key={index} day={day} dayNumber={index + 1} />
          ))}
        </View>

        {plan.nutritionTips && plan.nutritionTips.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🥗 Nutrition Tips</Text>
            <View style={styles.tipsCard}>
              {plan.nutritionTips.map((tip, index) => (
                <View key={index} style={styles.tipItem}>
                  <Text style={styles.tipBullet}>•</Text>
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {plan.progressTracking && plan.progressTracking.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📊 Track Your Progress</Text>
            <View style={styles.tipsCard}>
              {plan.progressTracking.map((item, index) => (
                <View key={index} style={styles.tipItem}>
                  <Text style={styles.tipBullet}>•</Text>
                  <Text style={styles.tipText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <TouchableOpacity
          style={styles.viewFullPlanButton}
          onPress={() => setShowFullPlan(true)}
        >
          <Text style={styles.viewFullPlanText}>📄 View Complete AI-Generated Plan</Text>
        </TouchableOpacity>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.configButton}
            onPress={() => setShowAPIModal(true)}
          >
            <Text style={styles.configButtonText}>⚙️ Configure API Key</Text>
          </TouchableOpacity>

          <GradientButton
            title="Create New Plan"
            onPress={onStartOver}
            style={styles.startOverButton}
          />
        </View>

        <View style={styles.motivationCard}>
          <Text style={styles.motivationEmoji}>🎉</Text>
          <Text style={styles.motivationTitle}>You've Got This!</Text>
          <Text style={styles.motivationText}>
            Consistency is key. Follow this plan, track your progress, and watch yourself transform!
          </Text>
        </View>
      </ScrollView>

      {/* API Key Configuration Modal */}
      <Modal
        visible={showAPIModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAPIModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Configure API Key</Text>
            <Text style={styles.modalDescription}>
              To enable AI-powered workout generation, you need a Google Gemini API key.
            </Text>
            <Text style={styles.modalInstructions}>
              {'\n'}How to get your FREE API key:{'\n\n'}
              1. Visit: https://makersuite.google.com/app/apikey{'\n'}
              2. Sign in with your Google account{'\n'}
              3. Click "Create API Key"{'\n'}
              4. Copy the key and update it in:{'\n'}
              {'\n'}src/services/aiService.ts{'\n'}
              {'\n'}Replace 'YOUR_GEMINI_API_KEY' with your actual key.{'\n\n'}
              Free tier includes: 60 requests/minute! 🎉
            </Text>
            <GradientButton
              title="Got it!"
              onPress={() => setShowAPIModal(false)}
              style={styles.modalButton}
            />
          </View>
        </View>
      </Modal>

      {/* Full AI Plan Modal */}
      <Modal
        visible={showFullPlan}
        animationType="slide"
        onRequestClose={() => setShowFullPlan(false)}
      >
        <View style={styles.fullPlanContainer}>
          <LinearGradient
            colors={['#FF6B6B', '#FF8E53']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.fullPlanHeader}
          >
            <Text style={styles.fullPlanTitle}>Complete AI Plan</Text>
            <TouchableOpacity
              onPress={() => setShowFullPlan(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </LinearGradient>
          <ScrollView style={styles.fullPlanScroll}>
            <Text style={styles.fullPlanText}>{fullAIResponse}</Text>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const DayCard: React.FC<{ day: WorkoutDay; dayNumber: number }> = ({ day, dayNumber }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <TouchableOpacity
      style={styles.dayCard}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.7}
    >
      <View style={styles.dayHeader}>
        <View style={styles.dayHeaderLeft}>
          <View style={styles.dayNumberBadge}>
            <Text style={styles.dayNumberText}>{dayNumber}</Text>
          </View>
          <View>
            <Text style={styles.dayTitle}>{day.day}</Text>
            <Text style={styles.dayFocus}>{day.focus}</Text>
          </View>
        </View>
        <Text style={styles.expandIcon}>{expanded ? '▼' : '▶'}</Text>
      </View>

      {expanded && (
        <View style={styles.exercisesContainer}>
          {day.exercises.map((exercise, index) => (
            <View key={index} style={styles.exerciseItem}>
              <Text style={styles.exerciseName}>
                {index + 1}. {exercise.name}
              </Text>
              <View style={styles.exerciseDetails}>
                <Text style={styles.exerciseDetail}>Sets: {exercise.sets}</Text>
                <Text style={styles.exerciseDetail}>Reps: {exercise.reps}</Text>
                <Text style={styles.exerciseDetail}>Rest: {exercise.rest}</Text>
              </View>
              {exercise.notes && (
                <Text style={styles.exerciseNotes}>💡 {exercise.notes}</Text>
              )}
            </View>
          ))}
          {day.notes && (
            <View style={styles.dayNotes}>
              <Text style={styles.dayNotesText}>{day.notes}</Text>
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    opacity: 0.95,
  },
  content: {
    flex: 1,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    margin: 24,
    marginTop: -16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 4,
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '700',
  },
  description: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#333333',
    marginBottom: 16,
  },
  dayCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dayNumberBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFE5E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  dayNumberText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FF6B6B',
  },
  dayTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
  },
  dayFocus: {
    fontSize: 14,
    color: '#666666',
    marginTop: 2,
  },
  expandIcon: {
    fontSize: 16,
    color: '#FF6B6B',
  },
  exercisesContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E9ECEF',
  },
  exerciseItem: {
    marginBottom: 16,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 8,
  },
  exerciseDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  exerciseDetail: {
    fontSize: 14,
    color: '#666666',
    backgroundColor: '#F8F9FA',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  exerciseNotes: {
    fontSize: 13,
    color: '#999999',
    fontStyle: 'italic',
    marginTop: 6,
  },
  dayNotes: {
    backgroundColor: '#FFF9E5',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  dayNotesText: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  tipsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  tipItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  tipBullet: {
    fontSize: 16,
    color: '#FF6B6B',
    marginRight: 12,
    fontWeight: '700',
  },
  tipText: {
    fontSize: 15,
    color: '#666666',
    flex: 1,
    lineHeight: 22,
  },
  viewFullPlanButton: {
    backgroundColor: '#E3F2FD',
    marginHorizontal: 24,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  viewFullPlanText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '700',
  },
  actionButtons: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  configButton: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E9ECEF',
    marginBottom: 12,
  },
  configButtonText: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '600',
  },
  startOverButton: {
    marginTop: 4,
  },
  motivationCard: {
    backgroundColor: '#E8F5E9',
    margin: 24,
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  motivationEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  motivationTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2E7D32',
    marginBottom: 8,
  },
  motivationText: {
    fontSize: 16,
    color: '#558B5A',
    textAlign: 'center',
    lineHeight: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 28,
    width: '100%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#333333',
    marginBottom: 12,
  },
  modalDescription: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
    marginBottom: 8,
  },
  modalInstructions: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 22,
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  modalButton: {
    marginTop: 24,
  },
  fullPlanContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  fullPlanHeader: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fullPlanTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  fullPlanScroll: {
    flex: 1,
    padding: 24,
  },
  fullPlanText: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
  },
});

