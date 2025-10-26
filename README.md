# 🎉 Sistema de Gestão de Festas

## 📁 Estrutura do Projeto

````
festa-api/
├── backend/           # API Express.js
│   ├── server.js     # Servidor principal
│   └── package.json  # Dependências do backend
├── frontend/         # App React Native
│   ├── ClientesScreen.tsx    # Tela de clientes
│   ├── componentes/
│   │   └── Api.js           # Configuração da API
│   └── package.json        # Dependências do frontend
└── # 🎉 Festa API - Sistema de Gestão de Festas

Sistema completo de gestão de festas com API REST em Node.js e aplicativo móvel em React Native.

## 📱 Funcionalidades

- **Gestão de Clientes**: Cadastro, edição, exclusão e listagem
- **Gestão de Usuários**: Controle completo de usuários do sistema
- **Interface Mobile**: App React Native com Expo
- **API RESTful**: Backend completo com Express.js

## 🚀 Como Executar

### Backend (API)
```bash
cd backend
npm install
npm start
````

A API estará disponível em: `http://localhost:3000`

### Frontend (App Mobile)

```bash
cd festa-expo-app
npm install
npx expo start
```

Use o QR Code para testar no Expo Go.

## 📋 Endpoints da API

### Clientes

- `GET /clientes` - Listar todos os clientes
- `POST /clientes` - Criar novo cliente
- `PUT /clientes/:id` - Atualizar cliente
- `DELETE /clientes/:id` - Excluir cliente

### Usuários

- `GET /usuarios` - Listar todos os usuários
- `POST /usuarios` - Criar novo usuário
- `PUT /usuarios/:id` - Atualizar usuário
- `DELETE /usuarios/:id` - Excluir usuário

## 🛠️ Tecnologias Utilizadas

### Backend

- Node.js
- Express.js
- CORS

### Frontend

- React Native
- Expo SDK 54
- TypeScript
- Axios

## 📦 Estrutura do Projeto

```
festa-api/
├── backend/           # API REST em Node.js
├── festa-expo-app/   # App móvel em React Native
└── frontend/         # Componentes web (futuro)
```

## 🎯 Próximos Passos

- [ ] Implementar autenticação
- [ ] Adicionar banco de dados
- [ ] Interface web admin
- [ ] Push notifications
- [ ] Relatórios e dashboards

## 👨‍💻 Desenvolvido por

Sistema desenvolvido para gestão eficiente de festas e eventos.

````

## 🚀 Como Executar

### Backend (API)

```bash
cd backend
npm install
npm start
````

O servidor rodará em: http://localhost:3000

### Frontend (React Native)

```bash
cd frontend
npm install
# Para Android:
npm run android
# Para iOS:
npm run ios
```

## 🧪 Como Testar o Sistema

### 1️⃣ **Testar o Backend (API)**

#### Iniciando o servidor:

```bash
cd backend
npm start
```

✅ Deve aparecer: "Servidor rodando na porta 3000"

#### Testando com o navegador:

Abra: http://localhost:3000/clientes
✅ Deve mostrar a lista de clientes em JSON

#### Testando com PowerShell:

```powershell
# Listar clientes
Invoke-RestMethod -Uri "http://localhost:3000/clientes" -Method GET

# Criar novo cliente
$body = @{
    nome = "Teste Usuario"
    cpf = "111.222.333-44"
    saldo = 500.00
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/clientes" -Method POST -Body $body -ContentType "application/json"
```

### 2️⃣ **Testar o Frontend (React Native)**

#### Para desenvolvimento web (mais fácil para testar):

```bash
cd frontend
npm install -g @expo/cli
npx create-expo-app --template blank-typescript festa-app
# Copie o ClientesScreen.tsx para o novo projeto Expo
```

#### Para React Native CLI:

```bash
cd frontend
npx react-native start
npx react-native run-android  # ou run-ios
```

### 3️⃣ **Teste Rápido com Postman ou Insomnia**

Importe essas requisições:

**GET** - Listar: `http://localhost:3000/clientes`
**POST** - Criar: `http://localhost:3000/clientes`
Body (JSON):

```json
{
  "nome": "João Teste",
  "cpf": "123.456.789-00",
  "saldo": 1000.5
}
```

**PUT** - Editar: `http://localhost:3000/clientes/1`
**DELETE** - Excluir: `http://localhost:3000/clientes/1`

## 📡 Endpoints Disponíveis

- `GET /clientes` - Listar todos
- `GET /clientes/:id` - Buscar por ID
- `POST /clientes` - Criar (body: {nome, cpf, saldo})
- `PUT /clientes/:id` - Atualizar (body: {nome, cpf, saldo})
- `DELETE /clientes/:id` - Excluir

## ✅ Status do Sistema

- ✅ Backend funcionando
- ✅ Frontend configurado
- ✅ Sem erros TypeScript
- ✅ Dependências instaladas
