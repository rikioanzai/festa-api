import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert, ScrollView } from 'react-native';
import api from './componentes/Api';

interface ListarClientesProps {
  onNavigateToForm?: (cliente?: any) => void;
}

export default function ListarClientes({ onNavigateToForm }: ListarClientesProps) {
  
  type ClienteType = {id: number, nome: string, cpf: string, saldo: number};

  const [clientes, setClientes] = useState<ClienteType[]>([]);
  const [loading, setLoading] = useState(false);

  async function buscarClientes() {
    setLoading(true);
    try {
      console.log('🔍 Buscando clientes na API...');
      const response = await api.get('/clientes');
      setClientes(response.data);
      console.log('✅ Clientes carregados:', response.data.length);
    } catch (error: any) {
      console.log('❌ Erro ao buscar clientes:', error?.message || error);
      
      // Dados de exemplo para demonstração (caso API esteja off)
      console.log('⚠️ Usando dados de exemplo');
      setClientes([
        { id: 1, nome: 'João Silva (Demo)', cpf: '123.456.789-00', saldo: 1500.50 },
        { id: 2, nome: 'Maria Santos (Demo)', cpf: '987.654.321-00', saldo: 2300.00 },
        { id: 3, nome: 'Pedro Oliveira (Demo)', cpf: '456.789.123-00', saldo: 850.75 },
      ]);
      
      Alert.alert(
        'Aviso', 
        'API não está acessível. Mostrando dados de exemplo.\n\nVerifique se:\n1. O servidor backend está rodando\n2. O IP na configuração está correto'
      );
    } finally {
      setLoading(false);
    }
  }

  async function criarNovoCliente() {
    try {
      const novoCliente = {
        nome: `Novo Cliente ${Date.now()}`,
        cpf: `999.888.777-${Math.floor(Math.random() * 100)}`,
        saldo: Math.floor(Math.random() * 1000) + 100
      };
      
      console.log('➕ Criando cliente:', novoCliente);
      const response = await api.post('/clientes', novoCliente);
      Alert.alert('Sucesso', 'Cliente criado com sucesso!');
      buscarClientes(); // Recarrega
    } catch (error) {
      console.log('❌ Erro ao criar:', error);
      Alert.alert('Erro', 'Não foi possível criar o cliente');
    }
  }

  async function apagarCliente(id: number, nome: string) {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja apagar o cliente ${nome}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Apagar', 
          style: 'destructive',
          onPress: async () => {
            try {
              await api.delete(`/clientes/${id}`);
              Alert.alert('Sucesso', 'Cliente apagado!');
              buscarClientes();
            } catch (error) {
              console.log('❌ Erro ao apagar:', error);
              // Remove localmente para demonstração
              setClientes(prev => prev.filter(c => c.id !== id));
              Alert.alert('Sucesso', 'Cliente removido (modo demo)!');
            }
          }
        }
      ]
    );
  }

  useEffect(() => {
    buscarClientes();
  }, []);

  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.btnCadastrar, loading && styles.btnDisabled]} 
                    onPress={() => onNavigateToForm ? onNavigateToForm() : criarNovoCliente()}
          disabled={loading}
        >
          <Text style={styles.txtBtnCadastrar}>
            ➕ Cadastrar Novo Cliente
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.btnAtualizar, loading && styles.btnDisabled]} 
          onPress={buscarClientes}
          disabled={loading}
        >
          <Text style={styles.txtBtnAtualizar}>
            🔄 {loading ? 'Carregando...' : 'Atualizar'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.lista}>
        {clientes.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {loading ? '⏳ Carregando...' : '📭 Nenhum cliente encontrado'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={clientes}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemId}>Cod.: {item.id}</Text>
                  <View style={styles.buttonGroup}>
                    <TouchableOpacity 
                      style={styles.btnEditar}
                      onPress={() => onNavigateToForm ? onNavigateToForm(item) : {}}
                    >
                      <Text style={styles.txtBtnEditar}>Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.btnApagar}
                      onPress={() => apagarCliente(item.id, item.nome)}
                    >
                      <Text style={styles.txtBtnApagar}>Excluir</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                
                <Text style={styles.itemNome}>{item.nome}</Text>
                <Text style={styles.itemText}>📄 CPF: {item.cpf}</Text>
                <Text style={styles.itemSaldo}>
                  💰 Saldo: R$ {item.saldo.toFixed(2)}
                </Text>
              </View>
            )}
            scrollEnabled={false}
          />
        )}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 10,
  },
  btnCadastrar: {
    flex: 1,
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnAtualizar: {
    flex: 1,
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnDisabled: {
    opacity: 0.6,
  },
  txtBtnCadastrar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  txtBtnAtualizar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  lista: {
    paddingHorizontal: 16,
    minHeight: 300,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    textAlign: 'center',
  },
  item: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemId: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
  },
  btnApagar: {
    backgroundColor: '#f44336',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  txtBtnApagar: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  itemNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  itemText: {
    fontSize: 14,
    color: '#666',
    marginVertical: 2,
  },
  itemSaldo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
    marginTop: 4,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  btnEditar: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  txtBtnEditar: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});