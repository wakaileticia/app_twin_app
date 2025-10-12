import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, Button, ActivityIndicator, StyleSheet, Alert, ScrollView } from 'react-native';
import { useRoute, useFocusEffect } from '@react-navigation/native';
import api from '../services/api';
import { VictoryChart, VictoryLine, VictoryTheme, VictoryAxis } from 'victory';

interface SensorReading {
  id: number;
  sensorName: string;
  value: number;
  unit: string;
  status: string;
  timestamp: string; // "2025-10-12T10:00:00"
}

export default function SensorDetail() {
  const route = useRoute<any>();
  const { sensorName } = route.params;

  const [readings, setReadings] = useState<SensorReading[]>([]);
  const [loading, setLoading] = useState(true);

  const fix = (t: string) => {
    try { return decodeURIComponent(escape(t)); } catch { return t; }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      // se tiver endpoint por sensor, use: /readings/{sensorName}
      // caso não tenha, filtramos no cliente:
      const res = await api.get('/readings');
      const all: SensorReading[] = res.data;
      const filtered = all.filter(r => r.sensorName === sensorName);
      // ordem crescente de tempo
      filtered.sort((a, b) => +new Date(a.timestamp) - +new Date(b.timestamp));
      setReadings(filtered);
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Não foi possível carregar o histórico.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);
  useFocusEffect(useCallback(() => { fetchData(); }, []));

  const postMock = async () => {
    try {
      const unit = readings[0]?.unit ?? 'bar';
      const status = 'OK';
      const payload = {
        sensorName,
        value: Number((Math.random() * 10).toFixed(2)),
        unit,
        status,
        timestamp: new Date().toISOString().slice(0,19), // "YYYY-MM-DDTHH:mm:ss"
      };
      await api.post('/readings', payload);
      Alert.alert('Sucesso', 'Leitura registrada!');
      fetchData();
    } catch (e) {
      console.error(e);
      Alert.alert('Erro', 'Falha ao enviar leitura.');
    }
  };

  const chartData = readings.map(r => ({
    x: new Date(r.timestamp),
    y: r.value,
  }));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{fix(sensorName)}</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#ff6f00" />
      ) : readings.length ? (
        <>
          <VictoryChart theme={VictoryTheme.material} domainPadding={20}>
            <VictoryAxis
              tickFormat={(t) =>
                new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
              }
              fixLabelOverlap
            />
            <VictoryAxis
              dependentAxis
              tickFormat={(n) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
            />
            <VictoryLine data={chartData} style={{ data: { stroke: '#ff6f00' } }} />
          </VictoryChart>

          <Text style={styles.meta}>
            Última leitura: {readings[readings.length - 1].value.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
            {' '}{fix(readings[readings.length - 1].unit)} — {fix(readings[readings.length - 1].status)}
          </Text>
        </>
      ) : (
        <Text style={{ color: '#666' }}>Nenhum histórico encontrado para este sensor.</Text>
      )}

      <View style={{ height: 12 }} />
      <Button title="Atualizar" onPress={fetchData} />
      <View style={{ height: 10 }} />
      <Button title="Registrar Leitura (Mock)" onPress={postMock} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40, backgroundColor: '#fff', minHeight: '100%' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, textAlign: 'center', color: '#222' },
  meta: { textAlign: 'center', marginTop: 10, color: '#333' },
});
