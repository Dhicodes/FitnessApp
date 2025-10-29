import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

interface SelectButtonProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  icon?: string;
}

export const SelectButton: React.FC<SelectButtonProps> = ({
  label,
  selected,
  onPress,
  icon,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, selected && styles.selected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon && <Text style={styles.icon}>{icon}</Text>}
      <Text style={[styles.label, selected && styles.selectedLabel]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E9ECEF',
    flexDirection: 'row',
    alignItems: 'center',
  },
  selected: {
    backgroundColor: '#FFE5E5',
    borderColor: '#FF6B6B',
  },
  label: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '500',
  },
  selectedLabel: {
    color: '#FF6B6B',
    fontWeight: '700',
  },
  icon: {
    fontSize: 24,
    marginRight: 12,
  },
});

