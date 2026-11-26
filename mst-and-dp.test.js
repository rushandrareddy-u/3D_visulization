const fs=require('fs');const src=require('./_load');
const js=src.slice(src.indexOf('<script>')+8,src.lastIndexOf('</script>'));
try{new Function(js);console.log('syntax ok')}catch(e){console.log('SYNTAX',e.message)}
const s=src.indexOf('function sortEv'),e=src.indexOf('/* ---------- topic library');
eval('const esc=t=>t;'+src.slice(s,e)+';global.graphEv=graphEv;global.parseGraph=parseGraph;global.dpEv=dpEv;global.dpTable=dpTable');
let bad=0;const F=m=>{bad++;console.log('FAIL',m)};
// MST: Prim == Kruskal == brute force weight
for(let t=0;t<200;t++){const n=2+Math.floor(Math.random()*6),names='ABCDEFG'.slice(0,n).split(''),lines=[];for(let i=1;i<n;i++)lines.push(names[Math.floor(Math.random()*i)]+'-'+names[i]+':'+(1+Math.floor(Math.random()*9)));
 for(let k=0;k<n;k++){const a=names[Math.floor(Math.random()*n)],b=names[Math.floor(Math.random()*n)];if(a!==b)lines.push(a+'-'+b+':'+(1+Math.floor(Math.random()*9)))}
 const g=parseGraph(lines.join('\n')),w=id=>+graphEv(id,g,g.N[0]).pop().m.match(/= (\d+)/)[1];if(w('prim')!==w('kruskal'))F('mst '+lines.join(';'))}
const R=(id,v)=>dpEv(id,v).pop().m;
const lcs=(x,y)=>{const t=Array.from({length:x.length+1},()=>Array(y.length+1).fill(0));for(let i=1;i<=x.length;i++)for(let j=1;j<=y.length;j++)t[i][j]=x[i-1]===y[j-1]?t[i-1][j-1]+1:Math.max(t[i-1][j],t[i][j-1]);return t[x.length][y.length]};
for(let t=0;t<100;t++){const r=()=>Array.from({length:1+Math.floor(Math.random()*8)},()=>'ABC'[Math.floor(Math.random()*3)]).join(''),x=r(),y=r();if(!R('lcs',[x,y]).includes('(length '+lcs(x,y)+')'))F('lcs '+x+y)}
for(let t=0;t<100;t++){const n=1+Math.floor(Math.random()*6),w=Array.from({length:n},()=>1+Math.floor(Math.random()*6)),v=Array.from({length:n},()=>Math.floor(Math.random()*10)),W=1+Math.floor(Math.random()*15);let best=0;for(let m=0;m<1<<n;m++){let a=0,b=0;for(let i=0;i<n;i++)if(m>>i&1){a+=w[i];b+=v[i]}if(a<=W)best=Math.max(best,b)}if(!R('knap',[w.join(','),v.join(','),''+W]).startsWith('Maximum value '+best+' '))F('knap '+w+v+W)}
for(let t=0;t<100;t++){const c=Array.from({length:1+Math.floor(Math.random()*4)},()=>1+Math.floor(Math.random()*7)),T=1+Math.floor(Math.random()*30),d=[0,...Array(T).fill(1e9)];for(let j=1;j<=T;j++)c.forEach(x=>{if(x<=j)d[j]=Math.min(d[j],d[j-x]+1)});const m=R('coin',[c.join(','),''+T]);if(d[T]>=1e9?!m.includes('cannot'):!m.includes('coins for '+T+': '+d[T]+' '))F('coin '+c+T+m)}
console.log(R('lcs',['AGGTAB','GXTXAYB']),R('knap',['1,3,4,5','1,4,5,7','7']),R('coin',['1,2,5','11']));
dpTable(dpEv('lcs',['AB','BA'])[3]);console.log('bad',bad)
