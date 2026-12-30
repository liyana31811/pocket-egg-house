import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const game=fs.readFileSync("index.html","utf8");
const shell=fs.readFileSync("shell/index.html","utf8");
const spec=html=>html.match(/<script id="aru-miniapp" type="application\/json">(.*?)<\/script>/s)[1];
assert.equal(spec(game),spec(shell));
const expected=['house_look','house_wishes','house_note','house_gift','house_stage'];
function verifyDeclaration(html){
 const d=JSON.parse(spec(html));
 assert.deepEqual(d.resources,{},'embedded resources must be an object');
 assert.deepEqual(d.actions.map(a=>a.id),expected);
 for(const a of d.actions){
  assert.equal(a.parameters.type,'object');
  assert.ok(a.description.trim() && a.handler.trim());
  new Function('PolarisRoom','PolarisTool',a.handler);
 }
}
verifyDeclaration(shell);
verifyDeclaration(game);
assert.throws(()=>verifyDeclaration(shell.replace('"resources":{}','"resources":[]')),/embedded resources/);
for(const dir of ['','shell/'])assert.deepEqual(JSON.parse(fs.readFileSync(dir+'manifest.json','utf8')).resources,[]);
assert.equal(shell.split('aru-miniapp').length-1,1);
assert.equal(shell.split('<script').length-1,2);
assert.ok(shell.includes('</script>\n</head>'));
for(const action of JSON.parse(spec(shell)).actions){
 if(['house_look','house_wishes'].includes(action.id))assert.doesNotMatch(action.handler,/patchState|PolarisTool/);
}
const script=shell.split('<script>')[1].split('</script>')[0].replace(/enter\(\);\s*$/,'enter()');
const fields={retry:{},status:{},msg:{dataset:{},style:{setProperty(){}},querySelector(){return {remove(){}}}}};
let output='',n=0,ready=0;
const context={URL,setTimeout,clearTimeout,AbortController,window:{PolarisRoom:{whenReady(){ready++}}},
 document:{head:{querySelector:()=>({id:'aru-miniapp'})},getElementById:id=>fields[id],open(){},write(txt){output=txt},close(){}},
 fetch:async(url,opt)=>{
  const u=new URL(url);assert.equal(u.origin+u.pathname,"https://liyana31811.github.io/pocket-egg-house/index.html");
  assert.ok(u.searchParams.has("t"));assert.equal(opt.cache,'no-store');assert.equal(opt.credentials,'omit');
  n++;return {ok:n!==1,status:503,url:n===2?"https://example.org/index.html":url,text:async()=>n===3?"<html>wrong page</html>":game}
 }};
await vm.runInNewContext(script,context);
for(let i=1;i<=3;i++){
 assert.equal(fields.retry.hidden,false);assert.equal(output,"");assert.equal(n,i);
 await fields.retry.onclick();
}
assert.equal(ready,4);assert.equal(output,game);assert.equal(fields.retry.hidden,true);
console.log('PASS · tools match, failed request, unexpected redirect, wrong page, retry, full game handoff');
