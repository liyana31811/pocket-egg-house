import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=path=>fs.readFileSync(path,'utf8');
const intro=page=>read(page).match(/<script id="egg-peek-script">([\s\S]*?)<\/script>/)[1];
const script=intro('shell/peek.html');
assert.ok(read('shell/index.html').includes(script));
for(const page of ['index.html','lab38/index.html'])assert.equal(intro(page),script);
const open=(window,now,choice)=>{
 let removed,lag;
 const node={dataset:{},querySelector:selector=>({remove(){removed=selector}}),style:{setProperty:(k,v)=>{lag=v}}};
 vm.runInNewContext(script,{window,Date:{now:()=>now},Math:{random:choice},document:{getElementById:()=>node}});
 assert.equal(removed,node.dataset.first==='aqua'?'.rice':'.aqua');
 return [node.dataset.first,lag];
};
for(const roll of [.1,.9]){
 const world={};
 const name=roll<.5?'rice':'aqua';
 assert.deepEqual(open(world,10000,()=>roll),[name,'-155ms']);
 world.__eggPeekCarry=world.__eggPeekStart;
 assert.deepEqual(open(world,17125,()=>assert.fail('Rerolled during loading')),[name,'-7280ms']);
 assert.equal(world.__eggPeekCarry,undefined);
 assert.notEqual(open(world,20000,()=>1-roll)[0],name);
}
console.log('PASS · one baby per visit, elapsed time preserved, new choice on reopening');

for(const page of ['shell/peek.html','shell/index.html','index.html','lab38/index.html']){
 const markup=read(page).split('<div id="msg"')[1].split('<script id="egg-peek-script">')[0].split('<div id="feedback"')[0];
 assert.equal((markup.match(/<svg class="peek /g)||[]).length,2);
 assert.doesNotMatch(markup,/class="(?:seeds|husk|glint|egg-name)"|<text|<linearGradient/);
 assert.equal(markup.slice(markup.indexOf('>')+1).replace(/<[^>]+>/g,'').trim(),'');
}
