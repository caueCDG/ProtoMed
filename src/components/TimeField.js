import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

// Formata um Date como "08:30".
export function formatTime(date) {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

// Campo de horário com o seletor nativo do celular.
// value: Date ou null | onChange(date) | defaultHour: hora sugerida ao abrir pela primeira vez
export default function TimeField({ label, value, onChange, placeholder = 'Toque para escolher', defaultHour = 8 }) {
  const [showIOS, setShowIOS] = useState(false);

  // Horário que o seletor mostra ao abrir.
  const initial = value ?? (() => {
    const d = new Date();
    d.setHours(defaultHour, 0, 0, 0);
    return d;
  })();

  function open() {
    if (Platform.OS === 'android') {
      // No Android o seletor abre como uma janela (diálogo), por isso a API imperativa.
      DateTimePickerAndroid.open({
        value: initial,
        mode: 'time',
        is24Hour: true,
        onValueChange: (_event, date) => date && onChange(date),
      });
    } else {
      // No iOS mostramos o seletor logo abaixo do campo; já salva o valor inicial.
      if (!value) onChange(initial);
      setShowIOS((prev) => !prev);
    }
  }

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <Pressable onPress={open} style={({ pressed }) => [styles.field, pressed && styles.pressed]}>
        <Text style={value ? styles.value : styles.placeholder}>
          {value ? formatTime(value) : placeholder}
        </Text>
        <Text style={styles.icon}>🕒</Text>
      </Pressable>

      {Platform.OS === 'ios' && showIOS ? (
        <View style={styles.iosPicker}>
          <DateTimePicker
            value={initial}
            mode="time"
            display="spinner"
            themeVariant="light"
            onValueChange={(_event, date) => date && onChange(date)}
          />
          <Pressable onPress={() => setShowIOS(false)} style={styles.okButton}>
            <Text style={styles.okText}>OK</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  value: {
    fontSize: 16,
    color: colors.text,
  },
  placeholder: {
    fontSize: 16,
    color: colors.textMuted,
  },
  icon: {
    fontSize: 16,
  },
  iosPicker: {
    marginTop: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  okButton: {
    alignSelf: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  okText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});
