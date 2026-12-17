import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import Screen from '../components/Screen';
import { colors, radius, spacing } from '../constants/theme';
import { useAuth } from '../context/AuthContext';

// Atalhos da página inicial. Cada item pode virar uma tela própria em src/app/.
const SHORTCUTS = [
  { id: 'incidente', icon: '☠️', title: 'Incidentes', description: 'Registre incidentes ou veja incidentes de saúde ocorrido.' },
  { id: 'remedio', icon: '💊', title: 'Remédios', description: 'Lembretes dos horários, e historico de remédios tomados.' },
  { id: 'exame', icon: '📝', title: 'Exames', description: 'Resultados de exames feitos.' },
  { id: 'diagnosticos', icon: '⏱️', title: 'Diagnósticos', description: 'Registrar os seus diagnósticos ao serem feitos por um médico..' },
  { id: 'historico', icon: '⏱️', title: 'Histórico geral', description: 'Histórico com o resumo geral dos resultado atribuidos ao sistema.' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { user, isGuest, signOut } = useAuth();

  function handleExit() {
    signOut();
    router.dismissTo('/');
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.greeting}>Olá, {isGuest ? 'visitante' : user.name}!</Text>
        <Text style={styles.subtitle}>
          {isGuest
            ? 'Você está usando o app sem login.'
            : 'Que bom ver você por aqui.'}
        </Text>
      </View>

      {isGuest ? (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>
            Crie uma conta para salvar seu progresso.
          </Text>
          <Button title="Criar conta" onPress={() => router.push('/cadastro')} />
        </View>
      ) : null}

      <Text style={styles.sectionTitle}>Seu dia:</Text>
      <View style={styles.grid}>
        {SHORTCUTS.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.cardIcon}>{item.icon}</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
            <Button
              title={'Acessar'}
              variant="text"
              onPress={() => router.push('/'+item.id)}
              style={styles.banner}
            />
          </View>
        ))}
      </View>

      <Button
        title={isGuest ? 'Voltar ao início' : 'Sair da conta'}
        variant="outline"
        onPress={handleExit}
        style={styles.exit}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    marginTop: spacing.xs,
    fontSize: 16,
    color: colors.textMuted,
  },
  banner: {
    backgroundColor: '#E3F2FD',
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  bannerText: {
    fontSize: 15,
    color: colors.primaryDark,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
  },
  card: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardIcon: {
    fontSize: 28,
    marginBottom: spacing.sm,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  cardDescription: {
    marginTop: spacing.xs,
    marginBottom: spacing.md,
    fontSize: 13,
    color: colors.textMuted,
  },
  exit: {
    marginTop: spacing.xl,
  },
});
