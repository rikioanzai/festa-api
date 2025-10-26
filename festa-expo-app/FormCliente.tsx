import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  TextInput, 
  Alert,
  ScrollView 
} from 'react-native';
import api from './componentes/Api';

interface FormClienteProps {
  cliente?: any;
  onVoltar: () => void;
  onSalvar: () => void;
}

export default function FormCliente({ cliente, onVoltar, onSalvar }: FormClienteProps) {
  const [nome, setNome] = useState(cliente?.nome || '');
  const [cpf, setCpf] = useState(cliente?.cpf || '');
  const [saldo, setSaldo] = useState(cliente?.saldo?.toString() || '');

  async function salvarCliente() {
    if (!nome.trim() || !cpf.trim() || !saldo.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    try {
      const dadosCliente = {
        nome: nome.trim(),
        cpf: cpf.trim(),
        saldo: parseFloat(saldo) || 0
      };

      if (cliente?.id) {
        // Editando cliente existente
        await api.put(`/clientes/${cliente.id}`, dadosCliente);
        Alert.alert('Sucesso', 'Cliente atualizado com sucesso', [
          { text: 'OK', onPress: () => { onSalvar(); onVoltar(); } }
        ]);
      } else {
        // Criando novo cliente
        await api.post('/clientes', dadosCliente);
        Alert.alert('Sucesso', 'Cliente cadastrado com sucesso', [
          { text: 'OK', onPress: () => { onSalvar(); onVoltar(); } }
        ]);
      }
    } catch (error) {
      console.log('Erro ao salvar:', error);
      Alert.alert('Erro', 'Não foi possível salvar o cliente');
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onVoltar}>
          <Text style={styles.backButtonText}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {cliente?.id ? 'Editar Cliente' : 'Cadastro de Clientes'}
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Nome:</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Digite o nome do cliente"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>CPF:</Text>
        <TextInput
          style={styles.input}
          value={cpf}
          onChangeText={setCpf}
          placeholder="Digite o CPF"
          placeholderTextColor="#999"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Saldo:</Text>
        <TextInput
          style={styles.input}
          value={saldo}
          onChangeText={setSaldo}
          placeholder="Digite o saldo inicial"
          placeholderTextColor="#999"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.btnSalvar} onPress={salvarCliente}>
          <Text style={styles.txtBtnSalvar}>Salvar Alterações</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
    flex: 1,
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 15,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#333',
  },
  btnSalvar: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  txtBtnSalvar: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});