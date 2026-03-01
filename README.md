# Sistema de Votação para Grêmio Estudantil

Um sistema completo de votação eletrônica para eleições de grêmio estudantil com interface similar à urna eletrônica brasileira.

## Features

✅ **Cadastro de Eleitor** - Registro seguro de novos votantes
✅ **Cadastro de Candidato** - Gerenciamento de candidatos por cargo
✅ **Urna Eletrônica** - Interface intuitiva para votação
✅ **Painel Admin** - Resultados em tempo real com gráficos
✅ **Autenticação JWT** - Segurança na autenticação
✅ **Socket.io** - Atualização em tempo real dos resultados
✅ **Responsivo** - Funciona em desktop, tablet e mobile

## Tecnologias Utilizadas

**Backend:**
- Node.js + Express
- MongoDB
- JWT para autenticação
- Socket.io para comunicação em tempo real
- bcryptjs para hash de senhas

**Frontend:**
- HTML5
- CSS3 (Responsivo)
- JavaScript Vanilla
- Socket.io client

**Deploy:**
- Docker
- Railway

## Instalação Local

### Pré-requisitos
- Node.js 14+ instalado
- MongoDB instalado e rodando
- npm ou yarn

### Passos

1. **Clone ou extraia o projeto**
```bash
cd "Aulas 2026/Votacao"
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
```

Edite o arquivo `.env` e configure:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/votacao
JWT_SECRET=sua_chave_secreta_muito_segura
NODE_ENV=development
```

4. **Inicie o servidor**
```bash
npm start
```

O servidor estará rodando em `http://localhost:5000`

### Usando Docker Compose

Se preferir usar Docker:

```bash
docker-compose up -d
```

Isto irá iniciar:
- MongoDB (porta 27017)
- Aplicação (porta 5000)

## Uso

### 1. Cadastro de Eleitor
- Acesse a página inicial
- Clique em "Cadastro"
- Preencha todos os dados (nome, matrícula, email, série)
- Crie uma senha
- Clique em "Cadastrar"

### 2. Cadastro de Candidato
- Acesse como admin
- Vá para a aba "Candidatos"
- Clique em "+ Novo Candidato"
- Preencha com número, nome, cargo e proposta
- Clique em "Salvar"

### 3. Votação
- Faça login com sua matrícula
- Selecione um cargo
- Escolha o candidato desejado
- Clique em "Confirmar Voto"
- Seu voto será registrado

### 4. Acompanhar Resultados
- Após votar, você será redirecionado ao painel admin
- Veja os resultados em tempo real
- Monitore a taxa de votação
- Visualize votos por cargo

## Estrutura do Projeto

```
votacao/
├── models/
│   ├── User.js           # Schema do eleitor
│   ├── Candidate.js      # Schema do candidato
│   └── Vote.js           # Schema do voto
├── routes/
│   ├── auth.js           # Autenticação e registro
│   ├── candidates.js     # CRUD de candidatos
│   ├── votes.js          # Registro e resultado de votos
│   └── admin.js          # Dashboard e estatísticas
├── middleware/
│   └── auth.js           # Middleware de autenticação
├── public/
│   ├── index.html        # Página principal
│   ├── css/
│   │   └── style.css     # Estilos
│   └── js/
│       └── app.js        # Lógica do frontend
├── server.js             # Arquivo principal
├── package.json
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Autenticação
- `POST /api/auth/register` - Registrar novo eleitor
- `POST /api/auth/login` - Login
- `GET /api/auth/verify` - Verificar token

### Candidatos
- `GET /api/candidates` - Listar todos
- `GET /api/candidates/cargo/:cargo` - Listar por cargo
- `POST /api/candidates` - Criar novo
- `PUT /api/candidates/:id` - Atualizar
- `DELETE /api/candidates/:id` - Deletar

### Votos
- `POST /api/votes` - Registrar voto
- `GET /api/votes/resultados` - Obter resultados

### Admin
- `GET /api/admin/dashboard` - Estatísticas gerais
- `GET /api/admin/eleitores` - Listar eleitores
- `GET /api/admin/vencedores` - Obter vencedores
- `POST /api/admin/resetar` - Resetar votação
- `GET /api/admin/exportar/json` - Exportar resultados

## Deploy no Railway

### 1. Criar conta no Railway
Acesse [railway.app](https://railway.app)

### 2. Conectar repositório
- Clique em "Create New Project"
- Selecione "Deploy from GitHub"
- Conecte seu repositório

### 3. Configurar variáveis de ambiente
No painel do Railway:
- `JWT_SECRET` - Sua chave secreta
- `MONGODB_URI` - URI do MongoDB Atlas ou Railway MongoDB

### 4. Deploy
O Railway fará o deploy automaticamente quando você fizer push para main

## Cargos Disponíveis

- Presidente
- Vice-Presidente
- Secretário
- Tesoureiro

## Segurança

✓ Senhas com hash básico bcryptjs
✓ Autenticação JWT
✓ Um voto por eleitor
✓ Validação de entrada
✓ CORS configurado

## Melhorias Futuras

- [ ] Suporte a biometria
- [ ] Impressão de comprovante de voto
- [ ] Auditoria completa de votos
- [ ] Sistema de comunicadores
- [ ] QR Code para acesso
- [ ] Dashboard em tempo real com WebSocket
- [ ] Email de confirmação
- [ ] 2FA (Autenticação de dois fatores)

## Troubleshooting

**Erro de conexão MongoDB:**
- Certifique-se que MongoDB está rodando
- Verifique a URI no `.env`

**Erro 401 ao fazer login:**
- Verifique se as credenciais estão corretas
- Certifique-se que o usuário foi registrado

**Socket.io não está funcionando:**
- Verifique firewall
- Certifique-se que a porta 5000 está liberada

## Licença

MIT

## Suporte

Para dúvidas ou problemas, abra uma issue no repositório.

---

Desenvolvido com ❤️ para eleições de grêmio estudantil
