import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

// Versão para o SITE do TimeField. O Expo usa este arquivo automaticamente na web
// (extensão .web.js) e o TimeField.js no celular. A interface (props) é a mesma.
// Aqui usamos o seletor de horário do próprio navegador: <input type="time">.

export function formatTime(date) {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

export default function TimeField({ label, value, onChange }) {
  function handleChange(event) {
    const text = event.target.value; // "HH:MM" ou "" quando apagado
    if (!text) return;
    const [h, m] = text.split(':').map(Number);
    const date = new Date();
    date.setHours(h, m, 0, 0);
    onChange(date);
  }

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <input
        type="time"
        value={value ? formatTime(value) : ''}
        onChange={handleChange}
        style={inputStyle}
      />
    </View>
  );
}

// Elemento HTML: o estilo é um objeto CSS comum (não StyleSheet).
const inputStyle = {
  backgroundColor: colors.surface,
  border: `1px solid ${colors.border}`,
  borderRadius: radius.sm,
  padding: '12px 16px',
  fontSize: 16,
  color: colors.text,
  fontFamily: 'inherit',
  outline: 'none',
};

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
});
