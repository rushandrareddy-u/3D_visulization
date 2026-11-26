const fs=require('fs');const src=require('./_load');
const js=src.slice(src.indexOf('<script>')+8,src.lastIndexOf('</script>'));
try{new Function(js);console.log('syntax ok')}catch(e){console.log('SYNTAX',e.message)}
eval('const esc=t=>t;'+src.slice(src.indexOf('function sortEv'),src.indexOf('/* ---------- topic library'))+';global.searchEv=searchEv;global.dpEv=dpEv;global.dpTable=dpTable');
let bad=0;const F=m=>{bad++;console.log('FAIL',m)};
for(const id of ['jump','interp'])for(let t=0;t<500;t++){const a=Array.from({length:1+Math.floor(Math.random()*20)},()=>Math.floor(Math.random()*60-10)).sort((x,y)=>x-y),x=Math.floor(Math.random()*70-15),m=searchEv(id,a,x).pop().m;if(m.startsWith('Found')!==a.includes(x))F(id+' '+a+' '+x+' '+m);else if(m.startsWith('Found')&&a[+m.match(/index (\d+)/)[1]]!==x)F('idx')}
const lev=(x,y)=>{const t=Array.from({length:x.length+1},(_,i)=>Array.from({length:y.length+1},(_,j)=>i?(j?0:i):j));for(let i=1;i<=x.length;i++)for(let j=1;j<=y.length;j++)t[i][j]=x[i-1]===y[j-1]?t[i-1][j-1]:1+Math.min(t[i-1][j-1],t[i-1][j],t[i][j-1]);return t[x.length][y.length]};
for(let t=0;t<100;t++){const r=()=>Array.from({length:1+Math.floor(Math.random()*7)},()=>'abc'[Math.floor(Math.random()*3)]).join(''),x=r(),y=r();if(!dpEv('edit',[x,y]).pop().m.includes('is '+lev(x,y)+'.'))F('edit '+x+y)}
console.log(dpEv('edit',['kitten','sitting']).pop().m);
const fib=[0,1];for(let i=2;i<=30;i++)fib[i]=fib[i-1]+fib[i-2];for(const n of [1,2,10,30])if(!dpEv('fib',[''+n]).pop().m.startsWith('F('+n+') = '+fib[n]+'.'))F('fib '+n);
for(let n=1;n<=8;n++){const ev=dpEv('queens',[''+n]),last=ev[ev.length-1];const sol=n===2||n===3?last.m.startsWith('No solution'):last.m.startsWith('Solution');if(!sol)F('queens '+n);if(sol&&n!==2&&n!==3){const c=last.q;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(c[i]===c[j]||Math.abs(c[i]-c[j])===j-i)F('queens conflict '+n);dpTable(last)}}
console.log('bad',bad)
