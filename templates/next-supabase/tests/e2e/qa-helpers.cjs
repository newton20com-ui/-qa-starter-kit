// eslint-disable-next-line @typescript-eslint/no-require-imports -- Node-only QA helper.
const http = require('node:http');
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Node-only QA helper.
const { randomUUID } = require('node:crypto');
function requireLocal(value, port) {
  const url = new URL(value);
  if (url.protocol !== 'http:' || !['localhost','127.0.0.1'].includes(url.hostname) || url.port !== String(port) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('QA must use an isolated loopback service');
  }
  return url.origin;
}
function environment() {
  return {
    base: requireLocal(process.env.QA_BASE_URL || 'http://127.0.0.1:3000', 3000),
    database: requireLocal(process.env.NEXT_PUBLIC_SUPABASE_URL, 54321),
  };
}
function account(role = 'user') {
  if (!/^[a-z][a-z0-9-]{0,30}$/.test(role)) throw new Error('Invalid fixture role');
  const id = randomUUID();
  return { name: 'QA '+role+' '+id, email: role+'-'+id+'@example.com', password: randomUUID()+'Aa!8' };
}
async function privilegedClient() {
  const {database} = environment();
  const key = process.env.E2E_LOCAL_SERVICE_KEY;
  if (!key) throw new Error('Missing local fixture key');
  const {createClient} = await import('@supabase/supabase-js');
  return createClient(database, key, {auth:{persistSession:false,autoRefreshToken:false}});
}
async function disconnectableProxy() {
  const {base} = environment();
  const upstreamURL = new URL(base);
  const proxy = http.createServer((req,res) => {
    const upstream = http.request({hostname:upstreamURL.hostname,port:upstreamURL.port,path:req.url,method:req.method,headers:req.headers}, incoming => {
      res.writeHead(incoming.statusCode,{...incoming.headers,connection:'close'});
      incoming.pipe(res);
    });
    upstream.on('error',()=>{if (!res.headersSent) res.writeHead(502);res.end();});
    req.pipe(upstream);
  });
  await new Promise((resolve,reject)=>{proxy.once('error',reject);proxy.listen(0,'127.0.0.1',resolve);});
  return {origin:'http://127.0.0.1:'+proxy.address().port,disconnect:async()=>{
    if (!proxy.listening) return;
    const closed=new Promise((resolve,reject)=>proxy.close(error=>error?reject(error):resolve()));
    proxy.closeAllConnections();
    await closed;
  }};
}
module.exports={requireLocal,environment,account,privilegedClient,disconnectableProxy};
