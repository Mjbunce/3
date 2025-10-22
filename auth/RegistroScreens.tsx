import {Alert, Button, StyleSheet, Text, TextInput, View, TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase/Config';
import { ref, set } from 'firebase/database';

export default function RegistroScreen({ navigation }: any) {
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');

  const validarCampos = () => {
    if (!nombre || !edad || !email || !contrasena) {
      Alert.alert('Campos incompletos', 'Por favor completa todos los campos.');
      return false;
    }

    if (isNaN(Number(edad))) {
      Alert.alert('Edad inválida', 'Por favor ingresa una edad válida.');
      return false;
    }

    if (contrasena.length < 6) {
      Alert.alert(
        'Contraseña débil',
        'La contraseña debe tener al menos 6 caracteres.'
      );
      return false;
    }

    return true;
  };

  const limpiarCampos = () => {
    setNombre('');
    setEdad('');
    setEmail('');
    setContrasena('');
  };

  const guardar = (uid: string) => {
    set(ref(db, 'usuarios/' + uid), {
      nombre,
      email,
      edad: Number(edad),
    });
  };

  const registro = () => {
    if (!validarCampos()) return;

    createUserWithEmailAndPassword(auth, email, contrasena)
      .then((userCredential) => {
        const user = userCredential.user;
        guardar(user.uid);

  
        limpiarCampos();


        Alert.alert('Registro exitoso', 'Usuario registrado correctamente', [
          {
            text: 'Aceptar',
            onPress: () => {
              navigation.navigate('Login');
            },
          },
        ]);
      })
      .catch((error) => {
        Alert.alert('Error al registrar', error.message);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro</Text>

      <TextInput
        placeholder="Nombre"
        onChangeText={setNombre}
        style={styles.input}
        value={nombre}
      />

      <TextInput
        placeholder="Edad"
        onChangeText={setEdad}
        style={styles.input}
        value={edad}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Correo electrónico"
        onChangeText={setEmail}
        style={styles.input}
        value={email}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Contraseña"
        onChangeText={setContrasena}
        style={styles.input}
        value={contrasena}
        secureTextEntry
      />

      <View style={styles.boton}>
        <Button title="Registrarme" color={'#e91e63'} onPress={registro} />
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.loginText}>
          ¿Ya tienes cuenta? Inicia sesión aquí
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  boton: {
    marginTop: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
  loginText: {
    marginTop: 20,
    color: '#007BFF',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});
