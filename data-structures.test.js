const fs=require('fs');const src=require('./_load');
const js=src.slice(src.indexOf('<script>')+8,src.lastIndexOf('</script>'));
try{new Function(js);console.log('syntax ok')}catch(e){console.log('SYNTAX',e.message)}
const blk=src.slice(src.indexOf('/* DS-START */'),src.indexOf('/* DS-END */'));
eval('const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");'+blk+';global.M=M;global.D=D;global.PY=PY;global.mkTree=mkTree;global.bfo=bfo;global.Hh=Hh');
let fail=0;const bad=(m)=>{fail++;console.log('FAIL',m)};
// every D entry: init, render, run each op without crash
for(const id in D){const d=D[id],m=M[d.t],o=Object.assign({},d.o);if(!PY[d.code])bad('code '+id);
 try{const st=m.init(o);const ops=typeof m.ops==='function'?m.ops(o):m.ops;let fr=0;const F=(mm,t,h)=>{fr++;const r=m.rd(st,h||[],o);if(typeof r!=='string'||/undefined|NaN/.test(r))bad(id+' render '+mm)};
  const args={arr:['7','1'],list:['9',''],lin:['6',''],tree:['25',''],bt:['8',''],heap:['4',''],trie:['cow',''],seg:['1','3'],fen:['2','5'],gds:['A-E:3',''],hash:['50','v']}[d.t];
  for(const [,op] of ops){try{m.run(st,op,args[0],args[1],F,o)}catch(e){if(!/empty|full|exist|not in|Use at most|No such/i.test(e.message))bad(id+' '+op+' '+e.message)}}
  m.rd(st,[],o)}catch(e){bad(id+' '+e.stack)}}
// AVL property
function chk(n,lo,hi){if(!n)return 0;if(n.v<=lo||n.v>=hi)bad('BST order');const l=chk(n.l,lo,n.v),r=chk(n.r,n.v,hi);return 1+l+r}
function hgt(n){return n?1+Math.max(hgt(n.l),hgt(n.r)):0}
for(let t=0;t<200;t++){const s=M.tree.init({kind:'avl'}),o={kind:'avl'},vals=new Set();for(let i=0;i<40;i++){const v=Math.floor(Math.random()*60);if(Math.random()<.7){M.tree.run(s,'ins',''+v,'',()=>{},o);vals.add(v)}else{M.tree.run(s,'del',''+v,'',()=>{},o);vals.delete(v)}}
 const stack=[s.root];let bal=true;const walk=n=>{if(!n)return;if(Math.abs(hgt(n.l)-hgt(n.r))>1)bal=false;walk(n.l);walk(n.r)};walk(s.root);if(!bal)bad('AVL unbalanced');}
// avl init includes initial vals
// RB: no red-red, equal black height, root black
for(let t=0;t<200;t++){const s=M.tree.init({kind:'rb'}),o={kind:'rb'};for(let i=0;i<40;i++)M.tree.run(s,'ins',''+Math.floor(Math.random()*80),'',()=>{},o);
 let ok=s.root.c==='b';const bh=n=>{if(!n)return 1;if(n.c==='r'&&((n.l&&n.l.c==='r')||(n.r&&n.r.c==='r')))ok=false;if(n.r&&n.r.c==='r'&&!(n.l&&n.l.c==='r'))ok=false;const a=bh(n.l),b=bh(n.r);if(a!==b)ok=false;return a+(n.c==='b'?1:0)};bh(s.root);chk(s.root,-1,1e9);if(!ok)bad('RB invalid')}
// BST del
{const s=M.tree.init({kind:'bst'}),o={kind:'bst'},ref=new Set([50,30,70,20,40]);for(let i=0;i<300;i++){const v=Math.floor(Math.random()*50);if(Math.random()<.5){M.tree.run(s,'ins',''+v,'',()=>{},o);ref.add(v)}else{M.tree.run(s,'del',''+v,'',()=>{},o);ref.delete(v)}}
 const out=[];M.tree.run(s,'in','','',(m,t)=>{},o);const io=n=>n?[...io(n.l),n.v,...io(n.r)]:[];if(JSON.stringify(io(s.root))!==JSON.stringify([...ref].sort((a,b)=>a-b)))bad('BST content')}
// heap
for(const k of ['max','min']){const s=M.heap.init({kind:k}),o={kind:k};for(let i=0;i<30;i++)M.heap.run(s,'ins',''+Math.floor(Math.random()*100),'',()=>{},o);const out=[];while(s.a.length){out.push(s.a[0]);M.heap.run(s,'ext','','',()=>{},o)}const sorted=out.slice().sort((a,b)=>k==='max'?b-a:a-b);if(JSON.stringify(out)!==JSON.stringify(sorted))bad('heap '+k)}
// seg & fenwick
{const s=M.seg.init();let res;for(let t=0;t<100;t++){let l=Math.floor(Math.random()*6),r=l+Math.floor(Math.random()*(6-l));M.seg.run(s,'q',''+l,''+r,(m,tt)=>{if(m.startsWith('Sum'))res=+m.split('= ')[1]},{});const e=s.a.slice(l,r+1).reduce((a,b)=>a+b,0);if(res!==e)bad('seg '+res+' '+e);if(t%3==0)M.seg.run(s,'u',''+Math.floor(Math.random()*6),''+Math.floor(Math.random()*20-5),()=>{},{})}}
{const s=M.fen.init();let res;for(let t=0;t<100;t++){let l=1+Math.floor(Math.random()*8),r=l+Math.floor(Math.random()*(9-l));M.fen.run(s,'rng',''+l,''+r,(m)=>{if(m.startsWith('Range'))res=+m.split('= ').pop()},{});const e=s.a.slice(l-1,r).reduce((a,b)=>a+b,0);if(res!==e)bad('fen '+res+' '+e);if(t%2==0)M.fen.run(s,'add',''+(1+Math.floor(Math.random()*8)),''+Math.floor(Math.random()*9-4),()=>{},{})}}
// hash behavior
for(const mode of ['chain','lin','quad']){const o={mode},s=M.hash.init(o);const ref=new Map([['15','1'],['22','1'],['8','1'],['36','1']]);let out;
 for(let i=0;i<200;i++){const k=''+Math.floor(Math.random()*30),r=Math.random();try{if(r<.4){M.hash.run(s,'ins',k,'',()=>{},o);ref.set(k,1)}else if(r<.6){M.hash.run(s,'del',k,'',()=>{},o);ref.delete(k)}else{M.hash.run(s,'find',k,'',m=>{if(/^(Found|.* is not)/.test(m))out=m},o);if(out.startsWith('Found')!==ref.has(k))bad('hash find '+mode+' '+k+' '+out)}}catch(e){if(!/No free slot/.test(e.message))bad(e.message)}}}
console.log('failures',fail);
