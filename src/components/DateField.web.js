import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

// Versão para o SITE do DateField. O Expo usa este arquivo automaticamente na web
// (extensão .web.js) e o DateField.js no celular. A interface (props) é a mesma.
// Aqui usamos o calendário do próprio navegador: <input type="date">.

export function formatDate(date) {
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${d}/${m}/${date.getFullYear()}`;
}

// O <input type="date"> trabalha com texto no formato "AAAA-MM-DD".
function toInputValue(date) {
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${date.getFullYear()}-${m}-${d}`;
}

export default function DateField({ label, value, onChange, minimumDate, maximumDate }) {
  function handleChange(event) {
    const text = event.target.value; // "AAAA-MM-DD" ou "" quando apagado
    if (!text) return;
    const [y, m, d] = text.split('-').map(Number);
    // new Date(ano, mês, dia) usa o fuso local; new Date("AAAA-MM-DD") usaria UTC e poderia voltar um dia.
    onChange(new Date(y, m - 1, d));
  }

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <input
        type="date"
        value={value ? toInputValue(value) : ''}
        min={minimumDate ? toInputValue(minimumDate) : undefined}
        max={maximumDate ? toInputValue(maximumDate) : undefined}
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
