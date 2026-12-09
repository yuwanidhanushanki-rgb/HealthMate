// SummaryCard.js - reusable card used on the Dashboard (one for steps, calories, water).
// Props: icon name, label, value, unit and colour.

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Text } from 'react-native-paper';
import { colors } from '../theme/theme';

export default function SummaryCard({ icon, label, value, unit, color }) {
  return (
    <Card mode="elevated" style={[styles.card, { borderLeftColor: color }]}>
      <Card.Content style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: color }]}>
          <Ionicons name={icon} size={26} color="#FFFFFF" />
        </View>
        <View style={styles.textBox}>
          <Text variant="labelLarge" style={styles.label}>{label}</Text>
          <Text variant="headlineSmall" style={[styles.value, { color }]}>
            {Number(value).toLocaleString()} <Text variant="bodyMedium" style={styles.unit}>{unit}</Text>
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderLeftWidth: 6,
    marginBottom: 14,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  textBox: { flex: 1 },
  label: { color: colors.subText },
  value: { fontWeight: 'bold' },
  unit: { color: colors.subText },
});
