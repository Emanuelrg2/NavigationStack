import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Atividade de Navegação</Text>
      <Text style={styles.text}>
        Este app foi feito pra praticar navegação entre telas no React Native.
      </Text>
      <View style={styles.btns}>
        <Button title="Ir para Cadastro" onPress={() => navigation.navigate('Cadastro')} />
        <Button title="Ir para Detalhes" onPress={() => navigation.navigate('Detalhes')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  text: { textAlign: 'center', fontSize: 16, marginBottom: 20, color: '#555' },
  btns: { gap: 10, width: '80%' }
});
