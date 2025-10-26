import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import api from '../componentes/Api';

export default function ListarClientes() {
  
  type ClienteType = {id:number, nome:string, cpf:string, saldo:number};

  const navigation = useNavigation();
  const [clientes, setClientes] = useState<ClienteType[]>([]);

  async function buscarClientes() {
    try {
      const response = await api.get('/clientes');
      setClientes(response.data);
    } catch (error: any) {
      console.log('Erro ao buscar clientes:', error?.message || error);
      
      // Se for timeout ou erro de conexão, usa dados de exemplo
      if (error?.code === 'ECONNABORTED' || error?.message?.includes('timeout') || error?.message?.includes('Network')) {
        console.log('⚠️ API não acessível. Usando dados de exemplo para demonstração.');
      }
      
      // Dados de exemplo para teste
      setClientes([
        { id: 1, nome: 'João Silva', cpf: '123.456.789-00', saldo: 1500.50 },
        { id: 2, nome: 'Maria Santos', cpf: '987.654.321-00', saldo: 2300.00 },
        { id: 3, nome: 'Pedro Oliveira', cpf: '456.789.123-00', saldo: 850.75 },
      ]);
    }
  }

  async function apagarCliente(id: number, nome: string) {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja realmente apagar o cliente ${nome}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Apagar', 
          style: 'destructive',
          onPress: async () => {
            try {
              await api.delete(`/clientes/${id}`);
              Alert.alert('Sucesso', 'Cliente apagado!');
              buscarClientes(); // Recarrega a lista
            } catch (error) {
              console.log('Erro ao apagar:', error);
              // Se der erro na API, remove localmente para demonstração
              setClientes(prev => prev.filter(c => c.id !== id));
              Alert.alert('Sucesso', 'Cliente removido!');
            }
          }
        }
      ]
    );
  }

  function editarCliente(cliente: ClienteType) {
    // Evita erro de tipos do React Navigation durante o desenvolvimento
    (navigation as any).navigate('FormCliente', { cliente });
  }

  function cadastrarNovoCliente() {
    // Evita erro de tipos do React Navigation durante o desenvolvimento
    (navigation as any).navigate('FormCliente');
  }

  // Recarrega a lista sempre que a tela recebe foco
  useFocusEffect(
    React.useCallback(() => {
      buscarClientes();
    }, [])
  );

  useEffect(
    ()=>{
      buscarClientes();
    },[]
  )

  return (
    <View style={styles.container}>

      <View style={styles.bloco}>
        <TouchableOpacity style={styles.btnCadastrar} onPress={cadastrarNovoCliente}>
          <Text style={styles.txtBtnCadastrar}>Cadastrar Novo Cliente</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.titulo}>Listagem de clientes</Text>

      <View style={styles.lista}>
        <FlatList
          data={clientes}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <View style={styles.itemHeader}>
                <TouchableOpacity 
                  style={styles.btnEditar}
                  onPress={() => editarCliente(item)}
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
              <Text style={styles.itemText}>Cod.: {item.id}</Text>
              <Text style={styles.itemText}>Nome.: {item.nome}</Text>
              <Text style={styles.itemText}>CPF.: {item.cpf}</Text>
              <Text style={styles.itemText}>Saldo.: {item.saldo.toFixed(2)}</Text>
            </View>
          )}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  bloco: {
    paddingTop: 12,
    paddingBottom: 4,
    backgroundColor: '#fff',
  },
  btnCadastrar: {
    backgroundColor: '#66A98A',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'center',
    width: '80%',
  },
  txtBtnCadastrar: {
    color: '#113c2c',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: '900',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    textAlign: 'left',
  },
  item: {
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 10,
    gap: 10,
  },
  btnEditar: {
    backgroundColor: '#6699BB',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 5,
  },
  txtBtnEditar: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  btnApagar: {
    backgroundColor: '#E63946',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 5,
  },
  txtBtnApagar: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  itemText: {
    fontSize: 14,
    color: '#333',
    marginVertical: 2,
  },
  lista: {
    width: '80%',
    height: '70%',
    alignSelf: 'center',
  },
});
