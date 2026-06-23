import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors} from '../constants/colors';

interface Props {
  displayName: string;
  email: string;
  initial: string;
  isAnonymous: boolean;
}

const ProfileCard: React.FC<Props> = ({displayName, email, initial, isAnonymous}) => (
  <View style={styles.card}>
    <View style={styles.avatar}>
      {isAnonymous
        ? <Icon name="account" size={32} color={Colors.white} />
        : <Text style={styles.avatarText}>{initial}</Text>}
    </View>
    <View style={styles.info}>
      <Text style={styles.name}>{displayName}</Text>
      {email ? <Text style={styles.email}>{email}</Text> : null}
    </View>
    <View style={[styles.badge, isAnonymous ? styles.badgeGuest : styles.badgeMember]}>
      <Text style={styles.badgeText}>{isAnonymous ? 'Guest' : 'Member'}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  avatar:      {width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 14},
  avatarText:  {fontSize: 22, fontWeight: '800', color: Colors.white},
  info:        {flex: 1},
  name:        {fontSize: 16, fontWeight: '700', color: Colors.white},
  email:       {fontSize: 12, color: Colors.textSecondary, marginTop: 2},
  badge:       {paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10},
  badgeGuest:  {backgroundColor: Colors.cardElevated},
  badgeMember: {backgroundColor: Colors.primary + '33'},
  badgeText:   {fontSize: 11, fontWeight: '700', color: Colors.primary},
});

export default ProfileCard;
