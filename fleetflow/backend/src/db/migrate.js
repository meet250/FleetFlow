// import fs from 'fs';
// import path from 'path';
// import { fileURLToPath } from 'url';
// import { pool } from './pool.js';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// async function migrate() {
//   const schema = fs.readFileSync(path.join(__dirname,'schema.sql'),'utf8');
//   const seed = fs.readFileSync(path.join(__dirname,'seed.sql'),'utf8');

//   await pool.query(schema);

//   if(process.argv.includes('--seed')){
//     await pool.query(seed);
//   }

//   console.log('Migration complete');
//   process.exit(0);
// }

// migrate();
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from './pool.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function migrate() {
  try {
    console.log('Reading schema...');
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');

    console.log('Running schema...');
    await pool.query(schema);

    if (process.argv.includes('--seed')) {
      console.log('Running seed...');
      await pool.query(seed);
    }

    console.log('Migration complete');
  } catch (err) {
    console.error('Migration error:', err);
  } finally {
    await pool.end();
    process.exit(0);
  }
}

migrate();