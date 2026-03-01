const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function fixCGMSize() {
  try {
    console.log('🔧 Ajustando tamanho do campo CGM...\n');

    // Alterando coluna CGM de VARCHAR(10) ou VARCHAR(20) para VARCHAR(50)
    const alterTable = await pool.query(`
      ALTER TABLE eleitores 
      ALTER COLUMN cgm TYPE VARCHAR(50);
    `);
    console.log('✅ Coluna CGM redimensionada para VARCHAR(50)');

    // Também ajustar o tamanho da série para VARCHAR(20)
    const alterSerie = await pool.query(`
      ALTER TABLE eleitores 
      ALTER COLUMN serie TYPE VARCHAR(20);
    `);
    console.log('✅ Coluna série redimensionada para VARCHAR(20)');

    console.log('\n✅ Alterações concluídas com sucesso!');
    
    process.exit(0);
  } catch (erro) {
    console.error('❌ Erro:', erro.message);
    process.exit(1);
  }
}

fixCGMSize();
