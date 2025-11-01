import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { setApiUrl } from '../services/api';
import { useNavigation } from '@react-navigation/native';

let AsyncStorage: any;
if (Platform.OS !== 'web') {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
}

export default function SettingsScreen() {
  const [url, setUrl] = useState('');
  const [savedUrl, setSavedUrl] = useState('');
  const navigation = useNavigation();

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const stored =
      Platform.OS === 'web'
        ? localStorage.getItem('apiUrl')
        : await AsyncStorage.getItem('apiUrl');

    if (stored) {
      setUrl(stored);
      setSavedUrl(stored);
      setApiUrl(stored);
    }
  };

  const save = async () => {
    if (!url) {
      Alert.alert('Erro', 'Informe uma URL válida');
      return;
    }

    if (Platform.OS === 'web') localStorage.setItem('apiUrl', url);
    else await AsyncStorage.setItem('apiUrl', url);

    setApiUrl(url);
    setSavedUrl(url);
    Alert.alert('Sucesso', 'URL da API atualizada!');
  };

  const handleLogout = async () => {
    try {
      if (Platform.OS === 'web') localStorage.removeItem('token');
      else await AsyncStorage.removeItem('token');

      Alert.alert('Logout', 'Sessão encerrada com sucesso!');
      navigation.replace('Login');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível encerrar a sessão.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚙️ Configurações</Text>

      <Text style={styles.label}>URL da API</Text>
      <TextInput
        style={styles.input}
        placeholder="http://localhost:8080/api"
        value={url}
        onChangeText={setUrl}
        autoCapitalize="none"
      />

      <Button title="Salvar URL" onPress={save} color="#001E4F" />

      {savedUrl ? (
        <Text style={styles.tip}>URL atual: {savedUrl}</Text>
      ) : null}

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Sair do sistema</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#001E4F' },
  label: { fontWeight: '600', marginBottom: 6, color: '#333' },
  input: {
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#fafafa',
  },
  tip: { marginTop: 12, color: '#666' },
  logoutButton: {
    marginTop: 30,
    backgroundColor: '#C62828',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
