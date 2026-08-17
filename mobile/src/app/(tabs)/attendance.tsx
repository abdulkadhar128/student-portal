import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { ProgressBar } from '../../components/ProgressBar';
import { mockAttendanceSubjects, mockDashboardStats } from '../../constants/mockData';
import { getAttendanceColor } from '../../utils/formatters';
import { Ionicons } from '@expo/vector-icons';

export default function AttendanceScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const overallColor = getAttendanceColor(mockDashboardStats.attendancePercentage);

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
          <Text style={styles.screenTitle}>Attendance Analytics</Text>
          <Text style={styles.screenSubtitle}>Spring Semester 2026</Text>
        </View>

        {/* Overall Percentage Card */}
        <Card style={styles.summaryCard} variant="glow" glowColor={overallColor}>
          <View style={styles.summaryHeader}>
            <View>
              <Text style={styles.summaryLabel}>Overall Attendance</Text>
              <Text style={[styles.summaryPercentage, { color: overallColor }]}>
                {mockDashboardStats.attendancePercentage}%
              </Text>
            </View>

            <View style={[styles.gaugeCircle, { borderColor: overallColor }]}>
              <Ionicons name="pie-chart" size={32} color={overallColor} />
            </View>
          </View>

          <ProgressBar progress={mockDashboardStats.attendancePercentage} color={overallColor} height={10} />

          <View style={styles.summaryFooter}>
            <Text style={styles.footerNote}>
              Minimum required attendance: <Text style={styles.boldText}>85.0%</Text>
            </Text>
            <Badge label="Compliant" variant="custom" color={Colors.dark.success} bgColor={Colors.dark.successGlow} />
          </View>
        </Card>

        {/* Subject Breakdown List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Course-wise Breakdown</Text>
        </View>

        {mockAttendanceSubjects.map((item) => {
          const color = getAttendanceColor(item.percentage);

          return (
            <Card key={item.id} style={styles.subjectCard}>
              <View style={styles.subjectHeader}>
                <View style={styles.codePill}>
                  <Text style={styles.codeText}>{item.code}</Text>
                </View>
                <Badge
                  label={item.status}
                  variant="custom"
                  color={
                    item.status === 'Good'
                      ? Colors.dark.success
                      : item.status === 'Warning'
                      ? Colors.dark.warning
                      : Colors.dark.danger
                  }
                  bgColor={
                    item.status === 'Good'
                      ? Colors.dark.successGlow
                      : item.status === 'Warning'
                      ? Colors.dark.warningGlow
                      : Colors.dark.dangerGlow
                  }
                />
              </View>

              <Text style={styles.subjectName}>{item.name}</Text>

              <View style={styles.statsRow}>
                <Text style={styles.attendedText}>
                  Attended: <Text style={styles.boldText}>{item.attended}</Text> / {item.total} Classes
                </Text>
                <Text style={[styles.percentageText, { color }]}>
                  {item.percentage.toFixed(1)}%
                </Text>
              </View>

              <ProgressBar progress={item.percentage} color={color} height={8} />
            </Card>
          );
        })}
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
  summaryCard: {
    marginBottom: Spacing.xl,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  summaryLabel: {
    fontSize: Typography.fontSizes.sm,
    color: Colors.dark.textMuted,
    fontWeight: Typography.fontWeights.medium,
  },
  summaryPercentage: {
    fontSize: 36,
    fontWeight: Typography.fontWeights.bold,
  },
  gaugeCircle: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.full,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.dark.background,
  },
  summaryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  footerNote: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
  boldText: {
    color: Colors.dark.textPrimary,
    fontWeight: Typography.fontWeights.bold,
  },
  sectionHeader: {
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.fontSizes.lg,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  subjectCard: {
    marginBottom: Spacing.md,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  codePill: {
    backgroundColor: Colors.dark.primaryGlow,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  codeText: {
    color: Colors.dark.primary,
    fontSize: Typography.fontSizes.xs,
    fontWeight: Typography.fontWeights.bold,
  },
  subjectName: {
    fontSize: Typography.fontSizes.md,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
    marginBottom: Spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  attendedText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
  percentageText: {
    fontSize: Typography.fontSizes.sm,
    fontWeight: Typography.fontWeights.bold,
  },
});
