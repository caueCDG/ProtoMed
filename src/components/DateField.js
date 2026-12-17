import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

// Formata um Date como "04/12/2026".
export function formatDate(date) {
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${d}/${m}/${date.getFullYear()}`;
}

// Campo de data com o seletor nativo do celular.
// value: Date ou null | onChange(date) | minimumDate / maximumDate: limites opcionais
export default function DateField({
  label,
  value,
  onChange,
  placeholder = 'Toque para escolher',
  minimumDate,
  maximumDate,
}) {
  const [showIOS, setShowIOS] = useState(false);

  // Data que o seletor mostra ao abrir: a escolhida ou hoje.
  const initial = value ?? new Date();

  function open() {
    if (Platform.OS === 'android') {
      // No Android o seletor abre como uma janela (diálogo), por isso a API imperativa.
      DateTimePickerAndroid.open({
        value: initial,
        mode: 'date',
        minimumDate,
        maximumDate,
        onValueChange: (_event, date) => date && onChange(date),
      });
    } else {
      // No iOS mostramos o calendário logo abaixo do campo; já salva o valor inicial.
      if (!value) onChange(initial);
      setShowIOS((prev) => !prev);
    }
  }

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <Pressable onPress={open} style={({ pressed }) => [styles.field, pressed && styles.pressed]}>
        <Text style={value ? styles.value : styles.placeholder}>
          {value ? formatDate(value) : placeholder}
        </Text>
        <Text style={styles.icon}>📅</Text>
      </Pressable>

      {Platform.OS === 'ios' && showIOS ? (
        <View style={styles.iosPicker}>
          <DateTimePicker
            value={initial}
            mode="date"
            display="inline"
            locale="pt-BR"
            themeVariant="light"
            minimumDate={minimumDate}
            maximumDate={maximumDate}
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
