import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../App';
import {useTasks} from '../hooks/TaskContext';
import {useDialog} from '../hooks/useDialog';
import Dialog from '../components/Dialog';
import {Colors} from '../constants/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetail'>;

const TaskDetailScreen: React.FC<Props> = ({route, navigation}) => {
  const {task: initialTask} = route.params;
  const {tasks, toggleTask, deleteTask} = useTasks();
  const task = tasks.find(t => t.id === initialTask.id) ?? initialTask;
  const dialog = useDialog();

  const handleDelete = () => {
    dialog.confirm(
      'Delete Task',
      'This action cannot be undone. Are you sure you want to delete this task?',
      async () => { await deleteTask(task.id); navigation.goBack(); },
      {icon: 'trash-can-outline', iconColor: Colors.danger, confirmLabel: 'Delete', destructive: true},
    );
  };

  const handleToggle = () => {
    toggleTask(task.id);
  };

  const dateStr = new Date(task.scheduledAt ?? task.createdAt).toLocaleDateString('en-US', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
  const timeStr = new Date(task.scheduledAt ?? task.createdAt).toLocaleTimeString('en-US', {
    hour: 'numeric', minute: '2-digit', hour12: true,
  });

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>

        <View style={styles.statusRow}>
          <View style={[styles.badge, task.completed ? styles.badgeDone : styles.badgePending]}>
            <Icon
              name={task.completed ? 'check' : 'circle-outline'}
              size={13}
              color={task.completed ? Colors.success : Colors.textSecondary}
            />
            <Text style={[styles.badgeText, task.completed ? styles.badgeTextDone : styles.badgeTextPending]}>
              {task.completed ? 'Completed' : 'Pending'}
            </Text>
          </View>
        </View>

        <Text style={styles.title}>{task.title}</Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Description</Text>
          <Text style={[styles.cardBody, !task.description && styles.cardEmpty]}>
            {task.description || 'No description'}
          </Text>
        </View>

        {(task.category || task.taskType) ? (
          <View style={styles.card}>
            {task.taskType ? (
              <>
                <Text style={styles.cardLabel}>Task Type</Text>
                <Text style={styles.cardBody}>{task.taskType}</Text>
              </>
            ) : null}
            {task.category ? (
              <>
                <Text style={[styles.cardLabel, {marginTop: task.taskType ? 12 : 0}]}>Category</Text>
                <Text style={styles.cardBody}>{task.category}</Text>
              </>
            ) : null}
          </View>
        ) : null}

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Scheduled</Text>
          <View style={styles.cardRow}>
            <Icon name="calendar-month-outline" size={16} color={Colors.textSecondary} />
            <Text style={styles.cardBody}>{dateStr}</Text>
          </View>
          <View style={[styles.cardRow, {marginTop: 6}]}>
            <Icon name="clock-outline" size={16} color={Colors.textSecondary} />
            <Text style={styles.cardSub}>{timeStr}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.btn, task.completed ? styles.btnUndo : styles.btnDone]}
          onPress={handleToggle}
          activeOpacity={0.85}>
          <Icon name={task.completed ? 'undo' : 'check-circle-outline'} size={20} color={Colors.white} style={styles.btnIcon} />
          <Text style={styles.btnText}>{task.completed ? 'Mark as Pending' : 'Mark as Completed'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate('AddTask', {task})}
          activeOpacity={0.85}>
          <Icon name="pencil-outline" size={20} color={Colors.primary} style={styles.btnIcon} />
          <Text style={styles.editBtnText}>Edit Task</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete} activeOpacity={0.85}>
          <Icon name="trash-can-outline" size={20} color={Colors.danger} style={styles.btnIcon} />
          <Text style={styles.deleteBtnText}>Delete Task</Text>
        </TouchableOpacity>

      </ScrollView>

      <Dialog {...dialog.config} visible={dialog.visible} onDismiss={dialog.hide} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe:    {flex: 1, backgroundColor: Colors.background},
  content: {padding: 24, paddingBottom: 48},
  statusRow: {flexDirection: 'row', marginBottom: 14},
  badge: {flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20},
  badgeDone:        {backgroundColor: '#064e3b'},
  badgePending:     {backgroundColor: Colors.cardElevated},
  badgeText:        {fontSize: 13, fontWeight: '700'},
  badgeTextDone:    {color: Colors.success},
  badgeTextPending: {color: Colors.textSecondary},
  title:    {fontSize: 28, fontWeight: '800', color: Colors.white, lineHeight: 36, marginBottom: 24},
  card:     {backgroundColor: Colors.card, borderRadius: 14, padding: 18, marginBottom: 12, borderWidth: 1, borderColor: Colors.border},
  cardLabel:{fontSize: 11, fontWeight: '700', color: Colors.primary, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8},
  cardRow:  {flexDirection: 'row', alignItems: 'center', gap: 8},
  cardBody: {fontSize: 15, color: Colors.white, lineHeight: 22},
  cardSub:  {fontSize: 13, color: Colors.textSecondary},
  cardEmpty:{color: Colors.textMuted, fontStyle: 'italic'},
  btn: {flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 14, paddingVertical: 17, marginTop: 12, marginBottom: 10, shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.35, shadowRadius: 10, elevation: 5},
  btnDone:  {backgroundColor: Colors.primary, shadowColor: Colors.primary},
  btnUndo:  {backgroundColor: Colors.warning,  shadowColor: Colors.warning},
  btnIcon:  {marginRight: 8},
  btnText:  {color: Colors.white, fontSize: 16, fontWeight: '700'},
  editBtn:  {flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 14, paddingVertical: 17, backgroundColor: Colors.card, borderWidth: 1.5, borderColor: Colors.primary, marginBottom: 10},
  editBtnText:{color: Colors.primary, fontSize: 16, fontWeight: '600'},
  deleteBtn:{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 14, paddingVertical: 17, backgroundColor: Colors.card, borderWidth: 1.5, borderColor: Colors.danger},
  deleteBtnText:{color: Colors.danger, fontSize: 16, fontWeight: '600'},
});

export default TaskDetailScreen;
