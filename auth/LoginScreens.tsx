import { Alert, Button, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { auth } from '../firebase/Config';
// Firebase
import { signInWithEmailAndPassword } from 'firebase/auth';


export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');

  const login = () => {
    if (!email || !contrasena) {
      Alert.alert('Campos vacíos', 'Por favor, completa todos los campos.');
      return;
    }

    if (contrasena.length < 6) {
      Alert.alert('Contraseña débil', 'La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    signInWithEmailAndPassword(auth, email, contrasena)
      .then((userCredential) => {

        const user = userCredential.user;
        navigation.navigate('Drawer');
      })
      .catch((error) => {
        Alert.alert('Error de autenticación', error.message);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inicio de Sesión</Text>

      <TextInput
        placeholder='Correo electrónico'
        style={styles.input}
        onChangeText={setEmail}
        value={email}
        keyboardType='email-address'
        autoCapitalize='none'
      />

      <TextInput
        placeholder='Contraseña'
        style={styles.input}
        onChangeText={setContrasena}
        value={contrasena}
        secureTextEntry
      />

      <View style={styles.boton}>
        <Button title='Ingresar' color="#e91e63" onPress={login} />
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Registro')}>
        <Text style={styles.registroText}>¿No tienes cuenta? Regístrate aquí</Text>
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
  registroText: {
    marginTop: 20,
    color: '#007BFF',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});
