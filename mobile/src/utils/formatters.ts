export const formatCGPA = (cgpa?: number | null): string => {
  if (cgpa === undefined || cgpa === null || isNaN(cgpa)) return 'N/A';
  return cgpa.toFixed(2);
};

export const formatPercentage = (val: number): string => {
  return `${val.toFixed(1)}%`;
};

export const getAttendanceColor = (percentage: number): string => {
  if (percentage >= 90) return '#10b981'; // Emerald Green
  if (percentage >= 75) return '#f59e0b'; // Amber Yellow
  return '#ef4444';                       // Red Warning
};

export const getGradeBadgeColor = (grade: string): { bg: string; text: string } => {
  switch (grade) {
    case 'A+':
    case 'A':
      return { bg: 'rgba(16, 185, 129, 0.15)', text: '#10b981' };
    case 'B+':
    case 'B':
      return { bg: 'rgba(59, 130, 246, 0.15)', text: '#3b82f6' };
    case 'C+':
    case 'C':
      return { bg: 'rgba(245, 158, 11, 0.15)', text: '#f59e0b' };
    default:
      return { bg: 'rgba(239, 68, 68, 0.15)', text: '#ef4444' };
  }
};
