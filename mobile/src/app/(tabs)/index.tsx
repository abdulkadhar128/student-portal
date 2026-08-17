import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
  RefreshControl,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import { StatCard } from '../../components/StatCard';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import {
  mockUserProfile,
  mockDashboardStats,
  mockTodaySchedule,
  mockRecentActivities,
} from '../../constants/mockData';
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen() {
  const [refreshing, setRefreshing] = useState(false);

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
        {/* Top Header Bar */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingText}>Welcome back 👋</Text>
            <Text style={styles.studentName}>{mockUserProfile.name}</Text>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="notifications-outline" size={22} color={Colors.dark.textPrimary} />
              <View style={styles.notificationDot} />
            </TouchableOpacity>

            <Image
              source={{ uri: mockUserProfile.avatarUrl }}
              style={styles.avatar}
            />
          </View>
        </View>

        {/* Banner Card */}
        <Card style={styles.bannerCard} variant="glow" glowColor="rgba(59, 130, 246, 0.4)">
          <View style={styles.bannerContent}>
            <View style={styles.bannerBadge}>
              <Text style={styles.bannerBadgeText}>Spring Semester 2026</Text>
            </View>
            <Text style={styles.bannerTitle}>{mockUserProfile.department}</Text>
            <Text style={styles.bannerSub}>Year {mockUserProfile.year} • Roll: {mockUserProfile.rollNumber}</Text>
          </View>
          <Ionicons name="ribbon" size={48} color={Colors.dark.primary} style={styles.bannerIcon} />
        </Card>

        {/* Metric Stat Cards Grid */}
        <View style={styles.statsGrid}>
          <StatCard
            title="CGPA"
            value={mockDashboardStats.cgpa.toFixed(2)}
            subtitle="Top 5% of class"
            icon="trophy"
            color={Colors.dark.primary}
          />
          <StatCard
            title="Attendance"
            value={`${mockDashboardStats.attendancePercentage}%`}
            subtitle="Above 85% requirement"
            icon="checkmark-circle"
            color={Colors.dark.success}
          />
          <StatCard
            title="Pending Tasks"
            value={mockDashboardStats.pendingTasks}
            subtitle="Assignments due soon"
            icon="time"
            color={Colors.dark.warning}
          />
          <StatCard
            title="Active Courses"
            value={mockDashboardStats.activeCoursesCount}
            subtitle="Current semester"
            icon="book"
            color="#a855f7"
          />
        </View>

        {/* Today's Schedule Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Schedule</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        {mockTodaySchedule.map((item) => (
          <Card key={item.id} style={styles.scheduleCard}>
            <View style={styles.scheduleTimeCol}>
              <Text style={styles.scheduleTime}>{item.time}</Text>
              <Badge
                label={item.status}
                variant="custom"
                color={
                  item.status === 'Live'
                    ? Colors.dark.success
                    : item.status === 'Completed'
                    ? Colors.dark.textMuted
                    : Colors.dark.primary
                }
                bgColor={
                  item.status === 'Live'
                    ? Colors.dark.successGlow
                    : item.status === 'Completed'
                    ? 'rgba(255,255,255,0.05)'
                    : Colors.dark.primaryGlow
                }
              />
            </View>

            <View style={styles.scheduleInfoCol}>
              <Text style={styles.subjectCode}>{item.subjectCode}</Text>
              <Text style={styles.subjectName}>{item.subjectName}</Text>
              <View style={styles.scheduleFooter}>
                <Ionicons name="location-outline" size={14} color={Colors.dark.textMuted} />
                <Text style={styles.scheduleDetailText}>{item.room}</Text>
              </View>
            </View>
          </Card>
        ))}

        {/* Recent Activity Feed */}
        <View style={[styles.sectionHeader, { marginTop: Spacing.lg }]}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
        </View>

        {mockRecentActivities.map((act) => (
          <Card key={act.id} style={styles.activityCard}>
            <View
              style={[
                styles.activityIconWrapper,
                {
                  backgroundColor:
                    act.type === 'academic'
                      ? Colors.dark.primaryGlow
                      : act.type === 'attendance'
                      ? Colors.dark.successGlow
                      : Colors.dark.warningGlow,
                },
              ]}
            >
              <Ionicons
                name={
                  act.type === 'academic'
                    ? 'school'
                    : act.type === 'attendance'
                    ? 'calendar'
                    : 'card'
                }
                size={20}
                color={
                  act.type === 'academic'
                    ? Colors.dark.primary
                    : act.type === 'attendance'
                    ? Colors.dark.success
                    : Colors.dark.warning
                }
              />
            </View>

            <View style={styles.activityContent}>
              <View style={styles.activityTitleRow}>
                <Text style={styles.activityTitle}>{act.title}</Text>
                <Text style={styles.activityTime}>{act.time}</Text>
              </View>
              <Text style={styles.activityDesc}>{act.description}</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  greetingText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
    fontWeight: Typography.fontWeights.medium,
  },
  studentName: {
    fontSize: Typography.fontSizes.xl,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.dark.surface,
    borderColor: Colors.dark.border,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.dark.danger,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: BorderRadius.full,
    borderColor: Colors.dark.primary,
    borderWidth: 2,
  },
  bannerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
  },
  bannerContent: {
    flex: 1,
  },
  bannerBadge: {
    backgroundColor: Colors.dark.primaryGlow,
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xs,
  },
  bannerBadgeText: {
    color: Colors.dark.primary,
    fontSize: Typography.fontSizes.xs,
    fontWeight: Typography.fontWeights.bold,
  },
  bannerTitle: {
    fontSize: Typography.fontSizes.lg,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
    marginBottom: 2,
  },
  bannerSub: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
  bannerIcon: {
    opacity: 0.8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    fontSize: Typography.fontSizes.lg,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  seeAllText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.primary,
    fontWeight: Typography.fontWeights.semibold,
  },
  scheduleCard: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
    alignItems: 'center',
  },
  scheduleTimeCol: {
    width: '40%',
    borderRightWidth: 1,
    borderRightColor: Colors.dark.border,
    paddingRight: Spacing.md,
    gap: Spacing.xs,
  },
  scheduleTime: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textSecondary,
    fontWeight: Typography.fontWeights.semibold,
  },
  scheduleInfoCol: {
    flex: 1,
    paddingLeft: Spacing.md,
  },
  subjectCode: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.primary,
    fontWeight: Typography.fontWeights.bold,
  },
  subjectName: {
    fontSize: Typography.fontSizes.sm,
    color: Colors.dark.textPrimary,
    fontWeight: Typography.fontWeights.bold,
    marginVertical: 2,
  },
  scheduleFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  scheduleDetailText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  activityIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  activityContent: {
    flex: 1,
  },
  activityTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  activityTitle: {
    fontSize: Typography.fontSizes.sm,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  activityTime: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
  activityDesc: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textSecondary,
  },
});
