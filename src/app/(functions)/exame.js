import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import DateField, { formatDate } from '../../components/DateField';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { colors, radius, spacing } from '../../constants/theme';

// Dados de exemplo até a lista vir do armazenamento.
const EXAMES_EXEMPLO = [
  { id: '1', nome: 'Hemograma', data: new Date(2025, 9, 12), resultado: 'Sem alterações.' },
  { id: '2', nome: 'Glicemia', data: new Date(2025, 10, 3), resultado: '92 mg/dL' },
];

export default function ExameScreen() {
  const [exames, setExames] = useState(EXAMES_EXEMPLO);
  const [name, setName] = useState('');
  const [date, setDate] = useState(null); // Dia em que o exame foi feito (Date)
  const [result, setResult] = useState('');
  const [editingId, setEditingId] = useState(null); // Sendo editado (ou null ao criar)
  const [openId, setOpenId] = useState(null); // Linha com o resultado aberto
  const [error, setError] = useState('');

  function clearForm() {
    setName('');
    setDate(null);
    setResult('');
    setEditingId(null);
    setError('');
  }

  function handleSave() {
    if (!name.trim() || !date || !result.trim()) {
      setError('Preencha o nome, a data e o resultado do exame.');
      return;
    }

    const exame = { nome: name.trim(), data: date, resultado: result.trim() };

    if (editingId) {
      setExames((prev) => prev.map((e) => (e.id === editingId ? { ...e, ...exame } : e)));
    } else {
      setExames((prev) => [{ id: String(Date.now()), ...exame }, ...prev]);
    }
    clearForm();
  }

  function handleEdit(item) {
    setName(item.nome);
    setDate(item.data);
    setResult(item.resultado);
    setEditingId(item.id);
    setError('');
  }

  function handleDelete(id) {
    setExames((prev) => prev.filter((e) => e.id !== id));
    if (editingId === id) clearForm();
    if (openId === id) setOpenId(null);
  }

  return (
    <Screen>
      <Text style={styles.title}>Registrar exames</Text>
      <Text style={styles.subtitle}>Coloque as informações e o resultado do exame:</Text>

      <View style={styles.form}>
        <Input
          label="Nome do exame"
          placeholder="Ex.: Hemograma, Glicemia..."
          value={name}
          onChangeText={setName}
        />

        <DateField
          label="Data do exame"
          value={date}
          onChange={setDate}
          maximumDate={new Date()} // exame já realizado: não pode ser no futuro
        />

        <Input
          label="Resultado"
          placeholder="Resultado ou observações do exame"
          value={result}
          onChangeText={setResult}
          multiline
          textAlignVertical="top"
          style={styles.multiline}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button title={editingId ? 'Salvar alterações' : 'Adicionar'} onPress={handleSave} />
        {editingId ? <Button title="Cancelar edição" variant="outline" onPress={clearForm} /> : null}
      </View>

      <View style={styles.scroll_element_primary}>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Exame</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Data</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Result.</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Editar</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Excluir</Text></View>
      </View>

      <ScrollView style={styles.scroll} nestedScrollEnabled keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {exames.length === 0 ? (
          <Text style={styles.empty}>Nenhum exame registrado.</Text>
        ) : null}

        {exames.map((item) => (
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
              <Text style={styles.result}>{item.resultado}</Text>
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
