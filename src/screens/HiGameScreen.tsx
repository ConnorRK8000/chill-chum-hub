import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, SafeAreaView, Image, Platform } from 'react-native';
import Svg, { Path, Line, Circle } from 'react-native-svg';
import { Audio, AVPlaybackStatus } from 'expo-av';
import { colors, spacing, typography, shadows } from '../theme/colors';

interface AudioClip {
  id: string;
  name: string;
  correctAnswer: 'Adam' | 'Eduardo' | 'Bley' | 'Matt';
  require: number;
}

const audioClips: AudioClip[] = [
  { id: 'A1', name: 'A1 Hi', correctAnswer: 'Adam', require: require('../../assets/audio/A1 Hi.mp3') },
  { id: 'A2', name: 'A2 Hi', correctAnswer: 'Adam', require: require('../../assets/audio/A2 Hi.mp3') },
  { id: 'A3', name: 'A3 Hi', correctAnswer: 'Adam', require: require('../../assets/audio/A3 Hi.mp3') },
  { id: 'B1', name: 'B1 Hi', correctAnswer: 'Bley', require: require('../../assets/audio/B1 Hi.mp3') },
  { id: 'B2', name: 'B2 Hi', correctAnswer: 'Bley', require: require('../../assets/audio/B2 Hi.mp3') },
  { id: 'B3', name: 'B3 Hi', correctAnswer: 'Bley', require: require('../../assets/audio/B3 Hi.mp3') },
  { id: 'B4', name: 'B4 Hi', correctAnswer: 'Bley', require: require('../../assets/audio/B4 Hi.mp3') },
  { id: 'B5', name: 'B5 Hi', correctAnswer: 'Bley', require: require('../../assets/audio/B5 Hi.mp3') },
  { id: 'B6', name: 'B6 Hi', correctAnswer: 'Bley', require: require('../../assets/audio/B6 Hi.mp3') },
  { id: 'E1', name: 'E1 Hi', correctAnswer: 'Eduardo', require: require('../../assets/audio/E1 Hi.mp3') },
  { id: 'E2', name: 'E2 Hi', correctAnswer: 'Eduardo', require: require('../../assets/audio/E2 Hi.mp3') },
  { id: 'E3', name: 'E3 Hi', correctAnswer: 'Eduardo', require: require('../../assets/audio/E3 Hi.mp3') },
  { id: 'E4', name: 'E4 Hi', correctAnswer: 'Eduardo', require: require('../../assets/audio/E4 Hi.mp3') },
  { id: 'M1', name: 'M1 Hi', correctAnswer: 'Matt', require: require('../../assets/audio/M1 Hi.mp3') },
  { id: 'M2', name: 'M2 Hi', correctAnswer: 'Matt', require: require('../../assets/audio/M2 Hi.mp3') },
  { id: 'M3', name: 'M3 Hi', correctAnswer: 'Matt', require: require('../../assets/audio/M3 Hi.mp3') },
  { id: 'M4', name: 'M4 Hi', correctAnswer: 'Matt', require: require('../../assets/audio/M4 Hi.mp3') },
];

const options = ['Adam', 'Eduardo', 'Bley', 'Matt'] as const;
type Option = typeof options[number];

const DARK_BLUE = '#1E3A8A';
const DARK_BLUE_PRESSED = '#1E40AF';
const GREEN = '#10B981';
const RED = '#EF4444';

const BackIcon: React.FC = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M19 12H5M12 19l-7-7 7-7" />
  </Svg>
);

const CheckIcon: React.FC<{ color?: string }> = ({ color = 'white' }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M20 6L9 17l-5-5" />
  </Svg>
);

const XIcon: React.FC<{ color?: string }> = ({ color = 'white' }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <Line x1="18" y1="6" x2="6" y2="18" />
    <Line x1="6" y1="6" x2="18" y2="18" />
  </Svg>
);

const PlayIcon: React.FC<{ color?: string }> = ({ color = 'white' }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M5 3l14 9-14 9z" />
  </Svg>
);

const ReplayIcon: React.FC<{ color?: string }> = ({ color = 'white' }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8v6l4.26-2.74a9.75 9.75 0 0 1 13.48 0 9 9 0 0 1 0 18 9.75 9.75 0 0 1-6.74-2.74L21 16v-6l-4.26 2.74a9.75 9.75 0 0 0-6.74 0z" />
  </Svg>
);

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const HiGameScreen: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [shuffledClips, setShuffledClips] = useState<AudioClip[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<Option | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [gameComplete, setGameComplete] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const currentClip = shuffledClips[currentIndex];

  const loadSound = useCallback(async (clip: AudioClip) => {
    try {
      const { sound: newSound } = await Audio.Sound.createAsync(clip.require);
      setSound(newSound);
      await newSound.playAsync();
      setIsPlaying(true);
      newSound.setOnPlaybackStatusUpdate((status: AVPlaybackStatus) => {
        if (status.isLoaded && !status.isPlaying) {
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.error('Error loading audio:', error);
    }
  }, []);

  const playAudio = useCallback(() => {
    if (currentClip) {
      loadSound(currentClip);
    }
  }, [currentClip, loadSound]);

  const handleAnswer = (answer: Option) => {
    if (showResult || !currentClip) return;
    setSelectedAnswer(answer);
    setShowResult(true);
    if (answer === currentClip.correctAnswer) {
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < shuffledClips.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameComplete(true);
    }
  };

  const handleRestart = () => {
    const shuffled = shuffleArray(audioClips);
    setShuffledClips(shuffled);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameComplete(false);
    setCorrectCount(0);
  };

  const handleExitToGames = () => {
    if (sound) {
      sound.unloadAsync().catch(() => {});
    }
    onExit();
  };

  useEffect(() => {
    handleRestart();
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  useEffect(() => {
    if (currentClip && !isPlaying) {
      loadSound(currentClip);
    }
  }, [currentIndex]);

  if (gameComplete) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.completeContainer}>
          <Text style={styles.completeTitle}>Game Complete!</Text>
          <Text style={styles.completeScore}>You got {correctCount} out of {shuffledClips.length} correct</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.actionButton, styles.restartButton]}
              onPress={handleRestart}
              activeOpacity={0.9}
            >
              <Text style={styles.restartButtonText}>Restart</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.exitButton]}
              onPress={handleExitToGames}
              activeOpacity={0.9}
            >
              <Text style={styles.exitButtonText}>Exit To Games</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleExitToGames} activeOpacity={0.7}>
          <View style={styles.backButtonContent}>
            <BackIcon />
            <Text style={styles.exitGameText}>Exit Game</Text>
          </View>
        </TouchableOpacity>
          <Text style={styles.progressText}>{currentIndex + 1}/{shuffledClips.length}</Text>
        {showResult && (
          <TouchableOpacity style={styles.nextButton} onPress={handleNext} activeOpacity={0.9} disabled={gameComplete}>
            <Text style={styles.nextButtonText}>{currentIndex === shuffledClips.length - 1 ? 'Finish' : 'Next'}</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.content}>
        <View style={styles.audioSection}>
          <TouchableOpacity
            style={[styles.playButton, isPlaying && styles.playButtonPlaying]}
            onPress={playAudio}
            activeOpacity={0.8}
            disabled={isPlaying}
            accessibilityLabel={isPlaying ? 'Audio playing' : 'Play audio'}
          >
            {isPlaying ? <ReplayIcon color="white" /> : <PlayIcon color="white" />}
            <Text style={styles.playButtonText}>{isPlaying ? 'Playing...' : 'Play Audio'}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.optionsContainer}>
          {options.map((option) => {
            const isCorrect = option === currentClip?.correctAnswer;
            const isSelected = selectedAnswer === option;
            const showCheck = showResult && isCorrect;
            const showX = showResult && isSelected && !isCorrect;

            return (
              <TouchableOpacity
                key={option}
                style={[
                  styles.optionButton,
                  showResult && isSelected && !isCorrect && styles.optionWrong,
                  showResult && isSelected && isCorrect && styles.optionCorrect,
                  showResult && !isSelected && isCorrect && styles.optionCorrectReveal,
                ]}
                onPress={() => handleAnswer(option)}
                activeOpacity={0.9}
                disabled={showResult}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected, disabled: showResult }}
              >
                <Text style={styles.optionText}>{option}</Text>
                {showCheck && <CheckIcon color={isSelected ? 'white' : GREEN} />}
                {showX && <XIcon color="white" />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF6B00',
    width: '100%',
    maxWidth: '100%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    minHeight: 60,
    width: '100%',
    position: 'relative',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.15)',
    minWidth: 100,
    minHeight: 44,
    zIndex: 10,
  },
  backButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  exitGameText: {
    color: 'white',
    fontSize: typography.fontSize.md,
    fontWeight: '600',
  },
  progressText: {
    color: 'white',
    fontSize: typography.fontSize.xl,
    fontWeight: '700',
    textAlign: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: spacing.md + 8,
  },
  nextButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
    marginLeft: 'auto',
  },
  nextButtonText: {
    color: 'white',
    fontSize: typography.fontSize.md,
    fontWeight: '600',
  },
  headerSpacer: {
    width: 80,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    maxWidth: '100%',
  },
  audioSection: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: DARK_BLUE,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xxl,
    borderRadius: 16,
    ...shadows.lg,
    minWidth: 280,
    maxWidth: '90%',
    justifyContent: 'center',
  },
  playButtonPlaying: {
    backgroundColor: DARK_BLUE_PRESSED,
  },
  playButtonText: {
    color: 'white',
    fontSize: typography.fontSize.xl,
    fontWeight: '700',
  },
  optionsContainer: {
    gap: spacing.md,
    maxWidth: 400,
    width: '100%',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: colors.gray200,
    borderRadius: 12,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    minHeight: 60,
    ...shadows.sm,
  },
  optionCorrect: {
    backgroundColor: GREEN,
    borderColor: GREEN,
  },
  optionWrong: {
    backgroundColor: RED,
    borderColor: RED,
  },
  optionCorrectReveal: {
    backgroundColor: '#D1FAE5',
    borderColor: GREEN,
  },
  optionText: {
    fontSize: typography.fontSize.xl,
    fontWeight: '600',
    color: colors.gray900,
  },
  completeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    width: '100%',
    maxWidth: '100%',
  },
  completeTitle: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: '700',
    color: 'white',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  completeScore: {
    fontSize: typography.fontSize.xl,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  actionButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 12,
    minWidth: 160,
    alignItems: 'center',
    ...shadows.md,
  },
  restartButton: {
    backgroundColor: 'white',
  },
  exitButton: {
    backgroundColor: colors.primaryDark,
    borderWidth: 2,
    borderColor: 'white',
  },
  restartButtonText: {
    color: colors.primary,
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
  },
  exitButtonText: {
    color: 'white',
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
  },
});

export {};