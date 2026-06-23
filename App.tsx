import React from 'react';
import {StatusBar, View, ActivityIndicator} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AuthProvider, useAuth} from './src/hooks/AuthContext';
import {TaskProvider} from './src/hooks/TaskContext';
import LoginScreen from './src/screens/LoginScreen';
import TaskListScreen from './src/screens/TaskListScreen';
import AddTaskScreen from './src/screens/AddTaskScreen';
import TaskDetailScreen from './src/screens/TaskDetailScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import {Task} from './src/types/Task';
import {Colors} from './src/constants/colors';

export type AuthStackParamList = {
  Login: undefined;
};

export type RootStackParamList = {
  TaskList: undefined;
  AddTask: {task?: Task} | undefined;
  TaskDetail: {task: Task};
  Settings: undefined;
};

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const RootStack = createNativeStackNavigator<RootStackParamList>();

const NAV_OPTS = {
  headerStyle: {backgroundColor: Colors.background},
  headerTintColor: Colors.white,
  headerTitleStyle: {fontWeight: '700' as const, fontSize: 18, color: Colors.white},
  headerShadowVisible: false,
  contentStyle: {backgroundColor: Colors.background},
  animation: 'slide_from_right' as const,
};

const AuthNavigator = () => (
  <AuthStack.Navigator screenOptions={{...NAV_OPTS, headerShown: false}}>
    <AuthStack.Screen name="Login" component={LoginScreen} />
  </AuthStack.Navigator>
);

const AppNavigator = () => (
  <TaskProvider>
    <RootStack.Navigator screenOptions={NAV_OPTS}>
      <RootStack.Screen name="TaskList" component={TaskListScreen} options={{headerShown: false}} />
      <RootStack.Screen name="AddTask" component={AddTaskScreen} options={{headerShown: false}} />
      <RootStack.Screen name="Settings" component={SettingsScreen} options={{title: 'Settings'}} />
      <RootStack.Screen
        name="TaskDetail"
        component={TaskDetailScreen}
        options={{
          title: 'Task Details',
          headerLeft: ({canGoBack}) => canGoBack ? undefined : undefined,
        }}
      />
    </RootStack.Navigator>
  </TaskProvider>
);

const RootNavigator = () => {
  const {user, loading} = useAuth();

  if (loading) {
    return (
      <View style={{flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center'}}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return user ? <AppNavigator /> : <AuthNavigator />;
};

const App = () => (
  <SafeAreaProvider>
    <AuthProvider>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  </SafeAreaProvider>
);

export default App;
