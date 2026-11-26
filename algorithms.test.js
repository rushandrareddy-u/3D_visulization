const fs=require('fs');const src=require('./_load');
const s=src.indexOf('function sortEv'),e=src.indexOf('/* ---------- topic library');
eval(src.slice(s,e)+';global.sortEv=sortEv;global.searchEv=searchEv;global.parseGraph=parseGraph;global.graphEv=graphEv');
let bad=0;
for(const id of ['bubble','selection','insertion','merge','quick']){for(let k=0;k<300;k++){const a=Array.from({length:1+k%15},()=>Math.floor(Math.random()*40-10));const ev=sortEv(id,a);const f=ev[ev.length-1].a;if(JSON.stringify(f)!==JSON.stringify(a.slice().sort((x,y)=>x-y))){bad++;console.log('FAIL',id,a,f);break}}}
for(const id of ['linear','binary']){const a=[1,4,7,9,12];console.log(id,searchEv(id,a,9).pop().m,searchEv(id,a,5).pop().m)}
const g=parseGraph('A-B:4\nA-C:2\nB-C:1\nB-D:5\nC-D:8\nC-E:10\nD-E:2');
for(const id of ['bfs','dfs','dijkstra']){try{const ev=graphEv(id,g,'A');console.log(id,ev.length,JSON.stringify(ev[ev.length-1].dist))}catch(x){console.log('ERR',id,x.message)}}
console.log('bad',bad);
// syntax check whole script
try{new Function(src.slice(src.indexOf('<script>')+8,src.lastIndexOf('</script>')));console.log('syntax ok')}catch(x){console.log('SYNTAX',x.message)}
