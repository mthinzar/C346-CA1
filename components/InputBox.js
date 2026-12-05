import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

const InputBox = ({ label, value, onChangeText }) => {
  return (
    <View>
      <Text style={styles.label}>
        {label}
      </Text>
      <TextInput style={styles.input} value={value} onChangeText={onChangeText} />
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#BDBDBD',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
});

export default InputBox;
