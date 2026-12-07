const express=require('express');const app=express();
app.get('/',(req,res)=>res.send('CloudFiles is running'));
app.get('/info',(req,res)=>res.json({status:'ok',variant:process.env.STUDENT_VARIANT||'not-set'}));
app.get('/files',(req,res)=>res.json([{id:1,name:'report.pdf',mime_type:'application/pdf',size_kb:420},{id:2,name:'photo.png',mime_type:'image/png',size_kb:860},{id:3,name:'notes.txt',mime_type:'text/plain',size_kb:12}]));
app.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('CloudFiles started'));
