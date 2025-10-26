import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import ListarClientes from './ClientesScreen';
import UsuariosScreen from './UsuariosScreen';
import FormCliente from './FormCliente';

export default function HomeScreen() {
  const [telaAtual, setTelaAtual] = useState('home');
  const [clienteEditando, setClienteEditando] = useState(null);

  function navegarParaClientes() {
    setTelaAtual('clientes');
  }

  function navegarParaUsuarios() {
    setTelaAtual('usuarios');
  }

  function navegarParaFormCliente(cliente = null) {
    setClienteEditando(cliente);
    setTelaAtual('formCliente');
  }

  function voltarParaHome() {
    setTelaAtual('home');
    setClienteEditando(null);
  }

  function voltarParaClientes() {
    setTelaAtual('clientes');
    setClienteEditando(null);
  }

  // Renderizar tela de clientes
  if (telaAtual === 'clientes') {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={voltarParaHome}>
            <Text style={styles.backButtonText}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Clientes</Text>
        </View>
        <ListarClientes onNavigateToForm={navegarParaFormCliente} />
      </View>
    );
  }

  // Renderizar tela de usuários
  if (telaAtual === 'usuarios') {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={voltarParaHome}>
            <Text style={styles.backButtonText}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Usuários</Text>
        </View>
        <UsuariosScreen />
      </View>
    );
  }

  // Renderizar formulário de cliente
  if (telaAtual === 'formCliente') {
    return (
      <FormCliente 
        cliente={clienteEditando}
        onVoltar={voltarParaClientes}
        onSalvar={() => {}}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      
      <Text style={styles.titulo}>Festa</Text>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.buttonClientes]} 
          onPress={navegarParaClientes}
        >
          <Text style={styles.buttonText}>Clientes</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.buttonUsuarios]} 
          onPress={navegarParaUsuarios}
        >
          <Text style={styles.buttonText}>Usuários</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 80,
    paddingHorizontal: 30,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 80,
    color: '#333',
  },
  buttonContainer: {
    gap: 20,
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonClientes: {
    backgroundColor: '#4CAF50', // Verde como na imagem
  },
  buttonUsuarios: {
    backgroundColor: '#4CAF50', // Verde como na imagem
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  header: {
    backgroundColor: '#4CAF50',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});