-- Criação das tabelas para o sistema de votação

-- Tabela de Usuários (Eleitores)
CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    matricula VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    serie VARCHAR(50) NOT NULL,
    ja_votou BOOLEAN DEFAULT FALSE,
    data_voto TIMESTAMP DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Candidatos
CREATE TABLE IF NOT EXISTS candidatos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    serie VARCHAR(50) NOT NULL,
    vice_presidente VARCHAR(255) NOT NULL,
    chapa VARCHAR(100) NOT NULL,
    proposta TEXT NOT NULL,
    total_votos INTEGER DEFAULT 0,
    foto_presidente BYTEA,
    foto_vice_presidente BYTEA,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Votos
CREATE TABLE IF NOT EXISTS votos (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    candidato_id INTEGER NOT NULL REFERENCES candidatos(id) ON DELETE CASCADE,
    data_voto TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_usuarios_matricula ON usuarios(matricula);
CREATE INDEX IF NOT EXISTS idx_usuarios_ja_votou ON usuarios(ja_votou);
CREATE INDEX IF NOT EXISTS idx_candidatos_chapa ON candidatos(chapa);
CREATE INDEX IF NOT EXISTS idx_votos_usuario ON votos(usuario_id);
CREATE INDEX IF NOT EXISTS idx_votos_candidato ON votos(candidato_id);

-- Mensagem de sucesso
SELECT 'Tabelas criadas com sucesso!' as mensagem;
