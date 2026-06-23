import React from 'react';
import {View, TextInput, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Colors} from '../constants/colors';

interface Props {
  value: string;
  onChange: (text: string) => void;
}

const SearchBar: React.FC<Props> = ({value, onChange}) => (
  <View style={styles.wrapper}>
    <Icon name="magnify" size={20} color={Colors.textMuted} style={styles.icon} />
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChange}
      placeholder="Search tasks..."
      placeholderTextColor={Colors.placeholder}
      returnKeyType="search"
    />
    {value.length > 0 && (
      <TouchableOpacity onPress={() => onChange('')} hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>
        <Icon name="close-circle" size={18} color={Colors.textMuted} />
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    height: 46,
  },
  icon:  {marginRight: 10},
  input: {flex: 1, fontSize: 15, color: Colors.white, padding: 0},
});

export default SearchBar;
