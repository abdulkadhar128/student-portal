import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import { Student, CreateStudentInput } from '../types';
import { Ionicons } from '@expo/vector-icons';

interface StudentModalProps {
  visible: boolean;
  student?: Student | null;
  onClose: () => void;
  onSave: (data: CreateStudentInput) => Promise<void>;
}

export const StudentModal: React.FC<StudentModalProps> = ({
  visible,
  student,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [year, setYear] = useState('3');
  const [cgpa, setCgpa] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (student) {
      setName(student.name);
      setEmail(student.email);
      setDepartment(student.department);
      setYear(String(student.year));
      setCgpa(student.cgpa !== undefined && student.cgpa !== null ? String(student.cgpa) : '');
    } else {
      setName('');
      setEmail('');
      setDepartment('Computer Science');
      setYear('3');
      setCgpa('3.80');
    }
    setError(null);
  }, [student, visible]);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !department.trim()) {
      setError('Please fill in Name, Email, and Department.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await onSave({
        name: name.trim(),
        email: email.trim(),
        department: department.trim(),
        year: parseInt(year, 10) || 1,
        cgpa: cgpa ? parseFloat(cgpa) : null,
      });
      onClose();
    } catch (err) {
      setError('Failed to save student record.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.contentContainer}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {student ? 'Edit Student' : 'Add New Student'}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color={Colors.dark.textMuted} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.formScroll}>
            {error ? (
              <View style={styles.errorBanner}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Alex Mercer"
              placeholderTextColor={Colors.dark.textMuted}
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. alex@university.edu"
              placeholderTextColor={Colors.dark.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Department</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Computer Science"
              placeholderTextColor={Colors.dark.textMuted}
              value={department}
              onChangeText={setDepartment}
            />

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Academic Year</Text>
                <TextInput
                  style={styles.input}
                  placeholder="1 - 4"
                  placeholderTextColor={Colors.dark.textMuted}
                  keyboardType="numeric"
                  value={year}
                  onChangeText={setYear}
                />
              </View>

              <View style={styles.halfInput}>
                <Text style={styles.label}>CGPA</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. 3.84"
                  placeholderTextColor={Colors.dark.textMuted}
                  keyboardType="decimal-pad"
                  value={cgpa}
                  onChangeText={setCgpa}
                />
              </View>
            </View>
          </ScrollView>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveText}>{student ? 'Update' : 'Save Student'}</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  contentContainer: {
    backgroundColor: Colors.dark.surface,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    padding: Spacing.lg,
    maxHeight: '85%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: Typography.fontSizes.lg,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  closeBtn: {
    padding: Spacing.xs,
  },
  formScroll: {
    marginBottom: Spacing.md,
  },
  errorBanner: {
    backgroundColor: Colors.dark.dangerGlow,
    borderColor: Colors.dark.danger,
    borderWidth: 1,
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  errorText: {
    color: Colors.dark.danger,
    fontSize: Typography.fontSizes.xs,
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.md,
  },
  cancelBtn: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderColor: Colors.dark.border,
    borderWidth: 1,
  },
  cancelText: {
    color: Colors.dark.textMuted,
    fontWeight: Typography.fontWeights.semibold,
  },
  saveBtn: {
    backgroundColor: Colors.dark.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  saveText: {
    color: '#ffffff',
    fontWeight: Typography.fontWeights.bold,
  },
});
