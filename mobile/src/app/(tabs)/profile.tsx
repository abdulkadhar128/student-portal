import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import { Card } from '../../components/Card';
import { useAuth } from '../../hooks/useAuth';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, updateProfile } = useAuth();

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [department, setDepartment] = useState(user.department);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    updateProfile({
      name,
      phone,
      department,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleLogoutConfirm = () => {
    Alert.alert('Logout', 'Are you sure you want to sign out of your account?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {/* Screen Header */}
        <View style={styles.header}>
          <Text style={styles.screenTitle}>My Profile</Text>
          <Text style={styles.screenSubtitle}>Manage Account Details</Text>
        </View>

        {/* Profile Avatar Card */}
        <Card style={styles.avatarCard}>
          <Image source={{ uri: user.avatarUrl }} style={styles.largeAvatar} />
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <View style={styles.rollBadge}>
            <Text style={styles.rollText}>{user.rollNumber}</Text>
          </View>
        </Card>

        {/* Edit Profile Form */}
        <Card style={styles.formCard}>
          <Text style={styles.formTitle}>Edit Personal Details</Text>

          {isSaved ? (
            <View style={styles.successBanner}>
              <Ionicons name="checkmark-circle" size={18} color={Colors.dark.success} />
              <Text style={styles.successText}>Profile updated successfully!</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholderTextColor={Colors.dark.textMuted}
          />

          <Text style={styles.label}>Email (Read-only)</Text>
          <TextInput
            style={[styles.input, styles.disabledInput]}
            value={user.email}
            editable={false}
          />

          <Text style={styles.label}>Department / Major</Text>
          <TextInput
            style={styles.input}
            value={department}
            onChangeText={setDepartment}
            placeholderTextColor={Colors.dark.textMuted}
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholderTextColor={Colors.dark.textMuted}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>Save Profile</Text>
          </TouchableOpacity>
        </Card>

        {/* Logout Action */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogoutConfirm}>
          <Ionicons name="log-out-outline" size={20} color={Colors.dark.danger} />
          <Text style={styles.logoutBtnText}>Sign Out of Student Portal</Text>
        </TouchableOpacity>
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
  avatarCard: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
    paddingVertical: Spacing.xl,
  },
  largeAvatar: {
    width: 84,
    height: 84,
    borderRadius: BorderRadius.full,
    borderColor: Colors.dark.primary,
    borderWidth: 3,
    marginBottom: Spacing.md,
  },
  userName: {
    fontSize: Typography.fontSizes.lg,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  userEmail: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
    marginBottom: Spacing.sm,
  },
  rollBadge: {
    backgroundColor: Colors.dark.primaryGlow,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  rollText: {
    color: Colors.dark.primary,
    fontSize: Typography.fontSizes.xs,
    fontWeight: Typography.fontWeights.bold,
  },
  formCard: {
    marginBottom: Spacing.lg,
  },
  formTitle: {
    fontSize: Typography.fontSizes.md,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
    marginBottom: Spacing.md,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.successGlow,
    borderColor: Colors.dark.success,
    borderWidth: 1,
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  successText: {
    color: Colors.dark.success,
    fontSize: Typography.fontSizes.xs,
    fontWeight: Typography.fontWeights.semibold,
  },
  label: {
    color: Colors.dark.textSecondary,
    fontSize: Typography.fontSizes.xs,
    fontWeight: Typography.fontWeights.medium,
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: Colors.dark.background,
    borderColor: Colors.dark.border,
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    color: Colors.dark.textPrimary,
    fontSize: Typography.fontSizes.sm,
    marginBottom: Spacing.md,
  },
  disabledInput: {
    opacity: 0.6,
    backgroundColor: Colors.dark.surfaceLight,
  },
  saveBtn: {
    backgroundColor: Colors.dark.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  saveBtnText: {
    color: '#ffffff',
    fontWeight: Typography.fontWeights.bold,
    fontSize: Typography.fontSizes.sm,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark.dangerGlow,
    borderColor: Colors.dark.danger,
    borderWidth: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    gap: Spacing.xs,
  },
  logoutBtnText: {
    color: Colors.dark.danger,
    fontWeight: Typography.fontWeights.bold,
    fontSize: Typography.fontSizes.sm,
  },
});
