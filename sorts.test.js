const fs=require('fs');const src=require('./_load');
const js=src.slice(src.indexOf('<script>')+8,src.lastIndexOf('</script>'));
try{new Function(js);console.log('syntax ok')}catch(e){console.log('SYNTAX',e.message)}
const s=src.indexOf('function sortEv'),e=src.indexOf('function searchEv');
eval(src.slice(s,e)+';global.sortEv=sortEv');let bad=0;
for(const id of ['bubble','selection','insertion','merge','quick','heap','counting'])for(let k=0;k<300;k++){const a=Array.from({length:1+k%20},()=>Math.floor(Math.random()*40-15));const f=sortEv(id,a).pop().a;if(JSON.stringify(f)!==JSON.stringify(a.slice().sort((x,y)=>x-y))){bad++;console.log('FAIL',id,a)}}
console.log('bad',bad)
