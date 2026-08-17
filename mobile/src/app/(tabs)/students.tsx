import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import { Card } from '../../components/Card';
import { StudentModal } from '../../components/StudentModal';
import { useStudents } from '../../hooks/useStudents';
import { Student, CreateStudentInput } from '../../types';
import { formatCGPA } from '../../utils/formatters';
import { Ionicons } from '@expo/vector-icons';

const DEPARTMENTS = ['ALL', 'Computer Science', 'Electronics', 'Mechanical', 'Information Technology'];

export default function StudentsScreen() {
  const {
    students,
    loading,
    refreshing,
    searchQuery,
    setSearchQuery,
    selectedDept,
    setSelectedDept,
    refresh,
    addStudent,
    updateStudent,
    deleteStudent,
  } = useStudents();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setModalVisible(true);
  };

  const handleOpenEditModal = (student: Student) => {
    setEditingStudent(student);
    setModalVisible(true);
  };

  const handleSaveStudent = async (data: CreateStudentInput) => {
    if (editingStudent) {
      await updateStudent(editingStudent.id, data);
    } else {
      await addStudent(data);
    }
  };

  const handleDeleteConfirm = (id: string, name: string) => {
    Alert.alert(
      'Delete Student',
      `Are you sure you want to remove ${name} from the registry?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteStudent(id) },
      ]
    );
  };

  const renderStudentCard = ({ item }: { item: Student }) => (
    <Card style={styles.studentCard}>
      <View style={styles.cardHeader}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarInitial}>{item.name.charAt(0)}</Text>
        </View>

        <View style={styles.studentMainInfo}>
          <Text style={styles.studentName}>{item.name}</Text>
          <Text style={styles.studentEmail}>{item.email}</Text>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.iconActionBtn}
            onPress={() => handleOpenEditModal(item)}
          >
            <Ionicons name="pencil" size={16} color={Colors.dark.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconActionBtn}
            onPress={() => handleDeleteConfirm(item.id, item.name)}
          >
            <Ionicons name="trash" size={16} color={Colors.dark.danger} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.cardDivider} />

      <View style={styles.cardDetailsGrid}>
        <View style={styles.detailPill}>
          <Ionicons name="business-outline" size={14} color={Colors.dark.textMuted} />
          <Text style={styles.detailText}>{item.department}</Text>
        </View>

        <View style={styles.detailPill}>
          <Ionicons name="calendar-outline" size={14} color={Colors.dark.textMuted} />
          <Text style={styles.detailText}>Year {item.year}</Text>
        </View>

        <View style={styles.detailPill}>
          <Ionicons name="trophy-outline" size={14} color={Colors.dark.warning} />
          <Text style={[styles.detailText, { color: Colors.dark.warning }]}>
            CGPA: {formatCGPA(item.cgpa)}
          </Text>
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Screen Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.screenTitle}>Student Registry</Text>
            <Text style={styles.screenSubtitle}>
              {students.length} Registered Students
            </Text>
          </View>

          <TouchableOpacity style={styles.addBtn} onPress={handleOpenAddModal}>
            <Ionicons name="add" size={20} color="#ffffff" />
            <Text style={styles.addBtnText}>Add Student</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={Colors.dark.textMuted} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, email, or department..."
            placeholderTextColor={Colors.dark.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={Colors.dark.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Department Filter Pills */}
        <View style={styles.filterScrollWrapper}>
          <FlatList
            horizontal
            data={DEPARTMENTS}
            keyExtractor={item => item}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContainer}
            renderItem={({ item }) => {
              const isSelected = selectedDept === item;
              return (
                <TouchableOpacity
                  style={[
                    styles.filterChip,
                    isSelected && styles.filterChipSelected,
                  ]}
                  onPress={() => setSelectedDept(item)}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      isSelected && styles.filterChipTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        {/* Student List */}
        {loading && !refreshing ? (
          <View style={styles.centerLoading}>
            <ActivityIndicator size="large" color={Colors.dark.primary} />
            <Text style={styles.loadingText}>Fetching registry from server...</Text>
          </View>
        ) : (
          <FlatList
            data={students}
            keyExtractor={item => item.id}
            renderItem={renderStudentCard}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor="#3b82f6" />
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Ionicons name="people-outline" size={48} color={Colors.dark.textMuted} />
                <Text style={styles.emptyTitle}>No Students Found</Text>
                <Text style={styles.emptySubtitle}>
                  Try clearing your search query or department filter.
                </Text>
              </View>
            }
          />
        )}

        {/* Create/Edit Student Modal */}
        <StudentModal
          visible={modalVisible}
          student={editingStudent}
          onClose={() => setModalVisible(false)}
          onSave={handleSaveStudent}
        />
      </View>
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
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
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
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.primary,
    paddingVertical: Spacing.xs + 2,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: 4,
  },
  addBtnText: {
    color: '#ffffff',
    fontWeight: Typography.fontWeights.bold,
    fontSize: Typography.fontSizes.sm,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.surface,
    borderColor: Colors.dark.border,
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    height: 44,
  },
  searchIcon: {
    marginRight: Spacing.xs,
  },
  searchInput: {
    flex: 1,
    color: Colors.dark.textPrimary,
    fontSize: Typography.fontSizes.sm,
  },
  filterScrollWrapper: {
    marginBottom: Spacing.md,
  },
  filterContainer: {
    gap: Spacing.xs,
  },
  filterChip: {
    backgroundColor: Colors.dark.surface,
    borderColor: Colors.dark.border,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  filterChipSelected: {
    backgroundColor: Colors.dark.primary,
    borderColor: Colors.dark.primary,
  },
  filterChipText: {
    color: Colors.dark.textMuted,
    fontSize: Typography.fontSizes.xs,
    fontWeight: Typography.fontWeights.medium,
  },
  filterChipTextSelected: {
    color: '#ffffff',
    fontWeight: Typography.fontWeights.bold,
  },
  listContent: {
    paddingBottom: Spacing.xxl,
  },
  studentCard: {
    marginBottom: Spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.dark.primaryGlow,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarInitial: {
    color: Colors.dark.primary,
    fontSize: Typography.fontSizes.md,
    fontWeight: Typography.fontWeights.bold,
  },
  studentMainInfo: {
    flex: 1,
  },
  studentName: {
    color: Colors.dark.textPrimary,
    fontSize: Typography.fontSizes.md,
    fontWeight: Typography.fontWeights.bold,
  },
  studentEmail: {
    color: Colors.dark.textMuted,
    fontSize: Typography.fontSizes.xs,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  iconActionBtn: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.dark.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: Colors.dark.border,
    borderWidth: 1,
  },
  cardDivider: {
    height: 1,
    backgroundColor: Colors.dark.border,
    marginVertical: Spacing.md,
  },
  cardDetailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  detailPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.background,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    gap: 4,
  },
  detailText: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textSecondary,
  },
  centerLoading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.md,
  },
  loadingText: {
    color: Colors.dark.textMuted,
    fontSize: Typography.fontSizes.sm,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    gap: Spacing.xs,
  },
  emptyTitle: {
    fontSize: Typography.fontSizes.lg,
    fontWeight: Typography.fontWeights.bold,
    color: Colors.dark.textPrimary,
  },
  emptySubtitle: {
    fontSize: Typography.fontSizes.xs,
    color: Colors.dark.textMuted,
    textAlign: 'center',
  },
});
