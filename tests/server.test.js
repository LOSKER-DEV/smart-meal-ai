import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer,securityHeaders} from '../server.js';

test('security headers are restrictive',()=>{
  const headers=securityHeaders();
  assert.match(headers['Content-Security-Policy'],/default-src 'self'/);
  assert.match(headers['Content-Security-Policy'],/frame-ancestors 'none'/);
  assert.equal(headers['X-Content-Type-Options'],'nosniff');
});

test('server serves app, health, traversal protection, and AI-disabled response',async()=>{
  const previous=process.env.AI_API_KEY;
  delete process.env.AI_API_KEY;
  const server=createServer();
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base=`http://127.0.0.1:${server.address().port}`;
  try{
    const home=await fetch(base+'/');
    assert.equal(home.status,200);
    assert.match(await home.text(),/Smart Meal AI/);
    assert.equal(home.headers.get('x-content-type-options'),'nosniff');
    assert.deepEqual(await (await fetch(base+'/healthz')).json(),{ok:true});
    const traversal=await fetch(base+'/%2e%2e/server.js');
    assert.ok([403,404].includes(traversal.status));
    const ai=await fetch(base+'/api/ai/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({calories:700})});
    assert.equal(ai.status,501);
  }finally{
    await new Promise(resolve=>server.close(resolve));
    if(previous!==undefined)process.env.AI_API_KEY=previous;
  }
});
