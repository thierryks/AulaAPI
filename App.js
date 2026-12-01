import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView} from 'react-native';

import api from './src/services/api';

export default function App() {

  const [usuarios, setUsuarios] = useState([]); 

  useEffect(() => {
    async function chamadaAPI() {
      try {
        const response = await api.get('/users');
        setUsuarios(response.data);
      } catch (error) {
        console.error('Erro ao chamar a API:', error);
      }
    }
ScrollView
    chamadaAPI();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Usuários</Text>
      <ScrollView>
        {usuarios.map((user) => (
          <View key={user.id} style={styles.card}>
            <Text style={styles.nome}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
    marginTop: 40,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',},

  card: {
    backgroundColor: '#f1f1f1',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  nome: {
    fontSize: 18,
    fontWeight: '600',
  },
  email: {
    fontSize: 14,
    color: '#555',
  },

});
