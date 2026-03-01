const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function fixDatabase() {
  try {
    console.log('🔧 Corrigindo estrutura do banco de dados...\n');

    // Criar sequência para auto-increment do id
    const seq = await pool.query(`
      CREATE SEQUENCE IF NOT EXISTS candidatos_id_seq 
      START WITH 1 
      INCREMENT BY 1 
      NO MINVALUE 
      NO MAXVALUE 
      CACHE 1;
    `);
    console.log('✅ Sequência criada/verificada');

    // Adicionar DEFAULT à coluna id
    const alter = await pool.query(`
      ALTER TABLE candidatos 
      ALTER COLUMN id SET DEFAULT nextval('candidatos_id_seq');
    `);
    console.log('✅ Coluna ID agora tem auto-increment');

    // Testar inserção
    console.log('\n🧪 Testando inserção de candidato...');
    const test = await pool.query(`
      INSERT INTO candidatos (nome, serie, vice_presidente, chapa, proposta, total_votos)
      VALUES ('Teste', '3º Ano', 'Vice Teste', '1', 'Proposta Teste', 0)
      RETURNING id, nome, chapa;
    `);

    if (test.rows.length > 0) {
      console.log('✅ Inserção bem-sucedida!');
      console.log('   ID gerado:', test.rows[0].id);
      console.log('   Nome:', test.rows[0].nome);
      console.log('   Chapa:', test.rows[0].chapa);

      // Deletar o registro de teste
      await pool.query('DELETE FROM candidatos WHERE id = $1', [test.rows[0].id]);
      console.log('\n✅ Registro de teste deletado');
    }

    console.log('\n✅ Banco corrigido com sucesso!');
    process.exit(0);
  } catch (erro) {
    console.error('\n❌ Erro:', erro.message);
    console.error('Stack:', erro.stack);
    process.exit(1);
  } finally {
    pool.end();
  }
}

fixDatabase();
