import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import Button from '../../components/Button';
import Checkbox from '../../components/Checkbox';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import DateField, { formatDate }  from '../../components/DateField';
import TimeField, { formatTime } from '../../components/TimeField';
import { colors, radius, spacing } from '../../constants/theme';

// Dados de exemplo até a lista vir do armazenamento.
// Dados de exemplo até a lista vir do armazenamento.
const INCIDENTE_EXEMPLO = [
  { id: '1', datahora: new Date(2025, 9, 12, 10, 25), descricao: 'Vomito.' },//ajeitar para ser datahora
  { id: '2', datahora: new Date(2025, 10, 3, 18, 30), descricao: 'Manchas na pele' },
];

export default function CadastroScreen() {
  const router = useRouter();
  const [incidentes, setIncidentes] = useState(INCIDENTE_EXEMPLO);
  const [description, setDescription] = useState('');
  const [openId, setOpenId] = useState(null); // Linha com a descricao aberto
  const [editingId, setEditingId] = useState(null); // Sendo editado (ou null ao criar)
  const [times, setTimes] = useState(null); // Data e Horário do incidente (Date)
  const [error, setError] = useState('');


  function clearForm() {
    setTimes(null);
    setDescription('');
    setEditingId(null);
    setError('');
  }

  function handleSave() {
    if (!times || !description.trim()) {
      setError('Preencha a hora, a data e a descricao do incidente.');
      return;
    }

    const incidente = { datahora: times, descricao: description.trim() };

    if (editingId) {
      setIncidentes((prev) => prev.map((e) => (e.id === editingId ? { ...e, ...incidente } : e)));
    } else {
      setIncidentes((prev) => [{ id: String(Date.now()), ...incidente }, ...prev]);
    }
    clearForm();
  }

  function handleEdit(item) {
    setTimes(item.datahora);
    setDescription(item.descricao);
    setEditingId(item.id);
    setError('');
  }

  function handleDelete(id) {
    setIncidentes((prev) => prev.filter((e) => e.id !== id));
    if (editingId === id) clearForm();
    if (openId === id) setOpenId(null);
  }

  function handleDateChange(novaData) {
  setTimes((atual) => {
    const d = new Date(atual ?? novaData); // copia, nunca altere o Date do estado direto
    d.setFullYear(novaData.getFullYear(), novaData.getMonth(), novaData.getDate());
    return d;
  });
}

// Campo de hora: troca só hora/minuto e mantém o dia que já estava.
function handleTimeChange(novaHora) {
  setTimes((atual) => {
    const d = new Date(atual ?? novaHora);
    d.setHours(novaHora.getHours(), novaHora.getMinutes(), 0, 0);
    return d;
  });
}

  return (//Tem que ter descricao, dia e horario.
    <Screen>
      <Text style={styles.title}>Registrar incidente</Text>
      <Text style={styles.subtitle}>Coloque as informações relacionadas ao incidente:</Text>

      <View style={styles.form}>
        <Input
          label="Descrição:"
          placeholder="Descrição do que ocorreu no incidente"
          value={description}
          onChangeText={setDescription}
        />

        <DateField
          label="Dia do incidente"
          value={times}
          onChange={handleDateChange}
          maximumDate={new Date()} // incidente não pode ser no futuro
        />

        <TimeField
          label={`Horário do incidente`}
          value={times}
          onChange={handleTimeChange}
          defaultHour={12}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}
        
        <Button title={editingId ? 'Salvar alterações' : 'Adicionar'} onPress={handleSave} />
        {editingId ? <Button title="Cancelar edição" variant="outline" onPress={clearForm} /> : null}
      </View>

      <View style={styles.scroll_element_primary}>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Data</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Hora</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Desc</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Editar</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Excluir</Text></View>
      </View>

      <ScrollView style={styles.scroll} nestedScrollEnabled keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {incidentes.length === 0 ? (
                  <Text style={styles.empty}>Nenhum exame registrado.</Text>
                ) : null}
        {incidentes.map((item, i) => (
          <View key={i} style={styles.scroll_element}>
            <View style={styles.row}>
              <View style={styles.cell}><Text style={styles.scroll_element_text} numberOfLines={2}>{formatDate(item.datahora)}</Text></View>
              <View style={styles.cell}><Text style={styles.scroll_element_text}>{formatTime(item.datahora)}</Text></View>
              <Button
                title="Ver desc"
                variant="outline"
                style={[styles.cell, styles.scroll_button]}
                textStyle={styles.scroll_button_text}
                onPress={() => setOpenId(openId === item.id ? null : item.id)}
              />
              <Button
                title="Editar"
                style={[styles.cell, styles.scroll_button]}
                textStyle={styles.scroll_button_text}
                onPress={() => handleEdit(item)}
              />
              <Button
                title="Excluir"
                style={[styles.cell, styles.scroll_button]}
                textStyle={styles.scroll_button_text}
                onPress={() => handleDelete(item.id)}
              />
            </View>
            {openId === item.id ? (
              <Text style={styles.result}>{item.descricao}</Text>
            ) : null}
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Cada coluna ocupa a mesma largura, assim o cabeçalho fica alinhado com as linhas.
  cell: {
    flex: 1,
    marginHorizontal: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scroll_element_text: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  scroll_element_title: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  scroll_button: {
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.sm,
  },
  scroll_button_text: {
    fontSize: 13,
  },
  scroll_element_primary: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm + 2,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  scroll_element: {
    backgroundColor: colors.element,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primary,
    marginVertical: spacing.xs,
  },
  result: {
    marginTop: spacing.sm,
    marginHorizontal: spacing.xs,
    padding: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    color: colors.text,
    fontSize: 14,
  },
  // Altura fixa: percentual dentro de outra ScrollView não funciona quando o conteúdo passa da tela.
  scroll: {
    maxHeight: 300,
    marginTop: spacing.sm,
    backgroundColor: colors.surface,
    flexGrow: 1,
    padding: spacing.xs,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
  },
  empty: {
    textAlign: 'center',
    color: colors.textMuted,
    padding: spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    marginTop: spacing.xs,
    fontSize: 16,
    color: colors.textMuted,
  },
  form: {
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  multiline: {
    minHeight: 90,
  },
  error: {
    color: colors.error,
    marginBottom: spacing.sm,
  },
});