import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import Button from '../../components/Button';
import Checkbox from '../../components/Checkbox';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import TimeField, { formatTime } from '../../components/TimeField';
import { colors, radius, spacing } from '../../constants/theme';

// Dados de exemplo até a lista vir do armazenamento.
// Cria um Date de hoje com a hora/minuto informados (só a hora importa aqui).
function hora(h, m = 0) {
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}

const REMEDIOS_EXEMPLO = [
  { id: '1', nome: 'Histamin', doses: 2, horarios: [hora(8), hora(20)], alarme: false },
  { id: '2', nome: 'Dipirona', doses: 3, horarios: [hora(6), hora(14), hora(22)], alarme: true },
];

// Texto mostrado ao abrir os horários de um remédio.
function descreverHorarios(item) {
  const definidos = (item.horarios ?? [])
    .filter(Boolean)
    .sort((a, b) => a.getHours() * 60 + a.getMinutes() - (b.getHours() * 60 + b.getMinutes()));
  const texto = definidos.length
    ? `Horários: ${definidos.map(formatTime).join(', ')}`
    : 'Nenhum horário definido.';
  return `${texto}\nAlarme: ${item.alarme ? 'ativado' : 'desativado'}`;
}

export default function CadastroScreen() {
  const router = useRouter();
  const [remedios, setRemedios] = useState(REMEDIOS_EXEMPLO);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Controla o checkbox
  const [editingId, setEditingId] = useState(null); // Sendo editado (ou null ao criar)
  const [openId, setOpenId] = useState(null); // Linha com os horários abertos
  const [times, setTimes] = useState([]); // Horários escolhidos (Date), um por dose
  const [error, setError] = useState('');


  function handleTimeChange(index, date) {
    setTimes((prev) => {
      const next = [...prev];
      next[index] = date;
      return next;
    });
  }

  function clearForm() {
    setName('');
    setQuantity('');
    setTimes([]);
    setShowPassword(false);
    setEditingId(null);
    setError('');
  }

  function handleSave() {
    const doses = Number(quantity) || 0;
    if (!name.trim() || doses === 0) {
      setError('Preencha o nome do remédio e a quantidade por dia.');
      return;
    }

    // Guarda só os horários das doses atuais (se a quantidade diminuiu, descarta os extras).
    const remedio = {
      nome: name.trim(),
      doses,
      horarios: times.slice(0, doses),
      alarme: showPassword,
    };

    if (editingId) {
      setRemedios((prev) => prev.map((r) => (r.id === editingId ? { ...r, ...remedio } : r)));
    } else {
      setRemedios((prev) => [{ id: String(Date.now()), ...remedio }, ...prev]);
    }
    clearForm();
  }

  // Preenche o formulário com os dados do remédio escolhido.
  function handleEdit(item) {
    setName(item.nome);
    setQuantity(String(item.doses));
    setTimes(item.horarios ?? []);
    setShowPassword(!!item.alarme);
    setEditingId(item.id);
    setError('');
  }

  function handleDelete(id) {
    setRemedios((prev) => prev.filter((r) => r.id !== id));
    if (editingId === id) clearForm();
    if (openId === id) setOpenId(null);
  }



  const handleQuantityChange = (text) => {
    // Remove qualquer caractere que não seja número (pontos, traços, letras)
    const numericValue = text.replace(/[^0-9]/g, '');

    // Permite que o usuário apague tudo e deixe o campo vazio
    if (numericValue === '') {
      setQuantity('');
      return;
    }

    // Converte para número inteiro e verifica se está no limite
    const parsedNumber = parseInt(numericValue, 10);

    if (parsedNumber <= 10) {
      // Usar String(parsedNumber) evita zeros à esquerda (ex: "05" vira "5")
      setQuantity(String(parsedNumber));
    }
  };

  // Volta a pilha para o início e abre a home: o histórico fica [início, home].
  function goHome() {
    router.dismissTo('/');
    router.push('/home');
  }

  return (
    <Screen>
      <Text style={styles.title}>Registrar remédios</Text>
      <Text style={styles.subtitle}>Coloque as informações relacionadas ao consumo do remédio:</Text>

      <View style={styles.form}>
        <Input
          label="Nome do remédio"
          placeholder="Nome do remédio"
          value={name}
          onChangeText={setName}
        />
        <Input
          label="Quantidade por dia"
          placeholder="Quantos remédios serão tomados ao dia"
          value={quantity}
          onChangeText={handleQuantityChange}
          keyboardType="number-pad"
        />

        {Array.from({ length: Number(quantity) || 0 }, (_, i) => (
          <TimeField
            key={i}
            label={`Horário ${i + 1}`}
            value={times[i] ?? null}
            onChange={(date) => handleTimeChange(i, date)}
            defaultHour={Math.min(8 + i * 2, 23)}
          />
        ))}
        {/* Checkbox customizado */}
        <Checkbox title="Criar alarme" onPress={() => setShowPassword(!showPassword)} marked = {showPassword} />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button title={editingId ? 'Salvar alterações' : 'Adicionar'} onPress={handleSave} />
        {editingId ? <Button title="Cancelar edição" variant="outline" onPress={clearForm} /> : null}
      </View>

      <View style={styles.scroll_element_primary}>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Remédio</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Doses/dia</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Horários</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Editar</Text></View>
        <View style={styles.cell}><Text style={styles.scroll_element_title}>Excluir</Text></View>
      </View>

      <ScrollView style={styles.scroll} nestedScrollEnabled keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {remedios.length === 0 ? (
          <Text style={styles.empty}>Nenhum remédio registrado.</Text>
        ) : null}

        {remedios.map((item) => (
          <View key={item.id} style={styles.scroll_element}>
            <View style={styles.row}>
            <View style={styles.cell}><Text style={styles.scroll_element_text} numberOfLines={2}>{item.nome}</Text></View>
            <View style={styles.cell}><Text style={styles.scroll_element_text}>{item.doses}</Text></View>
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
              <Text style={styles.result}>{descreverHorarios(item)}</Text>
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
