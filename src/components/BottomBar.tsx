import React from 'react';
import {View, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors} from '../constants/colors';

interface Props {
  onAdd: () => void;
  onSettings: () => void;
}

const BottomBar: React.FC<Props> = ({onAdd, onSettings}) => (
  <View style={styles.bar}>
    <TouchableOpacity style={styles.tab} activeOpacity={0.7}>
      <Icon name="home" size={26} color={Colors.white} />
      <View style={styles.activeDot} />
    </TouchableOpacity>

    <TouchableOpacity style={styles.fab} onPress={onAdd} activeOpacity={0.85}>
      <Icon name="plus" size={30} color={Colors.white} />
    </TouchableOpacity>

    <TouchableOpacity style={styles.tab} onPress={onSettings} activeOpacity={0.7}>
      <Icon name="cog" size={26} color={Colors.textMuted} />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: Colors.card,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  tab:       {alignItems: 'center', minWidth: 48},
  activeDot: {width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primary, marginTop: 4},
  fab: {
    width: 58, height: 58, borderRadius: 29,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.5, shadowRadius: 14, elevation: 10,
    marginBottom: 12,
  },
});

export default BottomBar;
