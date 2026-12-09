// AddEditRecordScreen.js - VIEW. One form used for BOTH adding and editing.
// If a "record" is passed in route.params we are editing, otherwise we are adding.
// The values are validated before they are saved.

import React, { useRef, useState } from 'react';
import {
  ScrollView, Alert, StyleSheet,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Button, Text, TextInput } from 'react-native-paper';
import { useHealthStore } from '../store/useHealthStore';
import { validateRecord } from '../utils/validation';
import { createHealthRecord } from '../models/HealthRecord';
import { colors } from '../theme/theme';
import { displayDate, formatDate, getTodayString, parseDate } from '../utils/dateUtils';

export default function AddEditRecordScreen({ navigation, route }) {
  const existingRecord = route.params?.record; // undefined when adding
  const isEditing = existingRecord !== undefined;

  const addRecord = useHealthStore((state) => state.addRecord);
  const editRecord = useHealthStore((state) => state.editRecord);

  // Form values (kept as text because they come from TextInputs)
  const [date, setDate] = useState(isEditing ? existingRecord.date : getTodayString());
  const [steps, setSteps] = useState(isEditing ? String(existingRecord.steps) : '');
  const [calories, setCalories] = useState(isEditing ? String(existingRecord.calories) : '');
  const [water, setWater] = useState(isEditing ? String(existingRecord.water) : '');
  const [errors, setErrors] = useState({});
  const [showPicker, setShowPicker] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const savingRef = useRef(false);

  function updateField(field, setValue, value) {
    setValue(value);
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function onDateChosen(event, selectedDate) {
    setShowPicker(false);
    if (event.type === 'set' && selectedDate) {
      updateField('date', setDate, formatDate(selectedDate));
    }
  }

  async function handleSave() {
    if (savingRef.current) return;

    // 1. Validate
    const foundErrors = validateRecord({ date, steps, calories, water });
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      return; // stop - show the errors on screen
    }

    savingRef.current = true;
    setIsSaving(true);
    try {
      const record = createHealthRecord({
        id: isEditing ? existingRecord.id : null,
        date, steps, calories, water,
      });

      const success = isEditing ? await editRecord(record) : await addRecord(record);
      if (success) {
        Alert.alert('Saved', isEditing ? 'Record updated.' : 'Record added.', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      } else {
        Alert.alert('Error', 'Something went wrong while saving. Please try again.');
      }
    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Date */}
      <Text variant="titleSmall" style={styles.label}>Date</Text>
      <Button
        mode="outlined"
        icon="calendar"
        style={styles.dateButton}
        contentStyle={styles.dateButtonContent}
        onPress={() => setShowPicker(true)}
      >
        {displayDate(date)}
      </Button>
      {errors.date ? <Text variant="bodySmall" style={styles.error}>{errors.date}</Text> : null}
      {showPicker ? (
        <DateTimePicker
          value={parseDate(date)}
          mode="date"
          maximumDate={new Date()}
          onChange={onDateChosen}
        />
      ) : null}

      {/* Steps */}
      <Text variant="titleSmall" style={styles.label}>Steps walked</Text>
      <TextInput
        mode="outlined"
        value={steps}
        onChangeText={(value) => updateField('steps', setSteps, value)}
        keyboardType="numeric"
        placeholder="e.g. 7850"
        left={<TextInput.Icon icon="walk" color={colors.steps} />}
        error={Boolean(errors.steps)}
      />
      {errors.steps ? <Text variant="bodySmall" style={styles.error}>{errors.steps}</Text> : null}

      {/* Calories */}
      <Text variant="titleSmall" style={styles.label}>Calories burned (kcal)</Text>
      <TextInput
        mode="outlined"
        value={calories}
        onChangeText={(value) => updateField('calories', setCalories, value)}
        keyboardType="numeric"
        placeholder="e.g. 420"
        left={<TextInput.Icon icon="fire" color={colors.calories} />}
        error={Boolean(errors.calories)}
      />
      {errors.calories ? <Text variant="bodySmall" style={styles.error}>{errors.calories}</Text> : null}

      {/* Water */}
      <Text variant="titleSmall" style={styles.label}>Water intake (ml)</Text>
      <TextInput
        mode="outlined"
        value={water}
        onChangeText={(value) => updateField('water', setWater, value)}
        keyboardType="numeric"
        placeholder="e.g. 2000"
        left={<TextInput.Icon icon="water" color={colors.water} />}
        error={Boolean(errors.water)}
      />
      {errors.water ? <Text variant="bodySmall" style={styles.error}>{errors.water}</Text> : null}

      {/* Save button */}
      <Button
        mode="contained"
        icon={isEditing ? 'content-save-edit' : 'content-save'}
        style={styles.saveButton}
        contentStyle={styles.saveButtonContent}
        loading={isSaving}
        disabled={isSaving}
        onPress={handleSave}
      >
        {isEditing ? 'Update record' : 'Save record'}
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },
  label: { color: colors.text, marginTop: 16, marginBottom: 6 },
  dateButton: { borderRadius: 10 },
  dateButtonContent: { minHeight: 48 },
  error: { color: colors.error, marginTop: 4 },
  saveButton: { borderRadius: 10, marginTop: 28 },
  saveButtonContent: { minHeight: 48 },
});
