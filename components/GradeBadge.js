import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { gradePoints } from '../Data.js';

const GradeBadge = ({ grade }) => {
  const point = gradePoints[grade];

  let color = '#C62828';
  if (point >= 3.5) {
    color = '#2E7D32';
  } else if (point >= 2.0) {
    color = '#EF6C00';
  }

  return (
    <View style={styles.outer}>
      <View style={styles.inner}>
        <Text style={[styles.text, { color: color }]}>
          {grade}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outer: {
    backgroundColor: '#E5E5EA',
    borderRadius: 8,
    padding: 3,
  },
  inner: {
    width: 40,
    paddingVertical: 4,
    backgroundColor: 'white',
    borderRadius: 6,
    alignItems: 'center',
  },
  text: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default GradeBadge;
