const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function setupEleitoresTable() {
  try {
    console.log('� Recriando tabela eleitores...\n');

    // Dropar tabela antiga se existir
    const dropTable = await pool.query(`
      DROP TABLE IF EXISTS eleitores CASCADE;
    `);
    console.log('🗑️  Tabela antiga removida');

    // Criar tabela nova
    const createTable = await pool.query(`
      CREATE TABLE IF NOT EXISTS eleitores (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(255) NOT NULL,
        cgm VARCHAR(20) NOT NULL UNIQUE,
        serie VARCHAR(10) NOT NULL,
        votou CHAR(1) NOT NULL DEFAULT 'N' CHECK (votou IN ('S', 'N')),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Tabela eleitores criada com sucesso');

    // Criar índices
    const createIndexes = await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_eleitores_cgm ON eleitores(cgm);
      CREATE INDEX IF NOT EXISTS idx_eleitores_votou ON eleitores(votou);
      CREATE INDEX IF NOT EXISTS idx_eleitores_serie ON eleitores(serie);
    `);
    console.log('✅ Índices criados');

    // Testar inserção
    console.log('\n🧪 Testando inserção de eleitor...');
    const test = await pool.query(`
      INSERT INTO eleitores (nome, cgm, serie, votou)
      VALUES ('Teste Eleitor', 'TEST001', '3º Ano', 'N')
      RETURNING id, nome, cgm, serie, votou;
    `);

    if (test.rows.length > 0) {
      const eleitor = test.rows[0];
      console.log('✅ Inserção bem-sucedida!');
      console.log(`   ID: ${eleitor.id}`);
      console.log(`   Nome: ${eleitor.nome}`);
      console.log(`   CGM: ${eleitor.cgm}`);
      console.log(`   Série: ${eleitor.serie}`);
      console.log(`   Votou: ${eleitor.votou}`);

      // Deletar registro de teste
      await pool.query('DELETE FROM eleitores WHERE id = $1', [eleitor.id]);
      console.log('\n✅ Registro de teste deletado');
    }

    console.log('\n✅ Tabela eleitores pronta para uso!');
    process.exit(0);
  } catch (erro) {
    console.error('\n❌ Erro:', erro.message);
    console.error('Stack:', erro.stack);
    process.exit(1);
  } finally {
    pool.end();
  }
}

setupEleitoresTable();
