import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors} from '../constants/colors';

interface Props {
  message?: string;
}

const EmptyState: React.FC<Props> = ({message = 'No tasks yet.\nTap + to add your first task.'}) => (
  <View style={styles.container}>
    <View style={styles.circle}>
      <Text style={styles.icon}>📋</Text>
    </View>
    <Text style={styles.title}>No Tasks Found</Text>
    <Text style={styles.msg}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, paddingTop: 60},
  circle: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: Colors.card,
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
    borderWidth: 1, borderColor: Colors.border,
  },
  icon: {fontSize: 36},
  title: {fontSize: 18, fontWeight: '700', color: Colors.white, marginBottom: 8},
  msg: {fontSize: 14, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22},
});

export default EmptyState;
