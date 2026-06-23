import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAuth} from '../hooks/AuthContext';
import {useDialog} from '../hooks/useDialog';
import Dialog from '../components/Dialog';
import {Colors} from '../constants/colors';

const {width} = Dimensions.get('window');

const LoginScreen: React.FC = () => {
  const {signInWithGoogle, signInAsGuest} = useAuth();
  const dialog = useDialog();
  const [googleLoading, setGoogleLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
    } catch (e: any) {
      dialog.alert('Google Sign-In Failed', e?.message ?? 'Something went wrong.', 'google', '#4285f4');
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleGuest = async () => {
    setGuestLoading(true);
    try {
      await signInAsGuest();
    } catch (e: any) {
      dialog.alert('Sign-In Failed', e?.message ?? 'Something went wrong.', 'account-outline', Colors.textSecondary);
    } finally {
      setGuestLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        <View style={styles.illustrationArea}>
          <View style={[styles.dot, {top: 8,  left: width * 0.04, width: 10, height: 10, opacity: 1}]} />
          <View style={[styles.dot, {top: 54, right: width * 0.06, width: 7, height: 7, opacity: 0.5}]} />
          <View style={[styles.dot, {bottom: 24, left: width * 0.1, width: 8, height: 8, opacity: 0.7}]} />
          <View style={[styles.dot, {bottom: 44, right: width * 0.12, width: 5, height: 5, opacity: 0.4}]} />

          <View style={styles.circleBackground} />

          <View style={styles.clipboard}>
            <View style={styles.clip} />

            <View style={styles.taskRow}>
              <View style={styles.checkDone}>
                <Icon name="check" size={10} color="#fff" />
              </View>
              <View style={[styles.taskLine, {width: '72%'}]} />
            </View>

            <View style={styles.taskRow}>
              <View style={styles.checkEmpty} />
              <View style={[styles.taskLine, {width: '58%'}]} />
            </View>
            <View style={styles.taskRow}>
              <View style={styles.checkEmpty} />
              <View style={[styles.taskLine, {width: '78%'}]} />
            </View>
            <View style={styles.taskRow}>
              <View style={styles.checkEmpty} />
              <View style={[styles.taskLine, {width: '50%'}]} />
            </View>
          </View>

          <View style={styles.accent}>
            <Icon name="timer-sand" size={24} color="#fff" />
          </View>
        </View>

        <Text style={styles.title}>Organize your works</Text>
        <Text style={styles.subtitle}>
          Let's organize your works with priority{'\n'}and do everything without stress.
        </Text>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.btn}
            onPress={handleGoogle}
            activeOpacity={0.8}
            disabled={googleLoading}>
            <View style={[styles.iconWrap, {backgroundColor: '#fff'}]}>
              {googleLoading
                ? <ActivityIndicator color={Colors.primary} size={18} />
                : <Icon name="google" size={20} color="#4285f4" />}
            </View>
            <Text style={styles.btnLabel}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.btnGuest]}
            onPress={handleGuest}
            activeOpacity={0.8}
            disabled={guestLoading}>
            <View style={[styles.iconWrap, {backgroundColor: Colors.cardElevated}]}>
              {guestLoading
                ? <ActivityIndicator color={Colors.textSecondary} size={18} />
                : <Icon name="account-outline" size={22} color={Colors.textSecondary} />}
            </View>
            <Text style={[styles.btnLabel, styles.guestLabel]}>Continue as Guest</Text>
          </TouchableOpacity>
        </View>

        <Dialog {...dialog.config} visible={dialog.visible} onDismiss={dialog.hide} />

        <Text style={styles.terms}>
          By continuing, you agree to our{' '}
          <Text style={styles.termsLink}>Terms</Text>
          {' & '}
          <Text style={styles.termsLink}>Privacy Policy</Text>
        </Text>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe:      {flex: 1, backgroundColor: Colors.background},
  container: {flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28},
  illustrationArea: {
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  dot: {
    position: 'absolute',
    borderRadius: 99,
    backgroundColor: Colors.primary,
  },
  circleBackground: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#1e1e3a',
  },
  clipboard: {
    width: 138,
    height: 168,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    paddingTop: 26,
    elevation: 12,
    shadowColor: Colors.primary,
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.35,
    shadowRadius: 20,
  },
  clip: {
    position: 'absolute',
    top: -16,
    alignSelf: 'center',
    width: 38,
    height: 30,
    backgroundColor: Colors.primary,
    borderRadius: 7,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  taskRow:    {flexDirection: 'row', alignItems: 'center', marginBottom: 13, gap: 8},
  checkDone:  {width: 16, height: 16, borderRadius: 3, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', flexShrink: 0},
  checkEmpty: {width: 16, height: 16, borderRadius: 3, borderWidth: 1.5, borderColor: '#ccc', flexShrink: 0},
  taskLine:   {height: 3, backgroundColor: '#e8e8e8', borderRadius: 2},
  accent: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 52,
    height: 52,
    borderRadius: 13,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{rotate: '-15deg'}],
    elevation: 8,
    shadowColor: Colors.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
  },
  buttons:    {width: '100%', gap: 14},
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  btnGuest:   {borderStyle: 'dashed'},
  iconWrap:   {width: 36, height: 36, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 16},
  btnLabel:   {fontSize: 15, fontWeight: '600', color: Colors.white},
  guestLabel: {color: Colors.textSecondary},
  terms:      {fontSize: 12, color: Colors.textMuted, textAlign: 'center', marginTop: 28, lineHeight: 18},
  termsLink:  {color: Colors.primaryLight},
});

export default LoginScreen;
