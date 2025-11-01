import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const user = username.trim();
    const pass = password.trim();

    if (!user || !pass) {
      Alert.alert('Erro', 'Por favor, preencha usuário e senha.');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/auth/login', { username: user, password: pass });
      const { token } = response.data;

      if (!token) throw new Error('Token não retornado pelo servidor');

      await AsyncStorage.setItem('token', token);
      Alert.alert('Sucesso', 'Login realizado com sucesso!');
      navigation.replace('Home');
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      if (error.response && error.response.status === 401) {
        Alert.alert('Erro', 'Usuário ou senha inválidos.');
      } else {
        Alert.alert('Erro', 'Falha na conexão com o servidor.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔐 Login Digital Twin</Text>

      <TextInput
        style={styles.input}
        placeholder="Usuário"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Entrar</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.footer}>© 2025 Equipe Digital Twin</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F3F4F6', padding: 20 },
  title: { fontSize: 26, marginBottom: 28, fontWeight: '700', color: '#001E4F' },
  input: {
    width: '85%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginVertical: 8,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#001E4F',
    paddingVertical: 14,
    borderRadius: 10,
    width: '85%',
    alignItems: 'center',
    marginTop: 18,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  footer: { marginTop: 40, color: '#888', fontSize: 12 },
});
