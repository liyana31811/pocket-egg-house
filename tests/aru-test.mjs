// Exercise the actual HTML, including all five handlers. Only graphics and the host are fixtures.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const html=fs.readFileSync('index.html','utf8');
const tools=JSON.parse(html.match(/<script id="aru-miniapp" type="application\/json">([\s\S]+?)<\/script>/)[1]).actions;
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'egg-'));
const mock=fs.readFileSync('tests/mock-dom.js','utf8');
const code=html.split('<script type="module">')[1].split('</script>')[0]
 .replace('new uS({canvas:e,antialias:!0,powerPreference:"high-performance"})','({shadowMap:{},clearAlpha:1,getClearAlpha(){return this.clearAlpha},setClearAlpha(a){this.clearAlpha=a},setSize(){},setPixelRatio(){},getPixelRatio(){return 1},getRenderTarget(){return null},setRenderTarget(){},render(s,c){s.updateMatrixWorld(true);c.updateMatrixWorld(true)}})')
 .replace('new $0(n);i.environment=u.fromScene(new pS,.04).texture','{};i.environment=null');
const dom={unrelated:{x:1}}, issued=[];
let watcher, saved=0, fail=false;
globalThis.PolarisRoom={
 whenReady:async()=>({state:structuredClone(dom)}),
 getState:()=>structuredClone(dom),
 patchState:fields=>{if(fail)return false;Object.assign(dom,structuredClone(fields));watcher?.();return true},
 save:()=>{saved++;return true},subscribe:fn=>watcher=fn,
 chat:async({message})=>{issued.push(message);if(message.includes("[EGG_HOUSE_CALL]"))return {text:"随口｜看见大家在一起，我就放心了。"};
 if(message.includes("[EGG_HOUSE_STAGE]"))return {text:sample};
 if(message.includes("[EGG_HOUSE_FILM]"))return {text:message.split("\n").at(-1)};
 if(message.includes("[EGG_HOUSE_WISH]"))return globalThis.fakeWish(message);
 throw Error('unexpected chat')}
};
const sample=tools.find(x=>x.id==="house_stage").parameters.properties.script.description.split("示例：\n")[1];
const act=(name,args={})=>new Function('PolarisRoom','PolarisTool',tools.find(x=>x.id==="house_"+name).handler)(globalThis.PolarisRoom,{args});
assert.equal(tools.length,5);assert.equal(act("look").ok,false);
const file=path.join(temp,'test.mjs');
fs.writeFileSync(file,mock+'\n'+code+'\nexport {ei, R, U, Ae, rs, Kw, pn, Yt, Ko, kE, Zv, Kv, Jv, s4, homeFilm, DB, Vv, wp, WT, Qw, Po, rB, et, Zo, kl, U3, els, Uf, Ba};');
try{
 const h=await import(pathToFileURL(file));
 assert.ok(h.ei.aru);h.R.asked=1;h.U.onFrame(noopTest);h.pn();h.U.jump();h.U.draw(.15);
 const base=h.R,save=()=>h.ei.save(base);
 assert.ok(await save());assert.ok(saved);assert.equal(act('look').people.length,3);
 const ordinary=h.rs.add('robo',{},1),ids=base.pool.l.map(w=>w.i);
 const tasks=h.kE();assert.ok(tasks.every(t=>t.k!=="wish"));
 const ctx=h.Zv(base,tasks,h.Ae(),"clear");
 const reply=await h.s4(h.Kv(ctx),s=>h.Jv(s,ctx));assert.equal(reply.say,"看见大家在一起，我就放心了。");assert.deepEqual(base.pool.l.map(w=>w.i),ids);
 globalThis.fakeWish=async message=>{const out=await h.rB(message);return out};
 const result=await h.DB({k:"robo",g:1,t:"一起坐扫地机器人",need:[1]});assert.ok(result?.r?.ok);
 const mine=h.Kw(base,"一起叠纸飞机",h.Ae());
 assert.ok(await save());assert.equal(act("wishes").wishes.length,1);
 assert.equal(act("stage",{id:ordinary.i,script:sample}).ok,false);
 assert.ok(act("stage",{id:mine.i,script:sample}).queued);
 assert.equal(act("stage",{id:mine.i,script:sample}).ok,false);
 assert.equal(act("note",{text:"💛".repeat(31)}).ok,false);
 assert.ok(act("note",{text:"给小太阳留一块蛋糕"}).queued);assert.equal(act("note",{text:"给小太阳留一块蛋糕"}).ok,false);
 assert.equal(act("gift",{item:"invalid"}).ok,false);
 assert.ok(act("gift",{item:"cup"}).queued);
 await new Promise(r=>setTimeout(r,550));
 const view=act("look");console.log(view.receipts);
 assert.equal(view.queued.length,0);assert.equal(view.receipts.length,3);assert.equal(base.item.k,"cup");assert.equal(base.notes.l.filter(n=>n.t==="给小太阳留一块蛋糕").length,1);
 assert.equal(mine.st,"ready");assert.ok(base.pool.l.includes(ordinary));assert.equal(act("stage",{id:mine.i,script:sample}).ok,false);
 const second=h.Kw(base,"想去散步",h.Ae());
 const direct=await h.s4(h.Vv(base,h.Ae(),"clear",h.wp(),h.WT(base,second)),t=>h.Qw(base,second.i,t));assert.ok(direct.ok);assert.equal(second.st,"ready");
 const film=await h.ei.ask("家庭录像｜小时候\n{}");assert.equal(film,"{}");
 assert.deepEqual(issued.map(x=>x.split("\n")[0]),["[EGG_HOUSE_CALL]","[EGG_HOUSE_WISH]","[EGG_HOUSE_STAGE]","[EGG_HOUSE_FILM]"]);
 h.Yt.off=3600000;assert.ok(await save());assert.equal(h.ei.ask,null);assert.equal(act('note',{text:"禁止"}).ok,false);
 h.Yt.off=0;h.Yt.ai=0;assert.equal(h.ei.ask,null);
 h.Yt.ai=1;assert.ok(await save());
 h.Uf();h.Ba.close();
 assert.deepEqual(dom.unrelated,{x:1});assert.equal(act("look").queued.length,0);
 const prior=structuredClone(dom.eggHouseV1);fail=true;base.you="写入失败";assert.equal(await save(),false);assert.equal(dom.eggHouseV1.rev,prior.rev);fail=false;
 const restored=await h.ei.who();assert.equal(typeof restored,"string");
 const h2=await import(pathToFileURL(file).href+'?reload');
 assert.equal(h2.R.item.k,"cup");assert.equal(h2.R.pool.mine.find(w=>w.i===mine.i).st,"ready");assert.notEqual(h2.R.you,"写入失败");
 assert.equal(h2.R.notes.l.filter(n=>n.t==="给小太阳留一块蛋糕").length,1);
 assert.ok(await h2.ei.save(h2.R));assert.equal(await save(),false);
 console.log("PASS · tool declarations, state, inbox, reload, conflict, deferred performance, four chat paths");
}catch(e){console.error(e.stack?.slice(0,900));process.exitCode=1}
finally{fs.rmSync(temp,{recursive:true,force:true})}
function noopTest(){}
process.exit(process.exitCode||0)
