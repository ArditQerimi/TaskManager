import React, {useState} from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePicker, {DateTimePickerEvent} from '@react-native-community/datetimepicker';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../App';
import {useTasks} from '../hooks/TaskContext';
import {useDialog} from '../hooks/useDialog';
import Dialog from '../components/Dialog';
import {Colors} from '../constants/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTask'>;
type TaskType = 'Important' | 'Planned';

const CATEGORIES: {label: string; color: string}[] = [
  {label: 'Food',    color: '#e8524a'},
  {label: 'Workout', color: '#f5a623'},
  {label: 'Work',    color: '#7b61ff'},
  {label: 'Design',  color: '#26c6da'},
  {label: 'Run',     color: '#26a69a'},
];

const fmt = (d: Date, mode: 'date' | 'time') =>
  mode === 'date'
    ? d.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'})
    : d.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit', hour12: true});

const AddTaskScreen: React.FC<Props> = ({navigation, route}) => {
  const existingTask = route.params?.task;
  const isEdit = !!existingTask;

  const {addTask, updateTask} = useTasks();
  const dialog = useDialog();

  const [title, setTitle]           = useState(existingTask?.title ?? '');
  const [description, setDescription] = useState(existingTask?.description ?? '');
  const [taskType, setTaskType]     = useState<TaskType>((existingTask?.taskType as TaskType) ?? 'Important');
  const [category, setCategory]     = useState(existingTask?.category ?? 'Work');

  const [scheduledDate, setScheduledDate] = useState<Date | null>(
    existingTask?.scheduledAt ? new Date(existingTask.scheduledAt) : null,
  );
  const [scheduledTime, setScheduledTime] = useState<Date | null>(
    existingTask?.scheduledAt ? new Date(existingTask.scheduledAt) : null,
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [titleError, setTitleError] = useState('');
  const [descError,  setDescError]  = useState('');
  const [dateError,  setDateError]  = useState('');
  const [timeError,  setTimeError]  = useState('');

  const onDateChange = (_: DateTimePickerEvent, selected?: Date) => {
    setShowDatePicker(false);
    if (selected) setScheduledDate(selected);
  };

  const onTimeChange = (_: DateTimePickerEvent, selected?: Date) => {
    setShowTimePicker(false);
    if (selected) setScheduledTime(selected);
  };

  const validate = () => {
    let valid = true;
    if (title.trim().length < 3) {
      setTitleError(title.trim().length === 0 ? 'Title is required.' : 'Min 3 characters.');
      valid = false;
    } else { setTitleError(''); }
    if (!description.trim()) {
      setDescError('Description is required.');
      valid = false;
    } else { setDescError(''); }
    if (!scheduledDate) {
      setDateError('Please select a date.');
      valid = false;
    } else { setDateError(''); }
    if (!scheduledTime) {
      setTimeError('Please select a time.');
      valid = false;
    } else { setTimeError(''); }
    return valid;
  };

  const handleSave = async () => {
    if (!validate()) return;
    try {
      const scheduled = new Date(scheduledDate!);
      scheduled.setHours(scheduledTime!.getHours(), scheduledTime!.getMinutes(), 0, 0);
      const extra = {scheduledAt: scheduled.toISOString(), category, taskType};

      if (isEdit) {
        await updateTask(existingTask.id, title, description, extra);
      } else {
        await addTask(title, description, extra);
      }
      navigation.goBack();
    } catch {
      dialog.alert('Error', 'Failed to save task.', 'alert-circle-outline', Colors.danger);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backRow}>
            <Icon name="arrow-left" size={24} color={Colors.white} />
          </TouchableOpacity>

          <Text style={styles.pageTitle}>{isEdit ? 'Edit\nTask' : 'Create\nNew Task'}</Text>

          <View style={styles.inputWrap}>
            <TextInput
              style={[styles.input, titleError ? styles.inputErr : null]}
              value={title}
              onChangeText={t => { setTitle(t); if (titleError) setTitleError(''); }}
              placeholder="Task Title"
              placeholderTextColor={Colors.placeholder}
              maxLength={80}
            />
            {titleError ? <Text style={styles.errText}>{titleError}</Text> : null}
          </View>

          <View style={styles.inputWrap}>
            <TextInput
              style={[styles.input, styles.textArea, descError ? styles.inputErr : null]}
              value={description}
              onChangeText={d => { setDescription(d); if (descError) setDescError(''); }}
              placeholder="Task Description"
              placeholderTextColor={Colors.placeholder}
              multiline
              numberOfLines={3}
              maxLength={300}
              textAlignVertical="top"
            />
            {descError ? <Text style={styles.errText}>{descError}</Text> : null}
          </View>

          <Text style={styles.sectionLabel}>Task type</Text>
          <View style={styles.typeRow}>
            {(['Important', 'Planned'] as TaskType[]).map(t => (
              <TouchableOpacity
                key={t}
                style={[styles.typeBtn, taskType === t && styles.typeBtnActive]}
                onPress={() => setTaskType(t)}
                activeOpacity={0.75}>
                <Text style={[styles.typeBtnText, taskType === t && styles.typeBtnTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionLabel}>Choose date & time</Text>
          <View style={styles.dtRow}>
            <View style={styles.dtWrap}>
              <TouchableOpacity
                style={[styles.dtBtn, !!dateError && styles.dtBtnErr]}
                onPress={() => { setShowDatePicker(true); setDateError(''); }}
                activeOpacity={0.75}>
                <Icon name="calendar-month-outline" size={18} color={dateError ? Colors.danger : scheduledDate ? Colors.primary : Colors.textSecondary} />
                <Text style={[styles.dtText, scheduledDate && styles.dtTextSelected, !!dateError && styles.dtTextErr]}>
                  {scheduledDate ? fmt(scheduledDate, 'date') : 'Select a date'}
                </Text>
              </TouchableOpacity>
              {dateError ? <Text style={styles.errText}>{dateError}</Text> : null}
            </View>
            <View style={styles.dtWrap}>
              <TouchableOpacity
                style={[styles.dtBtn, !!timeError && styles.dtBtnErr]}
                onPress={() => { setShowTimePicker(true); setTimeError(''); }}
                activeOpacity={0.75}>
                <Icon name="clock-outline" size={18} color={timeError ? Colors.danger : scheduledTime ? Colors.primary : Colors.textSecondary} />
                <Text style={[styles.dtText, scheduledTime && styles.dtTextSelected, !!timeError && styles.dtTextErr]}>
                  {scheduledTime ? fmt(scheduledTime, 'time') : 'Select Time'}
                </Text>
              </TouchableOpacity>
              {timeError ? <Text style={styles.errText}>{timeError}</Text> : null}
            </View>
          </View>

          {showDatePicker && (
            <DateTimePicker value={scheduledDate ?? new Date()} mode="date" display="default" onChange={onDateChange} minimumDate={new Date()} />
          )}
          {showTimePicker && (
            <DateTimePicker value={scheduledTime ?? new Date()} mode="time" display="default" onChange={onTimeChange} />
          )}

          <Text style={styles.sectionLabel}>Category</Text>
          <View style={styles.catRow}>
            {CATEGORIES.map(c => (
              <TouchableOpacity
                key={c.label}
                style={[styles.catChip, {backgroundColor: category === c.label ? c.color : Colors.card}]}
                onPress={() => setCategory(c.label)}
                activeOpacity={0.75}>
                <Text style={[styles.catText, {color: category === c.label ? Colors.white : Colors.textSecondary}]}>
                  {c.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.createBtn} onPress={handleSave} activeOpacity={0.85}>
            <Text style={styles.createBtnText}>{isEdit ? 'Save Changes' : 'Create Task'}</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>

      <Dialog {...dialog.config} visible={dialog.visible} onDismiss={dialog.hide} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe:    {flex: 1, backgroundColor: Colors.background},
  flex:    {flex: 1},
  content: {paddingHorizontal: 24, paddingBottom: 40, paddingTop: 16},
  backRow: {marginBottom: 24},
  pageTitle: {fontSize: 36, fontWeight: '800', color: Colors.white, lineHeight: 44, marginBottom: 28},
  inputWrap: {marginBottom: 14},
  input: {
    backgroundColor: Colors.card, borderRadius: 12, borderWidth: 1,
    borderColor: Colors.border, paddingHorizontal: 16, paddingVertical: 15,
    fontSize: 15, color: Colors.white,
  },
  inputErr:  {borderColor: Colors.danger},
  textArea:  {minHeight: 90, paddingTop: 14},
  errText:   {color: Colors.danger, fontSize: 12, marginTop: 4},
  sectionLabel: {fontSize: 15, fontWeight: '700', color: Colors.white, marginBottom: 12, marginTop: 10},
  typeRow:           {flexDirection: 'row', gap: 12, marginBottom: 20},
  typeBtn:           {paddingHorizontal: 28, paddingVertical: 12, borderRadius: 12, backgroundColor: Colors.card, borderWidth: 1, borderColor: Colors.border},
  typeBtnActive:     {backgroundColor: Colors.primary, borderColor: Colors.primary},
  typeBtnText:       {fontSize: 14, fontWeight: '600', color: Colors.textSecondary},
  typeBtnTextActive: {color: Colors.white},
  dtRow:          {flexDirection: 'row', gap: 12, marginBottom: 20},
  dtWrap:         {flex: 1},
  dtBtn:          {flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.card, borderRadius: 12, borderWidth: 1, borderColor: Colors.border, paddingHorizontal: 14, paddingVertical: 13},
  dtBtnErr:       {borderColor: Colors.danger},
  dtText:         {fontSize: 13, color: Colors.textSecondary, fontWeight: '500'},
  dtTextSelected: {color: Colors.white},
  dtTextErr:      {color: Colors.danger},
  catRow:  {flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 36},
  catChip: {paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20},
  catText: {fontSize: 14, fontWeight: '600'},
  createBtn: {
    backgroundColor: Colors.primary, borderRadius: 16, paddingVertical: 19,
    alignItems: 'center', shadowColor: Colors.primary,
    shadowOffset: {width: 0, height: 8}, shadowOpacity: 0.5, shadowRadius: 18, elevation: 10,
  },
  createBtnText: {color: Colors.white, fontSize: 17, fontWeight: '700'},
});

export default AddTaskScreen;
