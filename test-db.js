const { Pool } = require('pg');
require('dotenv').config();

console.log('🔍 Testando conexão com o banco de dados...\n');
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Carregado' : '❌ NÃO carregado');
console.log('NODE_ENV:', process.env.NODE_ENV);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

pool.query('SELECT NOW()', (err, result) => {
  if (err) {
    console.error('❌ Erro ao conectar:', err.message);
    console.error('Detalhes:', err);
  } else {
    console.log('✅ Conexão bem-sucedida!');
    console.log('Data/Hora do servidor:', result.rows[0]);
  }
  pool.end();
  process.exit(err ? 1 : 0);
});

setTimeout(() => {
  console.error('❌ Timeout - conexão não respondeu em 10 segundos');
  pool.end();
  process.exit(1);
}, 10000);
