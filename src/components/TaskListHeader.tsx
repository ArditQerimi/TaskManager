import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors} from '../constants/colors';

interface Props {
  dayName: string;
  dayNum: number;
  isAnonymous: boolean;
  initial: string;
  onAvatarPress: () => void;
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const TaskListHeader: React.FC<Props> = ({dayName, dayNum, isAnonymous, initial, onAvatarPress}) => {
  const now = new Date();
  const month = MONTHS[now.getMonth()];

  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>Today's schedule</Text>
        <Text style={styles.date}>{dayName} {dayNum} {month}</Text>
      </View>
      <TouchableOpacity style={styles.avatar} onPress={onAvatarPress} activeOpacity={0.8}>
        {isAnonymous
          ? <Icon name="account" size={22} color={Colors.white} />
          : <Text style={styles.avatarText}>{initial}</Text>}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
  },
  title:      {fontSize: 22, fontWeight: '800', color: Colors.white},
  date:       {fontSize: 20, fontWeight: '800', color: Colors.primary, marginTop: 2},
  avatar:     {width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.cardElevated, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: Colors.primary},
  avatarText: {fontSize: 18, fontWeight: '700', color: Colors.white},
});

export default TaskListHeader;
