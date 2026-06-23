import React from 'react';
import {
  Modal, View, Text, TouchableOpacity, StyleSheet, TouchableWithoutFeedback,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors} from '../constants/colors';

export interface DialogButton {
  label: string;
  onPress: () => void;
  style?: 'default' | 'destructive' | 'cancel';
}

interface Props {
  visible: boolean;
  title: string;
  message?: string;
  icon?: string;
  iconColor?: string;
  buttons: DialogButton[];
  onDismiss?: () => void;
}

const Dialog: React.FC<Props> = ({visible, title, message, icon, iconColor, buttons, onDismiss}) => (
  <Modal transparent animationType="fade" visible={visible} statusBarTranslucent onRequestClose={onDismiss}>
    <TouchableWithoutFeedback onPress={onDismiss}>
      <View style={styles.overlay}>
        <TouchableWithoutFeedback>
          <View style={styles.card}>

            {icon && (
              <View style={[styles.iconWrap, {backgroundColor: (iconColor ?? Colors.primary) + '22'}]}>
                <Icon name={icon} size={28} color={iconColor ?? Colors.primary} />
              </View>
            )}

            <Text style={styles.title}>{title}</Text>
            {message ? <Text style={styles.message}>{message}</Text> : null}

            <View style={styles.btnRow}>
              {buttons.map((btn, i) => (
                <TouchableOpacity
                  key={i}
                  style={[
                    styles.btn,
                    btn.style === 'destructive' && styles.btnDestructive,
                    btn.style === 'cancel'      && styles.btnCancel,
                    btn.style === 'default'     && styles.btnDefault,
                    buttons.length === 1        && styles.btnFull,
                  ]}
                  onPress={btn.onPress}
                  activeOpacity={0.8}>
                  <Text style={[
                    styles.btnText,
                    btn.style === 'destructive' && styles.btnTextDestructive,
                    btn.style === 'cancel'      && styles.btnTextCancel,
                    btn.style === 'default'     && styles.btnTextDefault,
                  ]}>
                    {btn.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

          </View>
        </TouchableWithoutFeedback>
      </View>
    </TouchableWithoutFeedback>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  card: {
    width: '100%',
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  iconWrap: {
    width: 60, height: 60, borderRadius: 30,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18, fontWeight: '800', color: Colors.white,
    textAlign: 'center', marginBottom: 8,
  },
  message: {
    fontSize: 14, color: Colors.textSecondary,
    textAlign: 'center', lineHeight: 21, marginBottom: 4,
  },
  btnRow: {
    flexDirection: 'row', gap: 10, marginTop: 24, width: '100%',
  },
  btn: {
    flex: 1, paddingVertical: 13, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  btnFull:        {flex: 1},
  btnCancel:      {backgroundColor: Colors.cardElevated},
  btnDefault:     {backgroundColor: Colors.primary},
  btnDestructive: {backgroundColor: Colors.danger},
  btnText:            {fontSize: 15, fontWeight: '700'},
  btnTextCancel:      {color: Colors.textSecondary},
  btnTextDefault:     {color: Colors.white},
  btnTextDestructive: {color: Colors.white},
});

export default Dialog;
