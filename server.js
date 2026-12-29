import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'public');
const port=Number(process.env.PORT||3000);
const host=process.env.HOST||'127.0.0.1';
const MAX_BODY=16_384;
const buckets=new Map();
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon'};

export function securityHeaders(){
  return {
    'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
    'X-Content-Type-Options':'nosniff',
    'Referrer-Policy':'no-referrer',
    'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
    'Cross-Origin-Opener-Policy':'same-origin'
  };
}
function send(res,status,body,type='application/json; charset=utf-8'){
  res.writeHead(status,{...securityHeaders(),'Content-Type':type,'Cache-Control':'no-store'});
  res.end(body);
}
function rateLimited(req){
  const key=req.socket.remoteAddress||'unknown',now=Date.now();
  const bucket=(buckets.get(key)||[]).filter(t=>now-t<60_000);
  bucket.push(now);buckets.set(key,bucket);
  return bucket.length>60;
}
async function readJson(req){
  const chunks=[];let size=0;
  for await(const chunk of req){size+=chunk.length;if(size>MAX_BODY)throw Object.assign(new Error('Request body too large'),{status:413});chunks.push(chunk)}
  try{return JSON.parse(Buffer.concat(chunks).toString('utf8')||'{}')}catch{throw Object.assign(new Error('Invalid JSON'),{status:400})}
}
function validateAiRequest(body){
  const calories=Number(body?.calories);
  const kind=body?.kind==='snack'?'snack':'meal';
  const ingredients=Array.isArray(body?.ingredients)?body.ingredients.slice(0,30).map(x=>String(x).slice(0,60)):[];
  const excluded=Array.isArray(body?.excluded)?body.excluded.slice(0,30).map(x=>String(x).slice(0,60)):[];
  if(!Number.isFinite(calories)||calories<50||calories>2500)throw Object.assign(new Error('calories must be between 50 and 2500'),{status:400});
  return {calories:Math.round(calories),kind,ingredients,excluded};
}

async function handleAi(req,res){
  if(!process.env.AI_API_KEY){
    return send(res,501,JSON.stringify({error:'Optional AI provider is not configured. The local recipe engine remains fully available.'}));
  }
  const input=validateAiRequest(await readJson(req));
  const apiUrl=process.env.AI_API_URL||'https://api.openai.com/v1/chat/completions';
  const model=process.env.AI_MODEL||'gpt-4o-mini';
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),20_000);
  try{
    const upstream=await fetch(apiUrl,{
      method:'POST',signal:controller.signal,
      headers:{'Content-Type':'application/json',Authorization:`Bearer ${process.env.AI_API_KEY}`},
      body:JSON.stringify({model,temperature:.8,messages:[
        {role:'system',content:'You are a recipe generator. Return JSON only. Never include tuna. Use whole eggs and full-fat yogurt when relevant. Use ordinary Saudi supermarket ingredients. Label nutrition and cost as estimates.'},
        {role:'user',content:JSON.stringify(input)}
      ]})
    });
    if(!upstream.ok)throw Object.assign(new Error('AI provider request failed'),{status:502});
    const data=await upstream.json();
    const content=data?.choices?.[0]?.message?.content;
    if(typeof content!=='string'||content.length>100_000)throw Object.assign(new Error('Invalid AI provider response'),{status:502});
    // Return as text data; clients must render with textContent, never innerHTML.
    return send(res,200,JSON.stringify({content}));
  }finally{clearTimeout(timeout)}
}

export function createServer(){
  return http.createServer(async(req,res)=>{
    try{
      if(rateLimited(req))return send(res,429,JSON.stringify({error:'Too many requests'}));
      const url=new URL(req.url||'/',`http://${req.headers.host||'localhost'}`);
      if(url.pathname==='/healthz')return send(res,200,JSON.stringify({ok:true}));
      if(url.pathname==='/api/ai/generate'){
        if(req.method!=='POST')return send(res,405,JSON.stringify({error:'Method not allowed'}));
        return await handleAi(req,res);
      }
      if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,JSON.stringify({error:'Method not allowed'}));
      const requested=url.pathname==='/'?'index.html':decodeURIComponent(url.pathname.slice(1));
      const file=path.resolve(root,requested);
      if(file!==root&&!file.startsWith(root+path.sep))return send(res,403,JSON.stringify({error:'Forbidden'}));
      const data=await readFile(file);
      res.writeHead(200,{...securityHeaders(),'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'public, max-age=300'});
      return res.end(req.method==='HEAD'?undefined:data);
    }catch(error){
      const status=error?.code==='ENOENT'?404:(error?.status||500);
      return send(res,status,JSON.stringify({error:status===500?'Internal server error':error.message}));
    }
  });
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  createServer().listen(port,host,()=>console.log(`Smart Meal AI listening on http://${host}:${port}`));
}
