import { Stack } from 'expo-router';
import { colors } from '../../constants/theme';

// Grupo (auth): o nome entre parênteses não aparece na URL.
// As rotas ficam /login e /cadastro.
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: '',
        headerShadowVisible: false,
        headerTintColor: colors.primary,
        headerStyle: { backgroundColor: colors.background },
        contentStyle: { backgroundColor: colors.background },
      }}
    />
  );
}
