# Guia de Iniciação Rápida - Sistema de Votação

## Para Começar Rapidamente

### Opção 1: Desenvolvimento Local (Recomendado)

1. **Inicie o servidor**
```bash
npm start
```

2. **Acesse no navegador**
```
http://localhost:5000
```

3. **Popule dados iniciais** (em outro terminal)
```bash
node scripts/seed.js
```

### Opção 2: Com Docker Compose

```bash
docker-compose up -d
```

Isto irá:
- ✓ Criar container MongoDB
- ✓ Criar container da aplicação
- ✓ Expor na porta 5000

## Fluxo de Uso

### 1️⃣ PREPARAÇÃO (Admin)

1. Acesse o terminal e populate dados iniciais:
```bash
node scripts/seed.js
```

2. Você verá:
```
8 candidatos inseridos com sucesso!
  11 - João Silva (Presidente)
  12 - Maria Santos (Presidente)
  ...
```

### 2️⃣ CADASTRO DE ELEITORES

1. Abra `http://localhost:5000`
2. Clique em "Cadastro"
3. Preencha:
   - Nome completo
   - Matrícula
   - Email
   - Série (6º a 3º Médio)
   - Senha segura

4. Clique em "Cadastrar"
5. Serão redirecionados para votação

### 3️⃣ VOTAÇÃO

1. Sistema mostra automaticamente a urna eletrônica
2. Selecione um cargo (Presidente, Vice, Secretário, Tesoureiro)
3. Clique no candidato desejado
4. Opções adicionais:
   - **Voto em Branco**: Clique no botão
   - **Voto Nulo**: Clique no botão
5. Clique em "Confirmar Voto"
6. ✓ Voto registrado!

### 4️⃣ ACOMPANHAMENTO (Admin)

Para acessar o painel admin:

1. Crie uma conta de teste
2. Faça sua votação
3. Será redirecionado ao painel admin
4. Veja em tempo real:
   - Total de eleitores
   - Votantes até agora
   - Percentual de votação
   - Resultados por cargo
   - Gráficos de votação

Abas disponíveis:
- **Dashboard**: Estatísticas gerais
- **Candidatos**: Gerenciar candidatos
- **Eleitores**: Listar todos os votantes
- **Histórico**: Ver histórico de votos

## Estrutura de Dados

### Eleitor (User)
```javascript
{
  nome: String,
  matricula: String (único),
  email: String (único),
  senha: String (hasheada),
  serie: String,
  jaVotou: Boolean,
  dataVoto: Date
}
```

### Candidato
```javascript
{
  numero: String (único),
  nome: String,
  cargo: String,
  proposta: String,
  votos: Number
}
```

### Voto (Vote)
```javascript
{
  usuario_id: ObjectId,
  candidato_id: ObjectId,
  cargo: String,
  datavoto: Date
}
```

## URLs Importantes

| Página | URL | Descrição |
|--------|-----|-----------|
| Home | `http://localhost:5000` | Página inicial |
| API Base | `http://localhost:5000/api` | Base da API |
| MongoDB | `mongodb://localhost:27017` | Banco de dados |

## Variáveis de Ambiente (.env)

```env
PORT=5000                                      # Porto da aplicação
MONGODB_URI=mongodb://localhost:27017/votacao  # URI do MongoDB
JWT_SECRET=sua_chave_secreta_muito_segura     # Chave JWT
NODE_ENV=development                           # Ambiente
```

## Comandos Úteis

```bash
# Iniciar server em modo desenvolvimento
npm run dev

# Listar erro de segurança (vulnerabilidades)
npm audit

# Ver pacotes desatualizados
npm outdated

# Atualizar pacotes
npm update

# Limpar instâncias de node
taskkill /F /IM node.exe  # Windows
# ou
killall node              # Linux/Mac
```

## Troubleshooting

### Porta 5000 já está em uso
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5000
kill -9 <PID>
```

### MongoDB não conecta
```bash
# Verificar se MongoDB está rodando
# Windows: Services -> MongoDB
# Linux: systemctl status mongod
```

### Cache do navegador
- Limpe cache: `Ctrl+Shift+Del`
- Ou use modo privado/incógnito

## Dicas

✅ **Use nomes únicos de matrícula** para cadastro de teste
✅ **Popule candidatos primeiro** com `node scripts/seed.js`
✅ **Use diferentes dispositivos** para testar multi-usuario
✅ **Monitore console.log** para debug (F12 -> Console)

## Próximos Passos

1. ✅ Projeto criado
2. ✅ Dependências instaladas
3. 📝 Customize candidatos
4. 🚀 Faça login e teste
5. 📊 Acompanhe resultados em tempo real
6. 🚁 Deploy no Railway

## Deploy no Railway

### 1. Preparar repositório GitHub

```bash
git init
git add .
git commit -m "Sistema de votação gremial"
git branch -M main
git remote add origin https://github.com/seu-usuario/votacao.git
git push -u origin main
```

### 2. Conectar ao Railway

1. Acesse [railway.app](https://railway.app)
2. Clique em "Create New Project"
3. Escolha "Deploy from GitHub"
4. Selecione seu repositório

### 3. Configurar Variáveis

No painel Railway, adicione:
- `JWT_SECRET`: Sua chave secreta segura
- `MONGODB_URI`: MongoDB Atlas connection string

### 4. Deploy

Railway fará deploy automaticamente!

---

Qualquer dúvida, consulte o README.md

Happy Voting! 🗳️
