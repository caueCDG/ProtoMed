import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import DateField, { formatDate } from '../../components/DateField';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { colors, radius, spacing } from '../../constants/theme';

// Dados de exemplo até a lista vir do armazenamento.
const DIAGNOSTICOS_EXEMPLO = [
  {
    id: '1',
    nome: 'Hipertensão',
    medico: 'Dra. Ana Souza',
    data: new Date(2025, 8, 20),
    observacoes: 'Controlar o sal e medir a pressão toda semana.',
  },
  {
    id: '2',
    nome: 'Rinite alérgica',
    medico: 'Dr. Carlos Lima',
    data: new Date(2025, 10, 8),
    observacoes: '',
  },
];

export default function DiagnosticosScreen() {
  const [diagnosticos, setDiagnosticos] = useState(DIAGNOSTICOS_EXEMPLO);
  const [name, setName] = useState('');
  const [doctor, setDoctor] = useState('');
  const [date, setDate] = useState(null); // Dia em que o diagnóstico foi feito (Date)
  const [notes, setNotes] = useState('');
  const [editingId, setEditingId] = useState(null); // Sendo editado (ou null ao criar)
  const [openId, setOpenId] = useState(null); // Linha com os detalhes abertos
  const [error, setError] = useState('');

  function clearForm() {
    setName('');
    setDoctor('');
    setDate(null);
    setNotes('');
    setEditingId(null);
    setError('');
  }

  function handleSave() {
    if (!name.trim() || !doctor.trim() || !date) {
      setError('Preencha o diagnóstico, o médico e a data.');
      return;
    }

    const diagnostico = {
      nome: name.trim(),
      medico: doctor.trim(),
      data: date,
      observacoes: notes.trim(),
    };

    if (editingId) {
      setDiagnosticos((prev) =>
        prev.map((d) => (d.id === editingId ? { ...d, ...diagnostico } : d)),
      );
    } else {
      setDiagnosticos((prev) => [{ id: String(Date.now()), ...diagnostico }, ...prev]);
    }
    clearForm();
  }

  function handleEdit(item) {
    setName(item.nome);
    setDoctor(item.medico);
    setDate(item.data);
    setNotes(item.observacoes);
    setEditingId(item.id);
    setError('');
  }

  function handleDelete(id) {
    setDiagnosticos((prev) => prev.filter((d) => d.id !== id));
    if (editingId === id) clearForm();
    if (openId === id) setOpenId(null);
  }

  return (
    <Screen>
      <Text style={styles.title}>Registrar diagnósticos</Text>
      <Text style={styles.subtitle}>Coloque as informações do diagnóstico dado pelo médico:</Text>

      <View style={styles.form}>
        <Input
          label="Diagnóstico"
          placeholder="Ex.: Hipertensão, Diabetes..."
          value={name}
          onChangeText={setName}
        />

        <Input
          label="Médico responsável"
          placeholder="Nome do médico"
          value={doctor}
          onChangeText={setDoctor}
        />

        <DateField
          label="Data do diagnóstico"
          value={date}
          onChange={setDate}
          maximumDate={new Date()} // diagnóstico já feito: não pode ser no futuro
        />

        <Input
          label="Observações (opcional)"
          placeholder="Orientações, tratamento indicado..."
          value={notes}
          onChangeText={setNotes}
          multiline
          textAlignVertical="top"
          style={styles.multiline}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button title={editingId ? 'Salvar alterações' : 'Adicionar'} onPress={handleSave} />
        {editingId ? <Button title="Cancelar edição" variant="outline" onPress={clearForm} /> : null}
      </View>

      <View style={styles.scroll_element_primary}>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Diag.</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Data</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Detal.</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Editar</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Excluir</Text></View>
      </View>

      <ScrollView style={styles.scroll} nestedScrollEnabled keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {diagnosticos.length === 0 ? (
          <Text style={styles.empty}>Nenhum diagnóstico registrado.</Text>
        ) : null}

        {diagnosticos.map((item) => (
          <View key={item.id} style={styles.scroll_element}>
            <View style={styles.row}>
              <View style={styles.cell}><Text style={styles.scroll_element_text} numberOfLines={2}>{item.nome}</Text></View>
              <View style={styles.cell}><Text style={styles.scroll_element_text}>{formatDate(item.data)}</Text></View>
              <Button
                title={openId === item.id ? 'Fechar' : 'Ver'}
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
              <View style={styles.details}>
                <Text style={styles.details_text}>
                  <Text style={styles.details_label}>Médico: </Text>
                  {item.medico}
                </Text>
                <Text style={styles.details_text}>
                  <Text style={styles.details_label}>Observações: </Text>
                  {item.observacoes || 'Nenhuma.'}
                </Text>
              </View>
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
  details: {
    marginTop: spacing.sm,
    marginHorizontal: spacing.xs,
    padding: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    gap: spacing.xs,
  },
  details_text: {
    color: colors.text,
    fontSize: 14,
  },
  details_label: {
    fontWeight: '700',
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
