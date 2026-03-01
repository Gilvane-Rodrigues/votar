# 📋 Documentação - Rotas de Cadastro de Eleitores

## Base URL
```
http://localhost:5000/api/eleitores
```

---

## 1️⃣ Cadastrar Novo Eleitor (Durante a Votação)

### Endpoint
```
POST /api/eleitores
```

### Descrição
Cadastra um novo eleitor na tabela `eleitores` com status `votou = 'N'` (não votou).

### Campos Obrigatórios
- `nome` (string) - Nome completo do eleitor
- `cgm` (string) - CGM do eleitor (máx 20 caracteres)
- `serie` (string) - Série/Ano do eleitor

### Exemplo de Requisição
```bash
curl -X POST http://localhost:5000/api/eleitores \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "cgm": "12345",
    "serie": "3º Ano"
  }'
```

### Resposta de Sucesso (201)
```json
{
  "mensagem": "Eleitor cadastrado com sucesso",
  "eleitor": {
    "id": 1,
    "nome": "João Silva",
    "cgm": "12345",
    "serie": "3º Ano",
    "votou": false,
    "votouTexto": "N",
    "created_at": "2026-03-01T10:30:00.000Z"
  }
}
```

### Erros Possíveis
- **400**: CGM já cadastrado
- **400**: Campos obrigatórios faltando
- **500**: Erro ao cadastrar

---

## 2️⃣ Verificar se Eleitor Existe (por CGM)

### Endpoint
```
GET /api/eleitores/verificar/:cgm
```

### Descrição
Verifica se um eleitor existe no banco de dados usando o CGM. Útil antes de processar a votação.

### Parâmetro
- `cgm` (string) - CGM do eleitor

### Exemplo de Requisição
```bash
curl http://localhost:5000/api/eleitores/verificar/12345
```

### Resposta de Sucesso (200)
```json
{
  "encontrado": true,
  "eleitor": {
    "id": 1,
    "nome": "João Silva",
    "cgm": "12345",
    "serie": "3º Ano",
    "votou": false,
    "votouTexto": "N",
    "jaVotou": false
  }
}
```

### Resposta - Eleitor Não Encontrado (404)
```json
{
  "erro": "Eleitor não encontrado"
}
```

---

## 3️⃣ Marcar Eleitor como Votou

### Endpoint
```
PUT /api/eleitores/:id/marcar-voto
```

### Descrição
Marca um eleitor como já votou, alterando `votou` de `'N'` para `'S'`. Execute APÓS votação bem-sucedida.

### Parâmetro
- `id` (integer) - ID do eleitor

### Exemplo de Requisição
```bash
curl -X PUT http://localhost:5000/api/eleitores/1/marcar-voto
```

### Resposta de Sucesso (200)
```json
{
  "mensagem": "João Silva votou com sucesso!",
  "eleitor": {
    "id": 1,
    "nome": "João Silva",
    "cgm": "12345",
    "serie": "3º Ano",
    "votou": true,
    "votouTexto": "S"
  }
}
```

### Erros Possíveis
- **400**: Eleitor já votou
- **404**: Eleitor não encontrado
- **400**: ID inválido

---

## 4️⃣ Listar Todos os Eleitores (Admin)

### Endpoint
```
GET /api/eleitores
```

### Descrição
Lista todos os eleitores cadastrados. **Requer token de autenticação admin**.

### Headers Obrigatórios
```
Authorization: Bearer {token_admin}
```

### Exemplo de Requisição
```bash
curl -H "Authorization: Bearer seu_token_aqui" \
  http://localhost:5000/api/eleitores
```

### Resposta de Sucesso (200)
```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "cgm": "12345",
    "serie": "3º Ano",
    "votou": false,
    "votouTexto": "N",
    "created_at": "2026-03-01T10:30:00.000Z"
  },
  {
    "id": 2,
    "nome": "Maria Santos",
    "cgm": "12346",
    "serie": "2º Ano",
    "votou": true,
    "votouTexto": "S",
    "created_at": "2026-03-01T10:31:00.000Z"
  }
]
```

---

## 5️⃣ Atualizar Dados de Eleitor (Admin)

### Endpoint
```
PUT /api/eleitores/:id
```

### Descrição
Atualiza dados de um eleitor. **Requer token de autenticação admin**.

### Headers Obrigatórios
```
Authorization: Bearer {token_admin}
```

### Campos Atualizáveis
- `nome` (string)
- `cgm` (string)
- `serie` (string)
- `votou` (char: 'S' ou 'N')

### Exemplo de Requisição
```bash
curl -X PUT http://localhost:5000/api/eleitores/1 \
  -H "Authorization: Bearer seu_token_aqui" \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Pedro Silva",
    "serie": "2º Ano"
  }'
```

### Resposta de Sucesso (200)
```json
{
  "mensagem": "Eleitor atualizado com sucesso",
  "eleitor": {
    "id": 1,
    "nome": "João Pedro Silva",
    "cgm": "12345",
    "serie": "2º Ano",
    "votou": false,
    "votouTexto": "N"
  }
}
```

---

## 6️⃣ Deletar Eleitor (Admin)

### Endpoint
```
DELETE /api/eleitores/:id
```

### Descrição
Deleta um eleitor. **Requer token de autenticação admin**.

### Headers Obrigatórios
```
Authorization: Bearer {token_admin}
```

### Parâmetro
- `id` (integer) - ID do eleitor

### Exemplo de Requisição
```bash
curl -X DELETE http://localhost:5000/api/eleitores/1 \
  -H "Authorization: Bearer seu_token_aqui"
```

### Resposta de Sucesso (200)
```json
{
  "mensagem": "Eleitor João Silva deletado com sucesso"
}
```

---

## 📊 Fluxo de Votação Recomendado

1. **Eleitor chega na urna**
   - `GET /api/eleitores/verificar/:cgm` → Verifica se ele existe

2. **Se não existir:**
   - `POST /api/eleitores` → Cadastra novo eleitor com `votou = 'N'`

3. **Se já votou:**
   - Retorna erro: "Eleitor já votou"

4. **Se é novo ou ainda não votou:**
   - Mostra urna de votação

5. **Após votação bem-sucedida:**
   - `PUT /api/eleitores/:id/marcar-voto` → Marca como votou (`votou = 'S'`)

---

## 🔐 Estrutura da Tabela `eleitores`

```sql
CREATE TABLE eleitores (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  cgm VARCHAR(20) NOT NULL UNIQUE,
  serie VARCHAR(10) NOT NULL,
  votou CHAR(1) NOT NULL DEFAULT 'N' CHECK (votou IN ('S', 'N')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Campos
- **id**: Identificador único (auto-incremento)
- **nome**: Nome completo do eleitor
- **cgm**: CPF ou ID de cadastro do eleitor (único)
- **serie**: Série/Ano escolar
- **votou**: 'S' (sim) ou 'N' (não) - determina se já votou
- **created_at**: Data de criação do registro
- **updated_at**: Data da última atualização

---

## 📝 Exemplo Completo de Integração

```javascript
// 1. Verificar eleitor
async function verificarEleitor(cgm) {
  const response = await fetch(`/api/eleitores/verificar/${cgm}`);
  return await response.json();
}

// 2. Cadastrar novo eleitor
async function cadastrarEleitor(nome, cgm, serie) {
  const response = await fetch('/api/eleitores', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, cgm, serie })
  });
  return await response.json();
}

// 3. Marcar como votou
async function marcarVoto(idEleitor) {
  const response = await fetch(`/api/eleitores/${idEleitor}/marcar-voto`, {
    method: 'PUT'
  });
  return await response.json();
}

// Uso
const cgm = "12345";
const data = await verificarEleitor(cgm);

if (!data.encontrado) {
  // Cadastrar novo
  const novoEleitor = await cadastrarEleitor("João Silva", cgm, "3º Ano");
  return novoEleitor.eleitor.id;
} else if (data.eleitor.jaVotou) {
  // Eleitor já votou
  alert("Esse eleitor já votou!");
} else {
  // Pode votar
  return data.eleitor.id;
}

// Após votação bem-sucedida
const resultado = await marcarVoto(eleitorId);
console.log(resultado.mensagem);
```

---

## ✅ Status Códigos HTTP

| Código | Significado |
|--------|------------|
| 200 | Requisição bem-sucedida |
| 201 | Recurso criado com sucesso |
| 400 | Requisição inválida (erro do cliente) |
| 401 | Não autenticado |
| 403 | Acesso negado (não é admin) |
| 404 | Recurso não encontrado |
| 500 | Erro do servidor |

---

**Tudo pronto! ✅** O sistema de cadastro de eleitores está funcionando!
