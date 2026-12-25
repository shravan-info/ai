// Node.js 20+. Run: node server.mjs
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
const port=Number(process.env.PORT||3000);
const provider=process.env.AI_PROVIDER||'ollama';
const system='You are Smart Education, an HTML and CSS tutor. Answer clearly in English with accurate explanations and practical code examples. Focus on HTML and CSS. If unsure, say so. Explain how to use the code. Do not claim to run code.';
const allowed=new Set(['index.html','html.html','css.html','ask.html','ask.css','ask.js','tutor.js','tutor-extra.js','understand.js','style.css','mathematics.html','science.html','history.html','geography.html','notes.html','question-bank.html','resources.html','about.html']);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data))}
http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/api/chat'&&req.method==='POST'){
   let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>60000){json(res,413,{error:'Request too large'});return}}
   let body;try{body=JSON.parse(raw)}catch{json(res,400,{error:'Invalid request'});return}
   const msgs=body.messages;
   if(!Array.isArray(msgs)||!msgs.length||msgs.length>13||msgs.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>12000)||msgs.at(-1).role!=='user'){json(res,400,{error:'Invalid messages'});return}
   const messages=[{role:'system',content:system},...msgs];
   let answer;
   if(provider==='openai'){
    if(!process.env.OPENAI_API_KEY){json(res,503,{error:'AI provider is not configured.'});return}
    const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4o-mini',messages}),signal:AbortSignal.timeout(90000)});
    if(!r.ok)throw Error('Provider error');answer=(await r.json()).choices?.[0]?.message?.content;
   }else if(provider==='ollama'){
    const r=await fetch('http://127.0.0.1:11434/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OLLAMA_MODEL||'qwen2.5:3b',messages,stream:false}),signal:AbortSignal.timeout(120000)});
    if(!r.ok)throw Error('Provider error');answer=(await r.json()).message?.content;
   }else throw Error('Unknown provider');
   if(!answer)throw Error('Empty response');json(res,200,{answer});return;
  }
  if(req.method!=='GET'){json(res,405,{error:'Method not allowed'});return}
  const file=url.pathname==='/'?'index.html':url.pathname.slice(1);
  if(!allowed.has(file)){json(res,404,{error:'Not found'});return}
  const data=await readFile(path.join(root,file));res.writeHead(200,{'Content-Type':mime[path.extname(file)]});res.end(data);
 }catch{json(res,503,{error:'AI unavailable. Check the provider and server setup.'})}
}).listen(port,'127.0.0.1',()=>console.log('Open http://localhost:'+port));
