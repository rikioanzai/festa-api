import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert, ScrollView } from 'react-native';
import api from './componentes/Api';

export default function UsuariosScreen() {
  
  type UsuarioType = {id: number, nome: string, email: string, tipo: string};

  const [usuarios, setUsuarios] = useState<UsuarioType[]>([]);
  const [loading, setLoading] = useState(false);

  async function buscarUsuarios() {
    setLoading(true);
    try {
      console.log('🔍 Buscando usuários na API...');
      const response = await api.get('/usuarios');
      setUsuarios(response.data);
      console.log('✅ Usuários carregados:', response.data.length);
    } catch (error: any) {
      console.log('❌ Erro ao buscar usuários:', error?.message || error);
      
      // Dados de exemplo para demonstração
      console.log('⚠️ Usando dados de exemplo');
      setUsuarios([
        { id: 1, nome: 'Admin Sistema (Demo)', email: 'admin@festa.com', tipo: 'Administrador' },
        { id: 2, nome: 'João Operador (Demo)', email: 'joao@festa.com', tipo: 'Operador' },
        { id: 3, nome: 'Maria Vendas (Demo)', email: 'maria@festa.com', tipo: 'Vendedor' },
      ]);
      
      Alert.alert(
        'Aviso', 
        'API não está acessível. Mostrando dados de exemplo.\n\nVerifique se:\n1. O servidor backend está rodando\n2. O IP na configuração está correto'
      );
    } finally {
      setLoading(false);
    }
  }

  async function criarNovoUsuario() {
    try {
      const novoUsuario = {
        nome: `Novo Usuario ${Date.now()}`,
        email: `user${Math.floor(Math.random() * 1000)}@festa.com`,
        tipo: 'Operador'
      };
      
      console.log('➕ Criando usuário:', novoUsuario);
      const response = await api.post('/usuarios', novoUsuario);
      Alert.alert('Sucesso', 'Usuário criado com sucesso!');
      buscarUsuarios();
    } catch (error) {
      console.log('❌ Erro ao criar:', error);
      Alert.alert('Erro', 'Não foi possível criar o usuário');
    }
  }

  async function apagarUsuario(id: number, nome: string) {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja apagar o usuário ${nome}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Apagar', 
          style: 'destructive',
          onPress: async () => {
            try {
              await api.delete(`/usuarios/${id}`);
              Alert.alert('Sucesso', 'Usuário apagado!');
              buscarUsuarios();
            } catch (error) {
              console.log('❌ Erro ao apagar:', error);
              setUsuarios(prev => prev.filter(u => u.id !== id));
              Alert.alert('Sucesso', 'Usuário removido (modo demo)!');
            }
          }
        }
      ]
    );
  }

  useEffect(() => {
    buscarUsuarios();
  }, []);

  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.btnCadastrar, loading && styles.btnDisabled]} 
          onPress={criarNovoUsuario}
          disabled={loading}
        >
          <Text style={styles.txtBtnCadastrar}>
            ➕ Criar Usuário Teste
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.btnAtualizar, loading && styles.btnDisabled]} 
          onPress={buscarUsuarios}
          disabled={loading}
        >
          <Text style={styles.txtBtnAtualizar}>
            🔄 {loading ? 'Carregando...' : 'Atualizar'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.lista}>
        {usuarios.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {loading ? '⏳ Carregando...' : '📭 Nenhum usuário encontrado'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={usuarios}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemId}>#{item.id}</Text>
                  <TouchableOpacity 
                    style={styles.btnApagar}
                    onPress={() => apagarUsuario(item.id, item.nome)}
                  >
                    <Text style={styles.txtBtnApagar}>🗑️ Excluir</Text>
                  </TouchableOpacity>
                </View>
                
                <Text style={styles.itemNome}>{item.nome}</Text>
                <Text style={styles.itemText}>📧 Email: {item.email}</Text>
                <Text style={styles.itemTipo}>
                  🏷️ Tipo: {item.tipo}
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
    backgroundColor: '#FF9800',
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
  itemTipo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF9800',
    marginTop: 4,
  },
});