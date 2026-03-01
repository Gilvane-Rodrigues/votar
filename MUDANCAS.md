🔄 MUDANÇAS IMPLEMENTADAS - Sistema de Votação

## ✅ Modificações Realizadas

### 1. BANCO DE DADOS - MongoDB → PostgreSQL (Neon)
**Antes:** MongoDB local
**Depois:** PostgreSQL Neon Cloud
✓ String de conexão já configurada em .env
✓ Arquivo init.sql criado para criar estrutura

### 2. ESTRUTURA DO BANCO DE DADOS

#### Tabela USUARIOS (Eleitores)
```sql
- id (SERIAL PRIMARY KEY)
- nome (VARCHAR)
- matricula (VARCHAR UNIQUE)
- email (VARCHAR UNIQUE)
- senha (VARCHAR) - hash com bcryptjs
- serie (VARCHAR)
- ja_votou (BOOLEAN)
- data_voto (TIMESTAMP)
```

#### Tabela CANDIDATOS
```sql
- id (SERIAL PRIMARY KEY)
- nome (VARCHAR) - Nome do presidente
- vice_presidente (VARCHAR) - Nome do vice
- serie (VARCHAR)
- chapa (VARCHAR) - Número/Identificação da chapa
- proposta (TEXT)
- total_votos (INTEGER)
- foto_presidente (BYTEA) - Imagem em bytes
- foto_vice_presidente (BYTEA) - Imagem em bytes
```

#### Tabela VOTOS
```sql
- id (SERIAL PRIMARY KEY)
- usuario_id (INTEGER FK)
- candidato_id (INTEGER FK)
- data_voto (TIMESTAMP)
```

### 3. AUTENTICAÇÃO

#### Login Admin (FIXO)
**Usuario:** abilioCarneiro
**Senha:** #abilio2026@

O login admin funciona pelo endpoint `/api/auth/admin-login`

#### Login Eleitor
- Usa matrícula e senha
- Endpoint: `/api/auth/login`
- Gera token JWT com isAdmin: false

### 4. CAPTURA DE IMAGEM

#### Frontend (app.js)
- Função `converterImagemBase64()` converte arquivo para base64
- No modal de novo candidato, captura duas imagens:
  - Foto Presidente
  - Foto Vice-Presidente
- Imagens enviadas como base64 na requisição

#### Backend (routes/candidates.js)
```javascript
// Converte base64 para buffer
fotoPres = Buffer.from(foto_presidente.split(',')[1] || foto_presidente, 'base64')
// Armazena em BYTEA
```

#### Recuperação (GET /api/candidates)
```javascript
// Converte BYTEA de volta para base64
encode(foto_presidente, 'base64') as foto_presidente
```

#### Frontend (Exibição)
```html
<img src="data:image/jpeg;base64,${candidato.foto_presidente}" />
```

### 5. MODIFICAÇÕES NAS ROTAS

#### routes/auth.js
✅ POST `/api/auth/admin-login` - Login admin fixo
✅ POST `/api/auth/register` - Usa PostgreSQL
✅ POST `/api/auth/login` - Usa PostgreSQL
✅ GET `/api/auth/verify` - Verifica admin ou eleitor

#### routes/candidates.js
✅ GET `/api/candidates` - Lista com fotos em base64
✅ POST `/api/candidates` - Cria com BYTEA
✅ PUT `/api/candidates/:id` - Atualiza (admin only)
✅ DELETE `/api/candidates/:id` - Deleta (admin only)

#### routes/votes.js
✅ POST `/api/votes` - Registra voto (sem cargo)
✅ GET `/api/votes/resultados` - Resultados em tempo real
✅ GET `/api/votes/historico` - Histórico (admin only)

#### routes/admin.js
✅ GET `/api/admin/dashboard` - Estatísticas (admin only)
✅ GET `/api/admin/eleitores` - Listar eleitores (admin only)
✅ POST `/api/admin/resetar` - Resetar votação (admin only)
✅ GET `/api/admin/exportar/json` - Exportar (admin only)
✅ GET `/api/admin/vencedores` - Vencedor (admin only)

### 6. DEPENDÊNCIAS ATUALIZADAS

```json
{
  "pg": "^8.10.0"  // ← PostgreSQL (antes: mongoose)
}
```

*Removido:* mongoose, seus modelos, e dependências do MongoDB

### 7. MIGRATIONS / SETUP

#### Para criar as tabelas no Neon:

1. Abra o console SQL do Neon
2. Copie o conteúdo de `init.sql`
3. Execute o script
4. Pronto! Tabelas criadas

**OU** use um cliente como DBeaver:
```bash
psql 'postgresql://neondb_owner:npg_9BDpiVlJe5gX@ep-soft-sea-aiue1jj5-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require' < init.sql
```

### 7. ARQUIVO .env ATUALIZADO

```env
PORT=5000
DATABASE_URL=postgresql://neondb_owner:npg_9BDpiVlJe5gX@ep-soft-sea-aiue1jj5-pooler.c-4.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET=sua_chave_secreta_muito_segura_2026
NODE_ENV=development
ADMIN_USER=abilioCarneiro
ADMIN_PASSWORD=#abilio2026@
```

## 🚀 PRÓXIMOS PASSOS

### 1. Criar Estrutura do Banco
```bash
# Via psql
psql 'postgresql://...' < init.sql

# OU manualmente (PostgreSQL GUI):
# - Copiar conteúdo de init.sql
# - Executar no console
```

### 2. Iniciar a Aplicação
```bash
npm start
```

Acesse: `http://localhost:5000`

### 3. Fazer Login Admin
- Usuário: **abilioCarneiro**
- Senha: **#abilio2026@**
- Acesse painel admin

### 4. Cadastrar Primeiro Candidato
1. Vá para aba "Candidatos"
2. Clique "+ Novo Candidato"
3. Preencha dados
4. **Selecione fotos** dos candidatos (PNG ou JPG)
5. Clique "Salvar"

## 📋 FLUXO COMPLETO

```
1. Admin login (abilioCarneiro / #abilio2026@)
   ↓
2. Cadastra candidatos (com fotos)
   ↓
3. Eleitores se registram normalmente
   ↓
4. Eleitores fazem login e votam
   ↓
5. Admin acompanha em tempo real no dashboard
   ↓
6. Resultados aparecem com fotos dos candidatos
```

## 🔐 SEGURANÇA

✅ Senhas hashadas com bcryptjs (10 salt rounds)
✅ Autenticação JWT
✅ Admin fixo (não pode ser alterado sem código)
✅ Validação de entrada
✅ Um voto por eleitor
✅ Imagens armazenadas seguras (BYTEA)

## 📊 DADOS DE TESTE

1. Login Admin:
   - Usuario: abilioCarneiro
   - Senha: #abilio2026@

2. Criar eleitor de teste:
   - Nome: João Silva
   - Matrícula: 2026001
   - Email: joao@test.com
   - Série: 6º Ano
   - Senha: teste123

## ❌ REMOVIDOS

- ❌ MongoDB
- ❌ Mongoose
- ❌ Models (User.js, Candidate.js, Vote.js)
- ❌ docker-compose.yml (agora só precisa de Node)
- ❌ Scripts/seed.js (dados criados manualmente)
- ❌ Sistema de cargos (Presidente, Vice, etc)

## ✨ ADICIONADOS

- ✨ PostgreSQL Neon
- ✨ Login Admin fixo
- ✨ Captura de imagem base64
- ✨ Armazenamento BYTEA
- ✨ Exibição de fotos em base64
- ✨ Modal para novo candidato
- ✨ Sistema de chapa/número

## 🎯 CHECKLIST

- [x] Banco PostgreSQL configurado
- [x] String de conexão no .env
- [x] Tabelas criadas (init.sql)
- [x] Autenticação admin fixa
- [x] Captura de imagem (base64)
- [x] Armazenamento de fotos (BYTEA)
- [x] Exibição de fotos (base64 HTML)
- [x] Modal de novo candidato
- [x] Dependências atualizadas (pg)
- [ ] Criar tabelas (execute init.sql)
- [ ] Iniciar servidor (npm start)
- [ ] Testar login admin
- [ ] Testar cadastro de candidato com foto
- [ ] Testar votação
- [ ] Testar dashboard

---

**PRONTO!** 🎉 Sistema completamente migrado para PostgreSQL com login admin fixo, captura de fotos e tudo!

Próximo passo: Execute `init.sql` no Neon e inicie com `npm start`
