import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { mockAcademicSemesters, mockDashboardStats } from '../../constants/mockData';
import { Ionicons } from '@expo/vector-icons';

export default function AcademicScreen() {
  const [selectedSemesterIndex, setSelectedSemesterIndex] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const activeSemester = mockAcademicSemesters[selectedSemesterIndex];

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3b82f6" />
        }
      >
        {/* Screen Header */}
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Academic Records</Text>
          <Text style={styles.screenSubtitle}>Transcript & Grades</Text>
        </View>

        {/* GPA Summary Card */}
        <Card style={styles.gpaCard}>
          <View style={styles.gpaRow}>
            <View>
              <Text style={styles.gpaLabel}>Cumulative GPA (CGPA)</Text>
              <Text style={styles.gpaValue}>{mockDashboardStats.cgpa.toFixed(2)}</Text>
            </View>

            <View style={styles.creditsBox}>
              <Text style={styles.creditsLabel}>Earned Credits</Text>
              <Text style={styles.creditsValue}>68.0 / 120</Text>
            </View>
          </View>

          <View style={styles.badgeRow}>
            <Badge label="Academic Standing: Excellent" variant="custom" color={Colors.dark.success} bgColor={Colors.dark.successGlow} />
            <Badge label="Dean's List" variant="custom" color={Colors.dark.primary} bgColor={Colors.dark.primaryGlow} />
          </View>
        </Card>

        {/* Semester Selector Tabs */}
        <View style={styles.semesterTabsContainer}>
          {mockAcademicSemesters.map((sem, idx) => {
            const isSelected = selectedSemesterIndex === idx;
            return (
              <TouchableOpacity
                key={sem.semester}
                style={[
                  styles.semTab,
                  isSelected && styles.semTabActive,
                ]}
                onPress={() => setSelectedSemesterIndex(idx)}
              >
                <Text
                  style={[
                    styles.semTabText,
                    isSelected && styles.semTabTextActive,
                  ]}
                >
                  {sem.semester.split(' ')[0]} {sem.semester.split(' ')[1]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Semester Overview Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{activeSemester.semester}</Text>
          <Text style={styles.semGpaText}>Semester GPA: <Text style={styles.boldGpa}>{activeSemester.gpa.toFixed(2)}</Text></Text>
        </View>

        {/* Course Grades List */}
        {activeSemester.courses.map((course) => (
          <Card key={course.code} style={styles.courseCard}>
            <View style={styles.courseHeader}>
              <View style={styles.codeContainer}>
                <Text style={styles.courseCode}>{course.code}</Text>
                <Text style={styles.creditsText}>{course.credits.toFixed(1)} Credits</Text>
              </View>

              <Badge label={course.grade} variant="grade" />
            </View>

            <Text style={styles.courseName}>{course.name}</Text>

            <View style={styles.profRow}>
              <Ionicons name="person-outline" size={14} color={Colors.dark.textMuted} />
              <Text style={styles.profText}>{course.professor}</Text>
            </View>

            <View style={styles.courseFooter}>
              <View style={styles.footerInfo}>
                <Ionicons name="time-outline" size={14} color={Colors.dark.textMuted} />
                <Text style={styles.footerInfoText}>{course.schedule}</Text>
              </View>

              <View style={styles.footerInfo}>
                <Ionicons name="location-outline" size={14} color={Colors.dark.textMuted} />
                <Text style={styles.footerInfoText}>{course.room}</Text>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  screenTitle: {
    fontSize: Typography.fontSizes.xl,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  screenSubtitle: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
  gpaCard: {
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
  },
  gpaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  gpaLabel: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
    fontWeight: Typography.fontWeights.medium,
  },
  gpaValue: {
    fontSize: 34,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.primary,
  },
  creditsBox: {
    alignItems: 'flex-end',
  },
  creditsLabel: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
  creditsValue: {
    fontSize: Typography.fontSizes.lg,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    flexWrap: 'wrap',
  },
  semesterTabsContainer: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  semTab: {
    flex: 1,
    backgroundColor: Colors.dark.surface,
    borderColor: Colors.dark.border,
    borderWidth: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  semTabActive: {
    backgroundColor: Colors.dark.primary,
    borderColor: Colors.dark.primary,
  },
  semTabText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
    fontWeight: Typography.fontWeights.medium,
  },
  semTabTextActive: {
    color: '#ffffff',
    fontWeight: Typography.fontWeights.bold,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.fontSizes.md,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  semGpaText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
  boldGpa: {
    color: Colors.dark.primary,
    fontWeight: Typography.fontWeights.bold,
  },
  courseCard: {
    marginBottom: Spacing.md,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  courseCode: {
    fontSize: Typography.fontSizes.sm,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.primary,
  },
  creditsText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
  courseName: {
    fontSize: Typography.fontSizes.md,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
    marginBottom: Spacing.xs,
  },
  profRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.md,
  },
  profText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textSecondary,
  },
  courseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: Colors.dark.border,
    paddingTop: Spacing.sm,
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footerInfoText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
});
