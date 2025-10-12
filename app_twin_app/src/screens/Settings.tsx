// src/screens/Settings.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Platform } from 'react-native';
import { setApiUrl } from '../services/api';

let AsyncStorage: any;
if (Platform.OS !== 'web') {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
}

export default function SettingsScreen() {
  const [url, setUrl] = useState('');
  const [savedUrl, setSavedUrl] = useState('');

  useEffect(() => { load(); }, []);

  const load = async () => {
    const stored = Platform.OS === 'web' ? localStorage.getItem('apiUrl') : await AsyncStorage.getItem('apiUrl');
    if (stored) {
      setUrl(stored);
      setSavedUrl(stored);
      setApiUrl(stored);
    }
  };

  const save = async () => {
    if (!url) { Alert.alert('Erro', 'Informe uma URL válida'); return; }
    if (Platform.OS === 'web') localStorage.setItem('apiUrl', url);
    else await AsyncStorage.setItem('apiUrl', url);
    setApiUrl(url);
    setSavedUrl(url);
    Alert.alert('Sucesso', 'URL da API atualizada!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configurações da API</Text>
      <TextInput
        style={styles.input}
        placeholder="http://localhost:8080/api"
        value={url}
        onChangeText={setUrl}
        autoCapitalize="none"
      />
      <Button title="Salvar" onPress={save} />
      {savedUrl ? <Text style={styles.tip}>URL atual: {savedUrl}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  input: { borderColor: '#ddd', borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 16, backgroundColor: '#fafafa' },
  tip: { marginTop: 12, color: '#666' },
});
