import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import Screen from '../components/Screen';
import { colors, radius, spacing } from '../constants/theme';

// Tela de boas-vindas: primeira tela ao abrir o app.
export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.hero}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>+</Text>
        </View>
        <Text style={styles.title}>AppSaúde</Text>
        <Text style={styles.subtitle}>
          Cuide da sua saúde de forma simples, no seu dia a dia.
        </Text>
      </View>

      <View style={styles.actions}>
        <Button title="Entrar" onPress={() => router.push('/login')} />
        <Button
          title="Criar conta"
          variant="outline"
          onPress={() => router.push('/cadastro')}
        />
        <Button
          title="Entrar sem login"
          variant="text"
          onPress={() => router.push('/home')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  logoText: {
    color: colors.white,
    fontSize: 56,
    fontWeight: '700',
    lineHeight: 64,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    marginTop: spacing.sm,
    fontSize: 16,
    color: colors.textMuted,
    textAlign: 'center',
    maxWidth: 280,
  },
  actions: {
    gap: spacing.md,
  },
});
