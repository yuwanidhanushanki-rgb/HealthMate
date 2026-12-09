// RecordListScreen.js - VIEW. Shows all past records and lets the user
// search by date, edit a record or delete a record.

import React, { useState } from 'react';
import { View, FlatList, Alert, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ActivityIndicator, Button, FAB, IconButton, Text } from 'react-native-paper';
import RecordItem from '../components/RecordItem';
import { useHealthStore } from '../store/useHealthStore';
import { colors } from '../theme/theme';
import { displayDate, formatDate, parseDate } from '../utils/dateUtils';

export default function RecordListScreen({ navigation }) {
  const records = useHealthStore((state) => state.records);
  const searchDate = useHealthStore((state) => state.searchDate);
  const error = useHealthStore((state) => state.error);
  const loading = useHealthStore((state) => state.loading);
  const loadData = useHealthStore((state) => state.loadData);
  const setSearchDate = useHealthStore((state) => state.setSearchDate);
  const removeRecord = useHealthStore((state) => state.removeRecord);

  const [showPicker, setShowPicker] = useState(false);

  // Called when the user picks (or cancels) a date in the date picker
  function onDateChosen(event, selectedDate) {
    setShowPicker(false);
    if (event.type === 'set' && selectedDate) {
      setSearchDate(formatDate(selectedDate)); // filter the list by this date
    }
  }

  // Ask before deleting
  function confirmDelete(record) {
    Alert.alert(
      'Delete record',
      `Delete the record for ${displayDate(record.date)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => removeRecord(record.id) },
      ]
    );
  }

  return (
    <View style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchRow}>
        <Button
          mode="contained"
          icon="calendar"
          style={styles.searchButton}
          contentStyle={styles.searchButtonContent}
          onPress={() => setShowPicker(true)}
        >
          {searchDate ? displayDate(searchDate) : 'Search by date'}
        </Button>

        {searchDate ? (
          <IconButton
            icon="close-circle"
            accessibilityLabel="Clear date filter"
            onPress={() => setSearchDate(null)}
            iconColor={colors.primary}
          />
        ) : null}
      </View>

      {showPicker ? (
        <DateTimePicker
          value={searchDate ? parseDate(searchDate) : new Date()}
          mode="date"
          maximumDate={new Date()}
          onChange={onDateChosen}
        />
      ) : null}

      {loading ? <ActivityIndicator style={styles.loading} /> : null}
      {error ? (
        <View style={styles.errorRow}>
          <Text variant="bodyMedium" style={styles.error}>{error}</Text>
          <Button mode="text" onPress={loadData} disabled={loading}>Retry</Button>
        </View>
      ) : null}

      {/* List of records */}
      <FlatList
        data={records}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <RecordItem
            record={item}
            onEdit={() => navigation.navigate('AddEditRecord', { record: item })}
            onDelete={() => confirmDelete(item)}
          />
        )}
        ListEmptyComponent={
          <Text variant="bodyLarge" style={styles.emptyText}>
            {searchDate ? 'No records found for this date.' : 'No records yet. Tap + to add one.'}
          </Text>
        }
      />

      {/* Add button */}
      <FAB
        icon="plus"
        accessibilityLabel="Add health record"
        style={styles.fab}
        onPress={() => navigation.navigate('AddEditRecord')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchRow: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  searchButton: {
    flex: 1,
    borderRadius: 10,
  },
  searchButtonContent: { minHeight: 48 },
  error: { color: colors.error, paddingHorizontal: 14 },
  errorRow: { paddingHorizontal: 14 },
  loading: { marginVertical: 8 },
  listContent: { padding: 14, paddingBottom: 90 },
  emptyText: { textAlign: 'center', color: colors.subText, marginTop: 40, fontSize: 16 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
  },
});
