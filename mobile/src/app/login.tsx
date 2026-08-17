import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)' as any);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* University Branding Logo & Header */}
        <View style={styles.brandContainer}>
          <View style={styles.logoCircle}>
            <Ionicons name="school" size={48} color={Colors.dark.primary} />
          </View>
          <Text style={styles.universityTitle}>STUDENT PORTAL</Text>
          <Text style={styles.universitySubtitle}>
            University Management System & Academic Hub
          </Text>
        </View>

        {/* Feature Cards Grid */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <Ionicons name="stats-chart" size={20} color={Colors.dark.primary} />
            <Text style={styles.featureText}>Real-time CGPA & Attendance</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="book" size={20} color={Colors.dark.success} />
            <Text style={styles.featureText}>Academic Courses & Grades</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="people" size={20} color={Colors.dark.warning} />
            <Text style={styles.featureText}>Student Registry Sync</Text>
          </View>
        </View>

        {/* Google Sign-In Action */}
        <View style={styles.actionContainer}>
          <TouchableOpacity
            style={styles.googleBtn}
            onPress={handleGoogleSignIn}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color={Colors.dark.textPrimary} />
            ) : (
              <>
                <Ionicons name="logo-google" size={22} color="#ea4335" style={styles.googleIcon} />
                <Text style={styles.googleBtnText}>Continue with Google</Text>
              </>
            )}
          </TouchableOpacity>

          <Text style={styles.footerNote}>
            Use your university email address (@university.edu) to sign in.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    justifyContent: 'space-between',
    paddingVertical: Spacing.xxl,
  },
  brandContainer: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.dark.surface,
    borderColor: Colors.dark.primaryGlow,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    shadowColor: Colors.dark.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  universityTitle: {
    fontSize: Typography.fontSizes.title,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
    letterSpacing: 1.5,
    marginBottom: Spacing.xs,
  },
  universitySubtitle: {
    fontSize: Typography.fontSizes.sm,
    color: Colors.dark.textMuted,
    textAlign: 'center',
    maxWidth: '80%',
  },
  featuresContainer: {
    backgroundColor: Colors.dark.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderColor: Colors.dark.border,
    borderWidth: 1,
    gap: Spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  featureText: {
    color: Colors.dark.textSecondary,
    fontSize: Typography.fontSizes.sm,
    fontWeight: Typography.fontWeights.medium,
  },
  actionContainer: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark.surface,
    borderColor: Colors.dark.border,
    borderWidth: 1,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  googleIcon: {
    marginRight: Spacing.md,
  },
  googleBtnText: {
    color: Colors.dark.textPrimary,
    fontSize: Typography.fontSizes.md,
    fontWeight: Typography.fontWeights.semibold,
  },
  footerNote: {
    color: Colors.dark.textMuted,
    fontSize: Typography.fontSizes.xs,
    textAlign: 'center',
  },
});
