import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

export default function Checkbox({ title, onPress, marked}) { //onpress pode ser tipo setShowPassword(!showPassword)}
  return (
    <View>
        <View style={styles.checkboxContainer}>
            <TouchableOpacity 
            style={[styles.checkbox, marked && styles.checkboxChecked]} 
            onPress={onPress}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} // Facilita o toque no dedo sem aumentar o visual
            >
            {marked && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>

            <Text style={styles.checkboxLabel}>{title}</Text>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#007AFF', // Cor da borda
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: '#007AFF', // Cor quando marcado
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#333333',
  }
})