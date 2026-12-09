// DashboardScreen.js - VIEW. Shows today's summary (steps, calories, water).
// The numbers come from the store (todayTotals), which gets them from SQLite.

import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { ActivityIndicator, Button, Text } from 'react-native-paper';
import SummaryCard from '../components/SummaryCard';
import { useHealthStore } from '../store/useHealthStore';
import { colors } from '../theme/theme';
import { displayDate, getTodayString } from '../utils/dateUtils';

export default function DashboardScreen({ navigation }) {
  const todayTotals = useHealthStore((state) => state.todayTotals);
  const error = useHealthStore((state) => state.error);
  const loading = useHealthStore((state) => state.loading);
  const loadData = useHealthStore((state) => state.loadData);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text variant="headlineMedium" style={styles.title}>Today</Text>
      <Text variant="bodyLarge" style={styles.date}>{displayDate(getTodayString())}</Text>

      {loading ? <ActivityIndicator style={styles.loading} /> : null}
      {error ? (
        <>
          <Text variant="bodyMedium" style={styles.error}>{error}</Text>
          <Button mode="text" onPress={loadData} disabled={loading}>Retry</Button>
        </>
      ) : null}

      <SummaryCard
        icon="walk"
        label="Steps"
        value={todayTotals.steps}
        unit="steps"
        color={colors.steps}
      />
      <SummaryCard
        icon="flame"
        label="Calories burned"
        value={todayTotals.calories}
        unit="kcal"
        color={colors.calories}
      />
      <SummaryCard
        icon="water"
        label="Water intake"
        value={todayTotals.water}
        unit="ml"
        color={colors.water}
      />

      <Button
        mode="contained"
        icon="plus-circle"
        contentStyle={styles.addButtonContent}
        style={styles.addButton}
        onPress={() => navigation.navigate('AddEditRecord')}
      >
        Add a record
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },
  title: { color: colors.text },
  date: { color: colors.subText, marginBottom: 20 },
  error: { color: colors.error, marginBottom: 10 },
  loading: { marginVertical: 12 },
  addButton: { borderRadius: 10, marginTop: 10 },
  addButtonContent: { minHeight: 48 },
});
