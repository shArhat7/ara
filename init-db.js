const pool=require('./db');
const fs=require('node:fs');
(async()=>{try{await pool.query(fs.readFileSync(__dirname+'/schema.sql','utf8')); console.log('Schema ready');}catch(e){console.error('Init failed:',e.code||e.name);process.exitCode=1;}finally{await pool.end();}})();
