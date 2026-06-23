import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Task} from '../types/Task';
import {Colors} from '../constants/colors';

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onPress: (task: Task) => void;
}

const ICON_CONFIGS: Record<string, {bg: string; icon: string}> = {
  '1': {bg: '#e8524a', icon: 'alarm'},
  '2': {bg: '#1aac8e', icon: 'run-fast'},
  '3': {bg: '#f5a623', icon: 'dumbbell'},
  '4': {bg: '#5c6bc0', icon: 'monitor'},
  '5': {bg: '#e8524a', icon: 'food'},
};

const FALLBACKS = [
  {bg: '#26a69a', icon: 'briefcase'},
  {bg: '#7c3aed', icon: 'pencil'},
  {bg: '#f5a623', icon: 'clipboard-text'},
  {bg: '#1aac8e', icon: 'star'},
];

const getConfig = (id: string) =>
  ICON_CONFIGS[id] ?? FALLBACKS[parseInt(id, 10) % FALLBACKS.length];

const TaskItem: React.FC<Props> = ({task, onToggle, onDelete, onPress}) => {
  const config = getConfig(task.id);
  const time = new Date(task.scheduledAt ?? task.createdAt).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const lines = task.description.split('\n').map(l => l.trim()).filter(Boolean);
  const bullets = lines.length > 1 ? lines.slice(0, 2) : [];
  const singleDesc = !bullets.length && task.description;

  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={[styles.checkbox, task.completed && styles.checkboxDone]}
        onPress={() => onToggle(task.id)}
        hitSlop={{top: 12, bottom: 12, left: 12, right: 12}}>
        {task.completed && <Icon name="check" size={13} color="#000" />}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, task.completed && styles.cardDone]}
        onPress={() => onPress(task)}
        onLongPress={() => onDelete(task.id)}
        activeOpacity={0.8}>

        <View style={[styles.iconBox, {backgroundColor: config.bg}]}>
          <Icon name={config.icon} size={22} color="#fff" />
        </View>

        <View style={styles.content}>
          <Text style={[styles.title, task.completed && styles.titleDone]} numberOfLines={2}>
            {task.title}
          </Text>
          {bullets.map((b, i) => (
            <Text key={i} style={[styles.bullet, task.completed && styles.textDone]} numberOfLines={1}>
              • {b}
            </Text>
          ))}
          {singleDesc ? (
            <Text style={[styles.desc, task.completed && styles.textDone]} numberOfLines={2}>
              {task.description}
            </Text>
          ) : null}
        </View>

        <Text style={[styles.time, task.completed && styles.timeDone]}>{time}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 5,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  checkboxDone: {
    backgroundColor: '#4ade80',
    borderColor: '#4ade80',
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 14,
  },
  cardDone: {
    backgroundColor: '#3d3d9e',
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  content:   {flex: 1},
  title:     {fontSize: 15, fontWeight: '700', color: Colors.white, marginBottom: 3, lineHeight: 20},
  titleDone: {color: 'rgba(255,255,255,0.9)'},
  bullet:    {fontSize: 12, color: Colors.textSecondary, marginTop: 1, lineHeight: 18},
  desc:      {fontSize: 12, color: Colors.textSecondary, marginTop: 2, lineHeight: 17},
  textDone:  {color: 'rgba(255,255,255,0.75)'},
  time:      {fontSize: 12, color: Colors.textSecondary, fontWeight: '500', marginLeft: 8, flexShrink: 0},
  timeDone:  {color: 'rgba(255,255,255,0.85)'},
});

export default TaskItem;
