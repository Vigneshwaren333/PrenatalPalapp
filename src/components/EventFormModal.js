import { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { Controller, useForm } from 'react-hook-form';
import { palette, categoryColors } from '../theme/colors';

const TYPE_OPTIONS = ['Appointment', 'Scan', 'Personal'];

const formatDate = (date) => date.toISOString().split('T')[0];
const formatTime = (date) => date.toTimeString().slice(0, 5);

const EventFormModal = ({ visible, onClose, onSubmit, defaultDate, initialValues }) => {
  const { control, handleSubmit, reset, watch } = useForm({
    defaultValues: {
      title: '',
      date: defaultDate || formatDate(new Date()),
      time: '10:00',
      type: 'Appointment',
      notes: '',
      reminderMinutes: 30,
      ...initialValues,
    },
  });

  const [pickerMode, setPickerMode] = useState(null);

  const dateValue = watch('date');
  const timeValue = watch('time');

  useEffect(() => {
    if (visible) {
      reset({
        title: initialValues?.title || '',
        date: initialValues?.date || defaultDate || formatDate(new Date()),
        time: initialValues?.time || '10:00',
        type: initialValues?.type || 'Appointment',
        notes: initialValues?.notes || '',
        reminderMinutes: initialValues?.reminderMinutes ?? 30,
      });
    }
  }, [visible, reset, initialValues, defaultDate]);

  const handleDateConfirm = (selectedDate) => {
    if (pickerMode === 'date') {
      reset((current) => ({ ...current, date: formatDate(selectedDate) }));
    } else if (pickerMode === 'time') {
      reset((current) => ({ ...current, time: formatTime(selectedDate) }));
    }
    setPickerMode(null);
  };

  const parsedDate = useMemo(() => new Date(`${dateValue}T${timeValue}:00`), [dateValue, timeValue]);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Add to calendar</Text>
            <Pressable onPress={onClose} accessibilityLabel="Close sheet">
              <Text style={styles.close}>Close</Text>
            </Pressable>
          </View>

          <Controller
            name="title"
            control={control}
            rules={{ required: true }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Title"
                value={value}
                onChangeText={onChange}
                style={styles.input}
                accessibilityLabel="Event title"
              />
            )}
          />

          <Controller
            name="type"
            control={control}
            render={({ field: { onChange, value } }) => (
              <View style={styles.typeRow}>
                {TYPE_OPTIONS.map((option) => {
                  const active = option === value;
                  return (
                    <TouchableOpacity
                      key={option}
                      style={[styles.typeChip, active && { backgroundColor: categoryColors[option], borderColor: categoryColors[option] }]}
                      onPress={() => onChange(option)}
                    >
                      <Text style={[styles.typeLabel, active && { color: '#0f172a', fontWeight: '700' }]}>{option}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          />

          <View style={styles.row}>
            <Controller
              name="date"
              control={control}
              render={({ field: { value, onChange } }) => (
                <TouchableOpacity style={styles.pill} onPress={() => setPickerMode('date')} accessibilityLabel="Pick date">
                  <Text style={styles.pillLabel}>Date</Text>
                  <Text style={styles.pillValue}>{value}</Text>
                </TouchableOpacity>
              )}
            />
            <Controller
              name="time"
              control={control}
              render={({ field: { value, onChange } }) => (
                <TouchableOpacity style={styles.pill} onPress={() => setPickerMode('time')} accessibilityLabel="Pick time">
                  <Text style={styles.pillLabel}>Time</Text>
                  <Text style={styles.pillValue}>{value}</Text>
                </TouchableOpacity>
              )}
            />
          </View>


          <Controller
            name="notes"
            control={control}
            render={({ field: { value, onChange } }) => (
              <TextInput
                placeholder="Notes, questions, prep..."
                value={value}
                onChangeText={onChange}
                style={[styles.input, styles.multiline]}
                multiline
                numberOfLines={3}
              />
            )}
          />

          <TouchableOpacity style={styles.cta} onPress={handleSubmit(onSubmit)} accessibilityLabel="Save event">
            <Text style={styles.ctaText}>Save event</Text>
          </TouchableOpacity>
        </View>
      </View>

      <DateTimePickerModal
        isVisible={!!pickerMode}
        mode={pickerMode === 'time' ? 'time' : 'date'}
        onConfirm={handleDateConfirm}
        onCancel={() => setPickerMode(null)}
        date={parsedDate}
      />
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: palette.text,
  },
  close: {
    color: palette.subtext,
  },
  input: {
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 12,
    padding: 12,
    backgroundColor: palette.cream,
  },
  multiline: {
    height: 80,
    textAlignVertical: 'top',
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  typeChip: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: palette.cream,
    borderWidth: 1,
    borderColor: palette.border,
  },
  typeLabel: {
    color: palette.text,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  pill: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: palette.border,
    padding: 12,
    backgroundColor: palette.cream,
  },
  pillLabel: {
    color: palette.subtext,
    fontSize: 13,
  },
  pillValue: {
    color: palette.text,
    fontWeight: '700',
    fontSize: 15,
    marginTop: 4,
  },
  suffix: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    color: palette.subtext,
  },
  cta: {
    backgroundColor: palette.primary,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default EventFormModal;

