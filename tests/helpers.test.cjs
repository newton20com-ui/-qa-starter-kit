const {test}=require('node:test');
const assert=require('node:assert/strict');
const {requireLocal,environment,account,privilegedClient}=require('../templates/next-supabase/tests/e2e/qa-helpers.cjs');
test('accepts expected loopback endpoints',()=>{
 assert.equal(requireLocal('http://127.0.0.1:54321',54321),'http://127.0.0.1:54321');
 assert.equal(requireLocal('http://localhost:3000',3000),'http://localhost:3000');
});
test('rejects external, mismatched and malformed endpoints',()=>{
 for(const value of ['https://example.com','http://example.com:54321','http://127.0.0.1:3000','https://localhost:54321','http://localhost:54321/path','http://localhost:54321/?q=1','http://localhost:54321/#x','http://u:p@localhost:54321',undefined]) assert.throws(()=>requireLocal(value,54321));
});
test('synthetic account fixtures are unique and use reserved example domain',()=>{
 const a=account('buyer'),b=account('buyer');
 assert.notEqual(a.email,b.email);assert.notEqual(a.password,b.password);
 assert.match(a.email,/@example\.com$/);assert.ok(a.password.length>=8);
 assert.throws(()=>account('invalid role'));
});
test('environment validates both application and database',()=>{
 process.env.QA_BASE_URL='http://127.0.0.1:3000';
 process.env.NEXT_PUBLIC_SUPABASE_URL='http://127.0.0.1:54321';
 assert.deepEqual(environment(),{base:'http://127.0.0.1:3000',database:'http://127.0.0.1:54321'});
});
test('privileged client refuses remote endpoints before importing database client',async()=>{
 process.env.NEXT_PUBLIC_SUPABASE_URL='https://example.com';
 await assert.rejects(privilegedClient(),/isolated loopback/);
});
