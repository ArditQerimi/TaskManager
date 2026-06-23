import React, {useState, useMemo} from 'react';
import {View, FlatList, StyleSheet, ActivityIndicator, RefreshControl} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../App';
import {useTasks} from '../hooks/TaskContext';
import {useAuth} from '../hooks/AuthContext';
import {useDialog} from '../hooks/useDialog';
import TaskItem from '../components/TaskItem';
import EmptyState from '../components/EmptyState';
import SearchBar from '../components/SearchBar';
import FilterBar, {FilterType} from '../components/FilterBar';
import BottomBar from '../components/BottomBar';
import TaskListHeader from '../components/TaskListHeader';
import Dialog from '../components/Dialog';
import {Colors} from '../constants/colors';
import {Task} from '../types/Task';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskList'>;

const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

const TaskListScreen: React.FC<Props> = ({navigation}) => {
  const {tasks, loading, refreshing, refresh, toggleTask, deleteTask} = useTasks();
  const {signOut, user} = useAuth();
  const dialog = useDialog();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const now = new Date();
  const dayName = DAYS[now.getDay()];
  const dayNum  = now.getDate();

  const initial = (user?.displayName?.[0] ?? user?.email?.[0] ?? '?').toUpperCase();

  const counts = useMemo(() => ({
    all:       tasks.length,
    pending:   tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t =>  t.completed).length,
  }), [tasks]);

  const filtered = useMemo(() => tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'all' ||
      (filter === 'completed' &&  t.completed) ||
      (filter === 'pending'   && !t.completed);
    return matchSearch && matchFilter;
  }), [tasks, search, filter]);

  const confirmDelete = (id: string) => {
    dialog.confirm(
      'Delete Task',
      'This action cannot be undone. Are you sure?',
      () => deleteTask(id),
      {icon: 'trash-can-outline', iconColor: Colors.danger, confirmLabel: 'Delete', destructive: true},
    );
  };

  const confirmSignOut = () => {
    dialog.confirm(
      'Sign Out',
      'Are you sure you want to sign out?',
      signOut,
      {icon: 'logout', iconColor: Colors.warning, confirmLabel: 'Sign Out'},
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>

      <TaskListHeader
        dayName={dayName}
        dayNum={dayNum}
        isAnonymous={!!user?.isAnonymous}
        initial={initial}
        onAvatarPress={confirmSignOut}
      />

      <SearchBar value={search} onChange={setSearch} />
      <FilterBar active={filter} onChange={setFilter} counts={counts} />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TaskItem
            task={item}
            onToggle={toggleTask}
            onDelete={confirmDelete}
            onPress={(t: Task) => navigation.navigate('TaskDetail', {task: t})}
          />
        )}
        ListEmptyComponent={
          <EmptyState message={search || filter !== 'all' ? 'No tasks match your filter.' : undefined} />
        }
        contentContainerStyle={filtered.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
      />

      <BottomBar
        onAdd={() => navigation.navigate('AddTask')}
        onSettings={() => navigation.navigate('Settings')}
      />

      <Dialog {...dialog.config} visible={dialog.visible} onDismiss={dialog.hide} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe:      {flex: 1, backgroundColor: Colors.background},
  centered:  {flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background},
  list:      {paddingBottom: 16, paddingTop: 4},
  emptyList: {flexGrow: 1, paddingBottom: 16},
});

export default TaskListScreen;
