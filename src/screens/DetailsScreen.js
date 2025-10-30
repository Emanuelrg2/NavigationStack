import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { nome, email, telefone } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalhes do Usuário</Text>
      {nome ? (
        <>
          <Text style={styles.text}>Nome: {nome}</Text>
          <Text style={styles.text}>E-mail: {email}</Text>
          <Text style={styles.text}>Telefone: {telefone}</Text>
        </>
      ) : (
        <Text style={styles.text}>Nenhum dado recebido 😅</Text>
      )}
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  text: { fontSize: 16, marginBottom: 5 }
});
