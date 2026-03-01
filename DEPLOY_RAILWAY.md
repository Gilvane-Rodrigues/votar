# 🚀 Guia de Deploy no Railway

## Passo 1: Preparar o Repositório GitHub

### 1.1 Criar repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em **"New"**
3. Nome: `votacao-gremial`
4. Descrição: "Sistema de votação para grêmio estudantil"
5. Deixe público
6. Clique em **"Create repository"**

### 1.2 Fazer push do código

```bash
# Na pasta do projeto
cd "Aulas 2026\Votacao"

# Inicializar git (se não tiver)
git init

# Adicionar todos os arquivos
git add .

# Fazer primeiro commit
git commit -m "Sistema de votação gremial - versão inicial"

# Renomear branch para main
git branch -M main

# Adicionar repositório remoto
git remote add origin https://github.com/SEU_USUARIO/votacao-gremial.git

# Fazer push
git push -u origin main
```

## Passo 2: Criar Conta no Railway

1. Acesse [railway.app](https://railway.app)
2. Clique em **"Start Project"**
3. Escolha **"Deploy from GitHub"**
4. Autorize o Railway a acessar sua conta GitHub
5. Selecione o repositório `votacao-gremial`

## Passo 3: Configurar Variáveis de Ambiente

### 3.1 No painel Railway

1. Abra seu projeto
2. Vá para a aba **"Variables"**
3. Adicione as seguintes variáveis:

```
PORT=5000
JWT_SECRET=uma-chave-super-secreta-e-aleatoria-2026
NODE_ENV=production
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/votacao?retryWrites=true&w=majority
```

### 3.2 Gerar VALUES seguros

**Para JWT_SECRET**, você pode usar um comando para gerar uma string aleatória:

```bash
# No terminal
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copie o resultado e cole em `JWT_SECRET`

**Para MONGODB_URI**, use uma das opções:

**Opção A: MongoDB Atlas (Recomendado)**
1. Vá para [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Crie uma conta gratuita
3. Crie um cluster
4. Clique em "Connect"
5. Copie a connection string
6. Substitua `<username>` e `<password>`
7. Cole em Railway

**Opção B: Railway MongoDB (Mais Fácil)**
1. No Railway, clique em **"+ Create New Service"**
2. Escolha **"MongoDB"**
3. Conecte o serviço ao seu projeto
4. Railway gerará automaticamente a URI

## Passo 4: Deploy

### 4.1 Deploy Manual

1. Railway detectará automaticamente que é Node.js
2. Usará o `Dockerfile` que criamos
3. Clique em **"Deploy"**

### 4.2 Deploy Automático

1. Cada vez que você fizer `git push` para `main`
2. Railway fará deploy automático
3. Veja o status na aba **"Deployments"**

## Passo 5: Configurar Domínio (Opcional)

1. No Railway, vá para **"Settings"**
2. Procure por **"Public URL"**
3. Railway gerará uma URL aleatória tipo: `votacao-production.up.railway.app`
4. Ou configure um domínio customizado

## 🎉 Pronto!

Seu site está ao vivo! 🚀

Acesse:
```
https://seu-projeto.up.railway.app
```

## Verificar Status

1. Abra o painel Railway
2. Veja logs em tempo real
3. Monitore performance
4. Configure alertas

## Troubleshooting de Deploy

### Erro: "Build failed"

Verifique:
- ✓ `package.json` está na raiz
- ✓ `Dockerfile` está correto
- ✓ Todas as dependências estão listadas em `package.json`

```bash
# Para verificar localmente:
docker build -t votacao:test .
docker run -p 5000:5000 votacao:test
```

### Erro: "Cannot connect to MongoDB"

- ✓ Verifique `MONGODB_URI` em variáveis
- ✓ IP do MongoDB tem acesso liberado
- ✓ No MongoDB Atlas, vá a "Network Access" e adicione `0.0.0.0/0`

### Erro: "Port is already in use"

Railway gerencia portas automaticamente. Remova `PORT` das variáveis e deixe Railway gerenciar.

### Aplicação lenta/timeout

- ✓ Aumentar na aba "Settings" > "Compute"
- ✓ Otimizar queries do MongoDB
- ✓ Adicionar índices no banco

## Monitoramento

No painel Railway você vê:
- 📊 Uso de CPU/Memória
- 📈 Requisições por segundo
- 📉 Tempo de resposta
- 🔴 Erros e logs
- 📅 Histórico de deploys

## Manutenção

### Resetar dados do BD (sem perder aplicação)

```bash
# Via MongoDB Atlas
# Selecione o cluster e clique em "Delete Database"
```

### Fazer backup dos dados

```bash
# Via MongoDB Atlas
# Collections > Export Collection
```

### Updates e patches

1. Desenvolva localmente
2. Teste com `npm test`
3. Faça commit: `git commit -m "descrição"`
4. Push: `git push`
5. Railway faz deploy automaticamente

## Próximo Passo

Depois do deploy:

1. ✅ Teste em produção
2. ✅ Convide amigos a votar
3. ✅ Monitore os resultados
4. ✅ Congratulations! 🎉

---

## Links Úteis

- [Railway Docs](https://docs.railway.app)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [GitHub](https://github.com)
- [Node.js Docs](https://nodejs.org/docs)

---

**Seu projeto está pronto para o mundo! 🌍🗳️**
