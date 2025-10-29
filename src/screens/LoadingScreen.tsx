import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface LoadingScreenProps {
  userName: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ userName }) => {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const loadingMessages = [
    '🤖 Analyzing your fitness profile...',
    '💪 Designing your perfect workout...',
    '🎯 Optimizing exercise selection...',
    '📊 Calculating progressive overload...',
    '✨ Creating your personalized plan...',
  ];

  const [currentMessage, setCurrentMessage] = React.useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage(prev => (prev + 1) % loadingMessages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <LinearGradient
      colors={['#FF6B6B', '#FF8E53', '#FFA94D']}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Text style={styles.emoji}>🚀</Text>
        <Text style={styles.title}>Creating Your Plan</Text>
        <Text style={styles.subtitle}>{userName}, hang tight!</Text>

        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </View>

        <View style={styles.messageContainer}>
          <Text style={styles.message}>{loadingMessages[currentMessage]}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Our AI is analyzing your goals, fitness level, and preferences to create
            a workout plan that's perfectly tailored to you.
          </Text>
        </View>
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    color: '#FFFFFF',
    opacity: 0.95,
    marginBottom: 48,
    textAlign: 'center',
    fontWeight: '500',
  },
  loaderContainer: {
    marginVertical: 32,
  },
  messageContainer: {
    minHeight: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  message: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 20,
    borderRadius: 16,
    marginTop: 32,
  },
  infoText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
  },
});

