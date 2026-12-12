import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, spacing, typography, shadows } from '../theme/colors';
import { Footer } from '../components/Footer';
import { HiGameScreen } from './HiGameScreen';

const GameIcon: React.FC = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </Svg>
);

export const GamesScreen: React.FC = () => {
  const [showHiGame, setShowHiGame] = useState(false);

  const handleStartGame = () => {
    setShowHiGame(true);
  };

  const handleExitGame = () => {
    setShowHiGame(false);
  };

  if (showHiGame) {
    return <HiGameScreen onExit={handleExitGame} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.gameCard}>
          <View style={styles.gameHeader}>
            <Text style={styles.gameTitle}>The 'Hi' Game 🎙️</Text>
          </View>
          <View style={styles.gameDescription}>
            <Text style={styles.descText}>
              Guess which Chum said "Hi"
            </Text>
          </View>
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStartGame}
            activeOpacity={0.9}
            accessibilityRole="button"
            accessibilityLabel="Start The Hi Game"
          >
            <Text style={styles.startButtonText}>Start</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.disclaimer}>
        All games and interactive features here are unofficial, non-commercial fan tributes inspired by Conan O&rsquo;Brien Needs a Friend and are not affiliated with, endorsed by, or sponsored by Conan O&rsquo;Brien, Team Coco, SiriusXM, or any featured hosts, staffers, or guests. All audio clips, voices, names, and game concepts belong to their respective owners and are used solely for free fan entertainment.
      </Text>
      <Footer />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray50,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    alignItems: 'center',
  },
  gameCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 400,
    ...shadows.md,
    borderWidth: 2,
    borderColor: colors.gray200,
    alignItems: 'center',
  },
  gameHeader: {
    marginBottom: spacing.md,
  },
  gameTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
  },
  gameDescription: {
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  descText: {
    fontSize: typography.fontSize.md,
    color: colors.gray600,
    textAlign: 'center',
    lineHeight: typography.lineHeight.relaxed * typography.fontSize.md,
  },
  startButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    minWidth: 200,
    alignItems: 'center',
    ...shadows.sm,
  },
  startButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
    color: colors.white,
    textAlign: 'center',
  },
  disclaimer: {
    fontSize: 10,
    color: colors.gray500,
    textAlign: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
  },
});

export {};