import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function SearchBar() {
  return (
    <View style={styles.box}>
      <TextInput 
        style={styles.input} 
        placeholder="Search for your style..." 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { paddingHorizontal: 25, marginVertical: 10 },
  input: {
    backgroundColor: '#f1f1f1',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16
  }
});