const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Banco de dados em memória (simples para testes)
let clientes = [
  { id: 1, nome: 'João Silva', cpf: '123.456.789-00', saldo: 1500.50 },
  { id: 2, nome: 'Maria Santos', cpf: '987.654.321-00', saldo: 2300.75 },
  { id: 3, nome: 'Pedro Oliveira', cpf: '456.789.123-00', saldo: 800.00 }
];

let usuarios = [
  { id: 1, nome: 'Admin Sistema', email: 'admin@festa.com', tipo: 'Administrador' },
  { id: 2, nome: 'João Operador', email: 'joao@festa.com', tipo: 'Operador' },
  { id: 3, nome: 'Maria Vendas', email: 'maria@festa.com', tipo: 'Vendedor' }
];

let proximoIdCliente = 4;
let proximoIdUsuario = 4;

// ========== ROTAS ==========

// GET - Listar todos os clientes
app.get('/clientes', (req, res) => {
  console.log('📋 GET /clientes');
  res.json(clientes);
});

// GET - Buscar cliente por ID
app.get('/clientes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const cliente = clientes.find(c => c.id === id);
  
  if (cliente) {
    console.log(`📄 GET /clientes/${id} - Encontrado`);
    res.json(cliente);
  } else {
    console.log(`❌ GET /clientes/${id} - Não encontrado`);
    res.status(404).json({ message: 'Cliente não encontrado' });
  }
});

// POST - Criar novo cliente
app.post('/clientes', (req, res) => {
  const { nome, cpf, saldo } = req.body;
  
  if (!nome || !cpf || saldo === undefined) {
    return res.status(400).json({ message: 'Dados incompletos' });
  }
  
  const novoCliente = {
    id: proximoIdCliente++,
    nome,
    cpf,
    saldo: parseFloat(saldo)
  };
  
  clientes.push(novoCliente);
  console.log('✅ POST /clientes - Cliente criado:', novoCliente);
  res.status(201).json(novoCliente);
});

// PUT - Atualizar cliente
app.put('/clientes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, cpf, saldo } = req.body;
  
  const index = clientes.findIndex(c => c.id === id);
  
  if (index === -1) {
    console.log(`❌ PUT /clientes/${id} - Não encontrado`);
    return res.status(404).json({ message: 'Cliente não encontrado' });
  }
  
  clientes[index] = {
    id,
    nome: nome || clientes[index].nome,
    cpf: cpf || clientes[index].cpf,
    saldo: saldo !== undefined ? parseFloat(saldo) : clientes[index].saldo
  };
  
  console.log('✏️ PUT /clientes/' + id + ' - Cliente atualizado:', clientes[index]);
  res.json(clientes[index]);
});

// DELETE - Excluir cliente
app.delete('/clientes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = clientes.findIndex(c => c.id === id);
  
  if (index === -1) {
    console.log(`❌ DELETE /clientes/${id} - Não encontrado`);
    return res.status(404).json({ message: 'Cliente não encontrado' });
  }
  
  const clienteRemovido = clientes.splice(index, 1)[0];
  console.log('🗑️ DELETE /clientes/' + id + ' - Cliente removido:', clienteRemovido);
  res.json({ message: 'Cliente removido com sucesso', cliente: clienteRemovido });
});

// ========== ROTAS DE USUÁRIOS ==========

// GET - Listar todos os usuários
app.get('/usuarios', (req, res) => {
  console.log('👥 GET /usuarios');
  res.json(usuarios);
});

// GET - Buscar usuário por ID
app.get('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);
  
  if (!usuario) {
    console.log(`❌ GET /usuarios/${id} - Não encontrado`);
    return res.status(404).json({ message: 'Usuário não encontrado' });
  }
  
  console.log('👤 GET /usuarios/' + id + ' - Usuario encontrado:', usuario);
  res.json(usuario);
});

// POST - Criar novo usuário
app.post('/usuarios', (req, res) => {
  const { nome, email, tipo } = req.body;
  
  if (!nome || !email || !tipo) {
    console.log('❌ POST /usuarios - Dados incompletos');
    return res.status(400).json({ message: 'Nome, email e tipo são obrigatórios' });
  }
  
  const novoUsuario = {
    id: proximoIdUsuario++,
    nome,
    email, 
    tipo
  };
  
  usuarios.push(novoUsuario);
  console.log('✅ POST /usuarios - Usuário criado:', novoUsuario);
  res.status(201).json(novoUsuario);
});

// PUT - Atualizar usuário
app.put('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, email, tipo } = req.body;
  const index = usuarios.findIndex(u => u.id === id);
  
  if (index === -1) {
    console.log(`❌ PUT /usuarios/${id} - Não encontrado`);
    return res.status(404).json({ message: 'Usuário não encontrado' });
  }
  
  if (nome) usuarios[index].nome = nome;
  if (email) usuarios[index].email = email;
  if (tipo) usuarios[index].tipo = tipo;
  
  console.log('✏️ PUT /usuarios/' + id + ' - Usuário atualizado:', usuarios[index]);
  res.json(usuarios[index]);
});

// DELETE - Excluir usuário
app.delete('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);
  
  if (index === -1) {
    console.log(`❌ DELETE /usuarios/${id} - Não encontrado`);
    return res.status(404).json({ message: 'Usuário não encontrado' });
  }
  
  const usuarioRemovido = usuarios.splice(index, 1)[0];
  console.log('🗑️ DELETE /usuarios/' + id + ' - Usuário removido:', usuarioRemovido);
  res.json({ message: 'Usuário removido com sucesso', usuario: usuarioRemovido });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(50));
  console.log(`🚀 API rodando em http://localhost:${PORT}`);
  console.log(`📱 Use este IP no app: http://SEU_IP_LOCAL:${PORT}`);
  console.log('='.repeat(50));
  console.log('\n💡 Para descobrir seu IP:');
  console.log('   Windows: ipconfig');
  console.log('   Procure por "Endereço IPv4" na rede Wi-Fi\n');
});
