import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useForm, Controller } from 'react-hook-form';
import axios from 'axios';

import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import app from '../firebase/Config'; 

const db = getFirestore(app);
const auth = getAuth(app);

type FormData = {
  game: string;
  score: string;
  date?: string;
};

export default function PuntajeScreens() {
  const { control, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    defaultValues: { game: '', score: '', date: '' },
  });

  const [games, setGames] = useState<{ titulo: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await axios.get('https://jritsqmet.github.io/web-api/videojuegos.json');
        setGames(res.data.videojuegos || []);
      } catch (error: any) {
        Alert.alert('Error al cargar juegos', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  const onSubmit = async (data: FormData) => {
    try {
      const user = auth.currentUser;
      if (!user) {
        Alert.alert('Usuario no autenticado');
        return;
      }

      const dateValue = data.date && /^\d{4}-\d{2}-\d{2}$/.test(data.date)
        ? data.date
        : new Date().toISOString().split('T')[0];

      const newScore = {
        game: data.game,
        score: parseInt(data.score, 10),
        date: dateValue,
        userId: user.uid,
      };

      await addDoc(collection(db, 'juego'), newScore);
      Alert.alert('Puntaje guardado exitosamente');
      reset();
    } catch (error: any) {
      Alert.alert('Error al guardar puntaje', error.message);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#e91e63" />
        <Text>Cargando juegos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre del juego *</Text>
      <Controller
        control={control}
        name="game"
        rules={{
          required: 'Selecciona un juego',
          maxLength: { value: 100, message: 'Máximo 100 caracteres' },
        }}
        render={({ field: { onChange, value } }) => (
          <Picker
            selectedValue={value}
            onValueChange={onChange}
            style={styles.picker}
          >
            <Picker.Item label="Seleccione un juego..." value="" />
            {games.map((game, idx) => (
              <Picker.Item key={idx} label={game.titulo} value={game.titulo} />
            ))}
          </Picker>
        )}
      />
      {errors.game && <Text style={styles.errorText}>{errors.game.message}</Text>}

      <Text style={styles.label}>Puntuación *</Text>
      <Controller
        control={control}
        name="score"
        rules={{
          required: 'La puntuación es obligatoria',
          pattern: {
            value: /^[0-9]+$/,
            message: 'Solo números enteros',
          },
          min: { value: 0, message: 'Mínimo 0' },
          max: { value: 999999, message: 'Máximo 999999' },
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            keyboardType="numeric"
            value={value}
            onChangeText={onChange}
            style={styles.input}
            placeholder="Ej: 12500"
          />
        )}
      />
      {errors.score && <Text style={styles.errorText}>{errors.score.message}</Text>}

      <Text style={styles.label}>Fecha (YYYY-MM-DD)</Text>
      <Controller
        control={control}
        name="date"
        rules={{
          pattern: {
            value: /^\d{4}-\d{2}-\d{2}$/,
            message: 'Formato debe ser YYYY-MM-DD',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            style={styles.input}
            placeholder="Ej: 2023-11-20"
          />
        )}
      />
      {errors.date && <Text style={styles.errorText}>{errors.date.message}</Text>}

      <Button title="Guardar puntaje" color="#e91e63" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    marginTop: 10,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
    marginBottom: 10,
  },
  picker: {
    height: 50,
    width: '100%',
    marginTop: 5,
    marginBottom: 10,
  },
  errorText: {
    color: 'red',
  },
});