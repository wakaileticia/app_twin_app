import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import api from '../services/api';
import { useNavigation } from '@react-navigation/native';
import { VictoryLine, VictoryChart, VictoryTheme } from 'victory-native';

interface SensorReading {
  id: number;
  sensorName: string;
  value: number;
  unit: string;
  status: string;
  timestamp: string;
  history?: { timestamp: string; value: number }[];
}

const HomeScreen = () => {
  const [readings, setReadings] = useState<SensorReading[]>([]);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(0);
  const navigation = useNavigation();

  // Corrige caracteres acentuados quebrados
  const fixEncoding = (text: string) => {
    try {
      return decodeURIComponent(escape(text));
    } catch {
      return text;
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get('/readings');
      setReadings(res.data);
    } catch (error) {
      console.error('Erro ao buscar leituras:', error);
      Alert.alert('Erro', 'Não foi possível carregar os sensores.');
    } finally {
      setLoading(false);
    }
  };

  // Atualização automática a cada 5s
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  // Exibir 5 sensores por vez
  const sensorsPerStep = 5;
  const totalSteps = Math.ceil(readings.length / sensorsPerStep);

  const getCurrentGroup = () => {
    const start = step * sensorsPerStep;
    const end = start + sensorsPerStep;
    return readings.slice(start, end);
  };

  const handleNext = () => {
    if (readings.length > 0) {
      setStep((prev) => (prev + 1) % totalSteps);
      Alert.alert('Atualizado', 'Sensores atualizados com sucesso!');
    }
  };

  const statusColor = (status: string) => {
    switch ((status || '').toUpperCase()) {
      case 'OK':
        return '#007A33';
      case 'ATENÇÃO':
        return '#f9a825';
      case 'FALHA':
        return '#c62828';
      default:
        return '#90a4ae';
    }
  };

  const renderItem = ({ item }: { item: SensorReading }) => {
    const value =
      item.value !== null && item.value !== undefined
        ? Number(item.value).toLocaleString('pt-BR', {
            minimumFractionDigits: 1,
            maximumFractionDigits: 2,
          })
        : '---';

    return (
      <TouchableOpacity
        style={[styles.card, { borderLeftColor: statusColor(item.status) }]}
        onPress={() =>
          navigation.navigate('SensorDetail', { sensorName: item.sensorName })
        }
      >
        <Text style={styles.name}>{fixEncoding(item.sensorName)}</Text>
        <Text style={styles.value}>
          {value} {fixEncoding(item.unit)}
        </Text>
        <Text style={[styles.status, { color: statusColor(item.status) }]}>
          {fixEncoding(item.status)}
        </Text>

        {/* Mini gráfico de histórico */}
        {item.history && item.history.length > 0 && (
          <VictoryChart
            theme={VictoryTheme.material}
            width={150}
            height={80}
            padding={{ top: 5, bottom: 25, left: 25, right: 5 }}
          >
            <VictoryLine
              data={item.history}
              x="timestamp"
              y="value"
              style={{ data: { stroke: statusColor(item.status), strokeWidth: 2 } }}
            />
          </VictoryChart>
        )}
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff6f00" />
      </View>
    );
  }

  if (readings.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Nenhum dado encontrado</Text>
      </View>
    );
  }

  const currentGroup = getCurrentGroup();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📡 Sensores</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={handleNext}>
            <Text style={styles.refresh}>↻ Atualizar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <Text style={styles.settings}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={currentGroup}
        keyExtractor={(i) => String(i.id)}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ paddingVertical: 12 }}
      />

      <Text style={styles.footer}>
        Mostrando grupo {step + 1} de {totalSteps}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFDFD', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    justifyContent: 'space-between',
  },
  title: { fontSize: 22, fontWeight: '700', color: '#001E4F' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  refresh: { color: '#FF6F00', fontWeight: '600', fontSize: 15 },
  settings: { fontSize: 22 },
  card: {
    backgroundColor: '#FAFAFA',
    flex: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    marginHorizontal: 4,
    borderLeftWidth: 6,
    elevation: 2,
  },
  name: { fontSize: 15, fontWeight: '600', color: '#333' },
  value: { fontSize: 18, fontWeight: 'bold', marginTop: 4, color: '#111' },
  status: { marginTop: 6, fontWeight: '600', textTransform: 'uppercase' },
  footer: {
    textAlign: 'center',
    color: '#777',
    marginTop: 8,
    fontSize: 13,
  },
});

export default HomeScreen;
