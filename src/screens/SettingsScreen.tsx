import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ScrollView, Switch} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../App';
import {useAuth} from '../hooks/AuthContext';
import {useDialog} from '../hooks/useDialog';
import Dialog from '../components/Dialog';
import ProfileCard from '../components/ProfileCard';
import {Colors} from '../constants/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

const SettingsScreen: React.FC<Props> = ({navigation}) => {
  const {user, signOut} = useAuth();
  const dialog = useDialog();
  const [notifications] = React.useState(false);
  const [darkMode] = React.useState(false);

  const confirmSignOut = () => {
    dialog.confirm(
      'Sign Out',
      'Are you sure you want to sign out?',
      signOut,
      {icon: 'logout', iconColor: Colors.warning, confirmLabel: 'Sign Out'},
    );
  };

  const displayName = user?.isAnonymous
    ? 'Guest User'
    : user?.displayName ?? user?.email ?? 'User';

  const email = user?.isAnonymous ? 'Anonymous account' : user?.email ?? '';

  const initial = user?.isAnonymous
    ? '?'
    : (user?.displayName?.[0] ?? user?.email?.[0] ?? '?').toUpperCase();

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        <ProfileCard
          displayName={displayName}
          email={email}
          initial={initial}
          isAnonymous={!!user?.isAnonymous}
        />

        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.group}>
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.75}
            onPress={() => dialog.alert('Coming Soon', 'Push notifications will be available in a future update.', 'bell-outline', '#7c3aed')}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIcon, {backgroundColor: '#7c3aed22'}]}>
                <Icon name="bell-outline" size={20} color="#7c3aed" />
              </View>
              <Text style={styles.rowLabel}>Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={() => dialog.alert('Coming Soon', 'Push notifications will be available in a future update.', 'bell-outline', '#7c3aed')}
              trackColor={{false: Colors.cardElevated, true: Colors.primary}}
              thumbColor={Colors.white}
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.75}
            onPress={() => dialog.alert('Coming Soon', 'Theme customization will be available in a future update.', 'weather-night', '#1aac8e')}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIcon, {backgroundColor: '#1aac8e22'}]}>
                <Icon name="weather-night" size={20} color="#1aac8e" />
              </View>
              <Text style={styles.rowLabel}>Dark Mode</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={() => dialog.alert('Coming Soon', 'Theme customization will be available in a future update.', 'weather-night', '#1aac8e')}
              trackColor={{false: Colors.cardElevated, true: Colors.primary}}
              thumbColor={Colors.white}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>App</Text>
        <View style={styles.group}>
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.75}
            onPress={() => dialog.alert('Coming Soon', 'Task categories management will be available in a future update.', 'shape-outline', Colors.primary)}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIcon, {backgroundColor: '#f5a62322'}]}>
                <Icon name="shape-outline" size={20} color="#f5a623" />
              </View>
              <Text style={styles.rowLabel}>Categories</Text>
            </View>
            <Icon name="chevron-right" size={20} color={Colors.textMuted} />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.75}
            onPress={() => dialog.alert('Coming Soon', 'Data export will be available in a future update.', 'export-variant', Colors.primary)}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIcon, {backgroundColor: '#26c6da22'}]}>
                <Icon name="export-variant" size={20} color="#26c6da" />
              </View>
              <Text style={styles.rowLabel}>Export Data</Text>
            </View>
            <Icon name="chevron-right" size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.group}>
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.75}
            onPress={() => dialog.alert('TaskManager', 'Version 1.0.0\nBuilt with React Native & Firebase.', 'information-outline', Colors.primary)}>
            <View style={styles.rowLeft}>
              <View style={[styles.rowIcon, {backgroundColor: Colors.primary + '22'}]}>
                <Icon name="information-outline" size={20} color={Colors.primary} />
              </View>
              <Text style={styles.rowLabel}>Version</Text>
            </View>
            <Text style={styles.rowValue}>1.0.0</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.signOutBtn} onPress={confirmSignOut} activeOpacity={0.85}>
          <Icon name="logout" size={20} color={Colors.danger} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

      </ScrollView>

      <Dialog {...dialog.config} visible={dialog.visible} onDismiss={dialog.hide} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe:    {flex: 1, backgroundColor: Colors.background},
  content: {padding: 20, paddingBottom: 48},

  sectionTitle: {fontSize: 12, fontWeight: '700', color: Colors.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10, marginLeft: 4},

  group: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 24,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowLeft:  {flexDirection: 'row', alignItems: 'center', gap: 12},
  rowIcon:  {width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center'},
  rowLabel: {fontSize: 15, fontWeight: '500', color: Colors.white},
  rowValue: {fontSize: 14, color: Colors.textSecondary},
  divider:  {height: 1, backgroundColor: Colors.border, marginLeft: 64},

  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.card,
    borderRadius: 16,
    paddingVertical: 16,
    borderWidth: 1.5,
    borderColor: Colors.danger,
    marginTop: 8,
  },
  signOutText: {fontSize: 16, fontWeight: '700', color: Colors.danger},
});

export default SettingsScreen;
