// RecordItem.js - reusable row for the Records list.
// Shows the date and the three values, with edit and delete buttons.

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, IconButton, Text } from 'react-native-paper';
import { colors } from '../theme/theme';
import { displayDate } from '../utils/dateUtils';

export default function RecordItem({ record, onEdit, onDelete }) {
  return (
    <Card mode="elevated" style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <Text variant="titleMedium" style={styles.date}>{displayDate(record.date)}</Text>
          <View style={styles.buttons}>
            <IconButton
              icon="pencil-outline"
              accessibilityLabel="Edit health record"
              onPress={onEdit}
              size={22}
            />
            <IconButton
              icon="delete-outline"
              accessibilityLabel="Delete health record"
              onPress={onDelete}
              iconColor={colors.error}
              size={22}
            />
          </View>
        </View>

        <View style={styles.valuesRow}>
          <View style={styles.valueBox}>
            <Ionicons name="walk" size={20} color={colors.steps} />
            <Text variant="bodyMedium" style={styles.valueText}>{record.steps.toLocaleString()} steps</Text>
          </View>
          <View style={styles.valueBox}>
            <Ionicons name="flame" size={20} color={colors.calories} />
            <Text variant="bodyMedium" style={styles.valueText}>{record.calories} kcal</Text>
          </View>
          <View style={styles.valueBox}>
            <Ionicons name="water" size={20} color={colors.water} />
            <Text variant="bodyMedium" style={styles.valueText}>{record.water} ml</Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  date: { color: colors.text },
  buttons: { flexDirection: 'row' },
  valuesRow: { flexDirection: 'row', justifyContent: 'space-between' },
  valueBox: { flexDirection: 'row', alignItems: 'center' },
  valueText: { marginLeft: 5, color: colors.text },
});
