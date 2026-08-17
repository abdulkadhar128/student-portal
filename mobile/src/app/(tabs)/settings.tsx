import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Switch,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import { Card } from '../../components/Card';
import { getApiBaseUrl, setApiBaseUrl } from '../../services/api';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [attendanceAlerts, setAttendanceAlerts] = useState(true);
  const [apiUrl, setApiUrlInput] = useState(getApiBaseUrl());
  const [savedUrlMsg, setSavedUrlMsg] = useState(false);

  const handleSaveApiUrl = () => {
    setApiBaseUrl(apiUrl);
    setSavedUrlMsg(true);
    setTimeout(() => setSavedUrlMsg(false), 3000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {/* Screen Header */}
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Settings</Text>
          <Text style={styles.screenSubtitle}>Preferences & Network Configuration</Text>
        </View>

        {/* Theme Settings */}
        <Card style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Appearance & Theme</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingTextCol}>
              <Text style={styles.settingLabel}>Dark Theme Mode</Text>
              <Text style={styles.settingSub}>Use dark colors for OLED battery savings</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: Colors.dark.surfaceLight, true: Colors.dark.primary }}
              thumbColor="#ffffff"
            />
          </View>
        </Card>

        {/* Notification Settings */}
        <Card style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Notifications & Alerts</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingTextCol}>
              <Text style={styles.settingLabel}>Email Announcements</Text>
              <Text style={styles.settingSub}>Receive grade releases and fee invoices</Text>
            </View>
            <Switch
              value={emailNotifs}
              onValueChange={setEmailNotifs}
              trackColor={{ false: Colors.dark.surfaceLight, true: Colors.dark.primary }}
              thumbColor="#ffffff"
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingTextCol}>
              <Text style={styles.settingLabel}>Attendance Warnings</Text>
              <Text style={styles.settingSub}>Get alerted when attendance falls below 85%</Text>
            </View>
            <Switch
              value={attendanceAlerts}
              onValueChange={setAttendanceAlerts}
              trackColor={{ false: Colors.dark.surfaceLight, true: Colors.dark.primary }}
              thumbColor="#ffffff"
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingTextCol}>
              <Text style={styles.settingLabel}>SMS Broadcasts</Text>
              <Text style={styles.settingSub}>Emergency security and exam notices</Text>
            </View>
            <Switch
              value={smsNotifs}
              onValueChange={setSmsNotifs}
              trackColor={{ false: Colors.dark.surfaceLight, true: Colors.dark.primary }}
              thumbColor="#ffffff"
            />
          </View>
        </Card>

        {/* Backend API Configuration */}
        <Card style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Backend API Configuration</Text>
          <Text style={styles.settingSub}>
            Configure the Next.js server endpoint URL for API communication.
          </Text>

          {savedUrlMsg ? (
            <View style={styles.savedBanner}>
              <Ionicons name="checkmark-circle" size={16} color={Colors.dark.success} />
              <Text style={styles.savedText}>API URL updated to {apiUrl}</Text>
            </View>
          ) : null}

          <Text style={[styles.settingLabel, { marginTop: Spacing.md }]}>Server Base URL</Text>
          <TextInput
            style={styles.urlInput}
            value={apiUrl}
            onChangeText={setApiUrlInput}
            placeholder="http://192.168.1.10:3000"
            placeholderTextColor={Colors.dark.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TouchableOpacity style={styles.saveUrlBtn} onPress={handleSaveApiUrl}>
            <Text style={styles.saveUrlText}>Save API Server URL</Text>
          </TouchableOpacity>
        </Card>

        {/* App Version Info Footer */}
        <View style={styles.footerContainer}>
          <Ionicons name="school" size={24} color={Colors.dark.textMuted} />
          <Text style={styles.versionText}>Student Portal Mobile v1.0.0</Text>
          <Text style={styles.sdkText}>Built with Expo SDK 57 & Expo Router</Text>
        </View>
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
  sectionCard: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.fontSizes.md,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
    marginBottom: Spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.border,
  },
  settingTextCol: {
    flex: 1,
    paddingRight: Spacing.md,
  },
  settingLabel: {
    fontSize: Typography.fontSizes.sm,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  settingSub: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
    marginTop: 2,
  },
  savedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.successGlow,
    borderColor: Colors.dark.success,
    borderWidth: 1,
    padding: Spacing.xs,
    borderRadius: BorderRadius.md,
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  savedText: {
    color: Colors.dark.success,
    fontSize: Typography.fontSizes.xs,
  },
  urlInput: {
    backgroundColor: Colors.dark.background,
    borderColor: Colors.dark.border,
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    color: Colors.dark.textPrimary,
    fontSize: Typography.fontSizes.sm,
    marginTop: Spacing.xs,
    marginBottom: Spacing.md,
  },
  saveUrlBtn: {
    backgroundColor: Colors.dark.primary,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  saveUrlText: {
    color: '#ffffff',
    fontWeight: Typography.fontWeights.bold,
    fontSize: Typography.fontSizes.xs,
  },
  footerContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: 4,
  },
  versionText: {
    fontSize: Typography.fontSizes.xs,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textSecondary,
  },
  sdkText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
  },
});
