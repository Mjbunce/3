// CalculoScreens.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import app from '../firebase/Config';

const db = getFirestore(app);
const auth = getAuth(app);

export default function CalculoScreens() {
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [maxScore, setMaxScore] = useState<number | null>(null);
  const [avg, setAvg] = useState<number | null>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchCalculations = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          Alert.alert('Usuario no autenticado');
          setLoading(false);
          return;
        }
        const userId = user.uid;

        // Consulta todos los puntajes del usuario
        const q = query(
          collection(db, 'juego'),
          where('userId', '==', userId)
        );
        const snapshot = await getDocs(q);

        const scores: number[] = [];
        snapshot.forEach(doc => {
          const data = doc.data();
          if (typeof data.score === 'number') {
            scores.push(data.score);
          }
        });

        const cnt = scores.length;
        setCount(cnt);

        if (cnt > 0) {
          const sum = scores.reduce((acc, cur) => acc + cur, 0);
          setTotal(sum);

          const mx = Math.max(...scores);
          setMaxScore(mx);

          const average = sum / cnt;
          setAvg(average);
        } else {
          setTotal(0);
          setMaxScore(null);
          setAvg(null);
        }

      } catch (error: any) {
        Alert.alert('Error al calcular datos', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCalculations();
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#e91e63" />
        <Text>Cargando cálculos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resultados del Usuario</Text>

      <Text style={styles.label}>Total acumulado (suma de puntajes):</Text>
      <Text style={styles.value}>{total}</Text>

      <Text style={styles.label}>Puntaje más alto:</Text>
      <Text style={styles.value}>{maxScore !== null ? maxScore : '—'}</Text>

      <Text style={styles.label}>Puntaje promedio:</Text>
      <Text style={styles.value}>{avg !== null ? avg.toFixed(2) : '—'}</Text>

      <Text style={styles.label}>Cantidad de registros:</Text>
      <Text style={styles.value}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: '600',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },
});
