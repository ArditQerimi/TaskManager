import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors} from '../constants/colors';

export type FilterType = 'all' | 'pending' | 'completed';

interface Props {
  active: FilterType;
  onChange: (f: FilterType) => void;
  counts: {all: number; pending: number; completed: number};
}

const FILTERS: {key: FilterType; label: string; icon: string}[] = [
  {key: 'all',       label: 'All',     icon: 'view-grid-outline'},
  {key: 'pending',   label: 'Pending', icon: 'checkbox-blank-circle-outline'},
  {key: 'completed', label: 'Done',    icon: 'check-circle-outline'},
];

const FilterBar: React.FC<Props> = ({active, onChange, counts}) => (
  <View style={styles.row}>
    {FILTERS.map(f => {
      const isActive = active === f.key;
      return (
        <TouchableOpacity
          key={f.key}
          style={[styles.chip, isActive && styles.chipActive]}
          onPress={() => onChange(f.key)}
          activeOpacity={0.75}>
          <Icon
            name={f.icon}
            size={15}
            color={isActive ? Colors.white : Colors.textMuted}
          />
          <Text style={[styles.label, isActive && styles.labelActive]}>
            {f.label}
          </Text>
          <View style={[styles.badge, isActive && styles.badgeActive]}>
            <Text style={[styles.badgeText, isActive && styles.badgeTextActive]}>
              {counts[f.key]}
            </Text>
          </View>
        </TouchableOpacity>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 14,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  label:       {fontSize: 13, fontWeight: '600', color: Colors.textMuted},
  labelActive: {color: Colors.white},
  badge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 8,
    minWidth: 22,
    paddingHorizontal: 5,
    paddingVertical: 1,
    alignItems: 'center',
  },
  badgeActive:     {backgroundColor: '#ffffff'},
  badgeText:       {fontSize: 11, fontWeight: '700', color: Colors.textSecondary},
  badgeTextActive: {color: '#000'},
});

export default FilterBar;
