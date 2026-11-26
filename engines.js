function sortEv(id,a0){const a=a0.slice(),ev=[];let done=[];
 const push=(h,m,t)=>ev.push({a:a.slice(),h,m,t,s:done.slice()});
 const sw=(i,j)=>{[a[i],a[j]]=[a[j],a[i]]};push([],'Start with ['+a.join(', ')+']','i');const n=a.length;
 if(id==='bubble'){for(let i=0;i<n-1;i++){for(let j=0;j<n-1-i;j++){push([j,j+1],'Compare '+a[j]+' and '+a[j+1]+'. The larger one should move right.','c');if(a[j]>a[j+1]){sw(j,j+1);push([j,j+1],'Swap: '+a[j+1]+' > '+a[j]+', so they trade places.','w')}}done.push(n-1-i)}}
 if(id==='selection'){for(let i=0;i<n-1;i++){let m=i;for(let j=i+1;j<n;j++){push([m,j],'Is '+a[j]+' smaller than the current minimum '+a[m]+'?','c');if(a[j]<a[m])m=j}if(m!==i){sw(i,m);push([i,m],'Place minimum '+a[i]+' at position '+i,'w')}done.push(i)}}
 if(id==='insertion'){done=[];for(let i=1;i<n;i++){let j=i;while(j>0){push([j-1,j],'Compare '+a[j-1]+' with '+a[j]+' to find where '+a[j]+' belongs.','c');if(a[j-1]>a[j]){sw(j-1,j);push([j-1,j],'Shift '+a[j]+' right, insert one step left.','w');j--}else break}}}
 if(id==='merge'){const ms=(l,r)=>{if(l>=r)return;const m=(l+r)>>1;ms(l,m);ms(m+1,r);const L=a.slice(l,m+1),R=a.slice(m+1,r+1);let i=0,j=0,k=l;
  const rng=[];for(let x=l;x<=r;x++)rng.push(x);
  while(i<L.length&&j<R.length){push(rng,'Merging ['+l+'..'+r+']: compare '+L[i]+' (left) with '+R[j]+' (right).','c');a[k]=L[i]<=R[j]?L[i++]:R[j++];push([k],'Write '+a[k]+' to position '+k,'w');k++}
  while(i<L.length){a[k]=L[i++];push([k],'Copy leftover '+a[k]+' to position '+k,'w');k++}
  while(j<R.length){a[k]=R[j++];push([k],'Copy leftover '+a[k]+' to position '+k,'w');k++}};ms(0,n-1)}
 if(id==='quick'){const qs=(lo,hi)=>{if(lo>hi)return;if(lo===hi){done.push(lo);push([lo],a[lo]+' is alone, so it is in its final place.','i');return}
  const p=a[hi];let i=lo;for(let j=lo;j<hi;j++){push([j,hi],'Compare '+a[j]+' with pivot '+p+'.','c');if(a[j]<p){if(i!==j){sw(i,j);push([i,j],'Move '+a[i]+' into the "smaller than pivot" side.','w')}i++}}
  if(i!==hi){sw(i,hi);push([i,hi],'Put pivot '+p+' at position '+i,'w')}done.push(i);push([i],'Pivot '+p+' is now in its final place.','i');qs(lo,i-1);qs(i+1,hi)};qs(0,n-1)}
 if(id==='heap'){const sift=(i,n)=>{for(;;){const l=2*i+1,r=l+1;let m=i;if(l<n){push([m,l],'Compare '+a[l]+' with '+a[m]+'.','c');if(a[l]>a[m])m=l}if(r<n){push([m,r],'Compare '+a[r]+' with '+a[m]+'.','c');if(a[r]>a[m])m=r}if(m===i)return;sw(i,m);push([i,m],'Swap '+a[m]+' down.','w');i=m}};
  for(let i=(n>>1)-1;i>=0;i--)sift(i,n);for(let e=n-1;e>0;e--){sw(0,e);done.push(e);push([0,e],'Move the maximum '+a[e]+' to its final place.','w');sift(0,e)}}
 if(id==='counting'){const mn=Math.min(...a),mx=Math.max(...a),c=Array(mx-mn+1).fill(0);a.forEach((v,i)=>{c[v-mn]++;push([i],'Count '+v+': it has appeared '+c[v-mn]+' time(s).','c')});let k=0;for(let v=0;v<c.length;v++)while(c[v]-->0){a[k]=v+mn;push([k],'Write '+(v+mn)+' at position '+k+'.','w');k++}}
 done=a.map((_,i)=>i);push([],'Sorted: ['+a.join(', ')+']','i');return ev}
function searchEv(id,a0,t){const a=a0.slice(),ev=[];const push=(o)=>ev.push(Object.assign({a,h:[],s:[]},o));
 push({m:'Looking for '+t+' in ['+a.join(', ')+']',t:'i'});
 if(id==='linear'){for(let i=0;i<a.length;i++){push({h:[i],m:'Check index '+i+': is '+a[i]+' equal to '+t+'?',t:'c'});if(a[i]===t){push({s:[i],m:'Found '+t+' at index '+i+'.',t:'i'});return ev}}push({m:t+' is not in the array.',t:'i'});return ev}
 if(id==='jump'){const n=a.length,st=Math.max(1,Math.floor(Math.sqrt(n)));let prev=0,cur=st;push({m:'Block size = √'+n+' ≈ '+st+'. Jump ahead one block at a time.',t:'i'});
  for(;;){const e=Math.min(cur,n)-1;push({lo:prev,hi:e,h:[e],m:'Block ['+prev+'..'+e+']: is its last item '+a[e]+' at least '+t+'?',t:'c'});if(a[e]>=t)break;prev=cur;cur+=st;if(prev>=n){push({m:t+' is larger than every item: not found.',t:'i'});return ev}}
  for(let i=prev;i<Math.min(cur,n);i++){push({lo:prev,hi:Math.min(cur,n)-1,h:[i],m:'Scan inside the block: index '+i+' holds '+a[i]+'.',t:'c'});if(a[i]===t){push({s:[i],m:'Found '+t+' at index '+i+'.',t:'i'});return ev}if(a[i]>t)break}
  push({m:t+' is not in the array.',t:'i'});return ev}
 if(id==='interp'){let lo=0,hi=a.length-1;while(lo<=hi&&t>=a[lo]&&t<=a[hi]){const pos=a[hi]===a[lo]?lo:lo+Math.floor((t-a[lo])*(hi-lo)/(a[hi]-a[lo]));push({lo,hi,h:[pos],m:'Estimate = '+lo+' + ('+t+' − '+a[lo]+') × ('+hi+' − '+lo+') / ('+a[hi]+' − '+a[lo]+') = index '+pos+' (value '+a[pos]+').',t:'c'});
   if(a[pos]===t){push({lo,hi,s:[pos],m:'Found '+t+' at index '+pos+'.',t:'i'});return ev}if(a[pos]<t)lo=pos+1;else hi=pos-1}
  push({m:t+' is outside the remaining range or absent: not found.',t:'i'});return ev}
 let lo=0,hi=a.length-1;while(lo<=hi){const mid=(lo+hi)>>1;push({lo,hi,h:[mid],m:'Search range ['+lo+'..'+hi+'], middle is index '+mid+' (value '+a[mid]+').',t:'c'});
  if(a[mid]===t){push({lo,hi,s:[mid],m:'Found '+t+' at index '+mid+'.',t:'i'});return ev}
  if(a[mid]<t){push({lo:mid+1,hi,m:a[mid]+' < '+t+': discard the left half.',t:'i'});lo=mid+1}else{push({lo,hi:mid-1,m:a[mid]+' > '+t+': discard the right half.',t:'i'});hi=mid-1}}
 push({m:t+' is not in the array: the range is empty.',t:'i'});return ev}
function parseGraph(txt){const E=[],N=[];txt.split(/\n|;/).map(s=>s.trim()).filter(Boolean).forEach(l=>{const m=l.match(/^(\w+)\s*-\s*(\w+)\s*(?::\s*(\d+))?$/);if(!m)throw Error('Bad line "'+l+'". Use A-B:4 (weight optional, whole number).');[m[1],m[2]].forEach(x=>{if(!N.includes(x))N.push(x)});E.push([m[1],m[2],m[3]?+m[3]:1])});
 if(!E.length)throw Error('Add at least one edge, for example A-B:4.');if(N.length>12)throw Error('Use at most 12 nodes.');return{N,E}}
function graphEv(id,g,start){const {N,E}=g;if(!N.includes(start))throw Error('Start node "'+start+'" is not in the graph.');
 const adj={};N.forEach(n=>adj[n]=[]);E.forEach(([u,v,w])=>{adj[u].push([v,w]);adj[v].push([u,w])});
 const ev=[],vis=[],tree=[];let dist={},mst=null;const push=(o)=>ev.push(Object.assign({vis:vis.slice(),tree:tree.slice(),dist:Object.assign({},dist),cur:null,h:[]},o));
 if(id==='bfs'){const q=[start],seen=new Set([start]);push({m:'Start at '+start+'. Queue: ['+q+']',t:'i'});while(q.length){const u=q.shift();vis.push(u);push({cur:u,m:'Dequeue '+u+' and visit it.',t:'i'});for(const [v] of adj[u]){push({cur:u,h:[u+'|'+v],m:'Check neighbour '+v+(seen.has(v)?' (already seen).':' (new): enqueue it.'),t:'c'});if(!seen.has(v)){seen.add(v);q.push(v);tree.push(u+'|'+v)}}}}
 if(id==='dfs'){const seen=new Set();const go=(u,p)=>{seen.add(u);vis.push(u);if(p)tree.push(p+'|'+u);push({cur:u,m:'Enter '+u+(p?' from '+p:'')+'.',t:'i'});for(const [v] of adj[u]){push({cur:u,h:[u+'|'+v],m:'Look at '+v+(seen.has(v)?': already visited.':': go deeper.'),t:'c'});if(!seen.has(v))go(v,u)}push({cur:u,m:'All neighbours of '+u+' done: backtrack.',t:'i'})};go(start,null)}
 if(id==='dijkstra'){E.forEach(e=>{if(e[2]<0)throw Error('Dijkstra needs non-negative weights.')});N.forEach(n=>dist[n]=Infinity);dist[start]=0;const done=new Set(),par={};push({m:'Distance to '+start+' is 0, all others are infinity.',t:'i'});
  while(done.size<N.length){let u=null;N.forEach(n=>{if(!done.has(n)&&dist[n]<Infinity&&(u===null||dist[n]<dist[u]))u=n});if(u===null)break;done.add(u);vis.push(u);push({cur:u,m:'Pick the closest unfinished node: '+u+' (distance '+dist[u]+').',t:'i'});
   for(const [v,w] of adj[u]){push({cur:u,h:[u+'|'+v],m:'Edge '+u+'-'+v+' (weight '+w+'): '+dist[u]+' + '+w+' = '+(dist[u]+w)+' vs current '+(dist[v]===Infinity?'∞':dist[v])+'.',t:'c'});
    if(!done.has(v)&&dist[u]+w<dist[v]){dist[v]=dist[u]+w;const i=tree.findIndex(x=>x.split('|')[1]===v);if(i>=0)tree.splice(i,1);tree.push(u+'|'+v);push({cur:u,h:[u+'|'+v],m:'Shorter path found: distance to '+v+' becomes '+dist[v]+'.',t:'w'})}}}}
 if(id==='prim'){let tot=0;vis.push(start);push({cur:start,m:'Start the tree at '+start+'.',t:'i'});
  for(;;){let best=null;for(const [u,v,w] of E){const a=vis.includes(u),b=vis.includes(v);if(a!==b){push({cur:a?u:v,h:[u+'|'+v],m:'Edge '+u+'-'+v+' (weight '+w+') leaves the tree: candidate.',t:'c'});if(!best||w<best[2])best=[u,v,w]}}
   if(!best)break;const [u,v,w]=best,nw=vis.includes(u)?v:u;tot+=w;vis.push(nw);tree.push(u+'|'+v);push({cur:nw,h:[u+'|'+v],m:'Cheapest candidate is '+u+'-'+v+' ('+w+'): add '+nw+'. Total weight '+tot+'.',t:'w'})}mst=tot}
 if(id==='kruskal'){const par={};N.forEach(n=>par[n]=n);const f=x=>par[x]===x?x:(par[x]=f(par[x]));let tot=0;const es=E.slice().sort((x,y)=>x[2]-y[2]);
  push({m:'Sort all edges by weight: '+es.map(e=>e[0]+'-'+e[1]+':'+e[2]).join(', '),t:'i'});
  for(const [u,v,w] of es){push({h:[u+'|'+v],m:'Consider '+u+'-'+v+' (weight '+w+').',t:'c'});if(f(u)!==f(v)){par[f(u)]=f(v);tot+=w;tree.push(u+'|'+v);[u,v].forEach(x=>{if(!vis.includes(x))vis.push(x)});push({h:[u+'|'+v],m:'Different groups: keep it. Total weight '+tot+'.',t:'w'})}else push({h:[u+'|'+v],m:'Same group: adding it would make a cycle, so skip it.',t:'i'})}mst=tot}
 push({m:mst!==null?'Finished. Minimum spanning tree weight = '+mst+' (green edges).':'Finished. Visited '+vis.length+' of '+N.length+' nodes.',t:'i'});return ev}

function queenEv(n){const ev=[],cols=Array(n).fill(-1);const push=(m,t,cell,bad)=>ev.push({q:cols.slice(),cell,m,t,bad,n,tbl:[],rl:[],cl:[],path:[]});
 const ok=(r,c)=>{for(let i=0;i<r;i++){if(cols[i]===c)return 'same column as row '+i;if(Math.abs(cols[i]-c)===r-i)return 'same diagonal as row '+i}return null};
 push('Place one queen in each row so that no two queens attack each other.','i',null);
 const go=r=>{if(r===n)return true;for(let c=0;c<n;c++){const why=ok(r,c);if(why){push('Row '+r+', column '+c+': '+why+'. Skip.','c',[r,c],true);continue}cols[r]=c;push('Row '+r+', column '+c+' is safe: place a queen.','w',[r,c]);if(go(r+1))return true;cols[r]=-1;push('Dead end below row '+r+': backtrack and remove the queen at column '+c+'.','w',[r,c],true)}return false};
 const f=go(0);push(f?'Solution found: columns '+cols.join(', ')+' (one per row).':'No solution exists for n = '+n+'.','i',null);return ev}
function queenBoard(e){let h='<div class=dsv style="padding:12px;display:flex;justify-content:center;overflow:auto"><div style="display:grid;grid-template-columns:repeat('+e.n+',40px)">';for(let r=0;r<e.n;r++)for(let c=0;c<e.n;c++){const cur=e.cell&&e.cell[0]===r&&e.cell[1]===c;h+=`<div style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-size:22px;color:#FBBF24;background:${cur?(e.bad?'rgba(248,113,113,.55)':'rgba(34,211,238,.45)'):(r+c)%2?'#2A3350':'#1B2236'}">${e.q[r]===c?'♛':''}</div>`}return h+'</div></div>'}
function dpEv(id,v){const ev=[];if(id==='queens'){const n=Number(v[0]);if(!Number.isInteger(n)||n<1||n>8)throw Error('Board size must be a whole number from 1 to 8.');return queenEv(n)}const nums=(s,nm)=>{const r=s.split(',').map(x=>x.trim()).filter(Boolean).map(Number);if(!r.length||r.some(x=>!Number.isInteger(x)||x<0))throw Error(nm+' must be whole numbers (0 or more) separated by commas.');return r};
 const snap=(t,cell,m,ty,rl,cl,path)=>ev.push({tbl:t.map(r=>r.slice()),cell,m,t:ty,rl,cl,path:path||[]});
 if(id==='lcs'){const x=v[0],y=v[1];if(!x||!y||x.length>12||y.length>12)throw Error('Enter two texts of 1 to 12 characters.');const n=x.length,m=y.length,t=Array.from({length:n+1},()=>Array(m+1).fill(0)),rl=['',...x],cl=['',...y];
  snap(t,null,'Row 0 and column 0 are 0: an empty text has nothing in common.','i',rl,cl);
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){const eq=x[i-1]===y[j-1];snap(t,[i,j],'Compare '+x[i-1]+' (text 1) with '+y[j-1]+' (text 2): '+(eq?'they match.':'they differ.'),'c',rl,cl);t[i][j]=eq?t[i-1][j-1]+1:Math.max(t[i-1][j],t[i][j-1]);snap(t,[i,j],eq?'Match: 1 + diagonal value = '+t[i][j]:'Differ: take the larger of top ('+t[i-1][j]+') and left ('+t[i][j-1]+') = '+t[i][j],'w',rl,cl)}
  let i=n,j=m,out='';const path=[];while(i>0&&j>0){if(x[i-1]===y[j-1]){out=x[i-1]+out;path.push([i,j]);i--;j--}else if(t[i-1][j]>=t[i][j-1])i--;else j--}
  snap(t,null,'Trace back from the bottom-right corner: the longest common subsequence is "'+out+'" (length '+t[n][m]+').','i',rl,cl,path)}
 if(id==='fib'){const n=Number(v[0]);if(!Number.isInteger(n)||n<1||n>30)throw Error('n must be a whole number from 1 to 30.');const t=[Array(n+1).fill(0)],rl=['F(i)'],cl=Array.from({length:n+1},(_,i)=>i);t[0][1]=1;snap(t,[0,0],'Base cases: F(0) = 0 and F(1) = 1.','i',rl,cl);
  for(let i=2;i<=n;i++){snap(t,[0,i],'F('+i+') = F('+(i-1)+') + F('+(i-2)+') = '+t[0][i-1]+' + '+t[0][i-2],'c',rl,cl);t[0][i]=t[0][i-1]+t[0][i-2];snap(t,[0,i],'F('+i+') = '+t[0][i],'w',rl,cl)}
  snap(t,null,'F('+n+') = '+t[0][n]+'. Each value was computed once, so the time is O(n) instead of the O(2ⁿ) of plain recursion.','i',rl,cl,[[0,n]])}
 if(id==='edit'){const x=v[0],y=v[1];if(!x||!y||x.length>10||y.length>10)throw Error('Enter two texts of 1 to 10 characters.');const n=x.length,m=y.length,t=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>i?(j?0:i):j)),rl=['',...x],cl=['',...y];
  snap(t,null,'First row and column: turning a text into an empty one (or back) costs its length.','i',rl,cl);
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){const eq=x[i-1]===y[j-1],d=t[i-1][j-1],u=t[i-1][j],l=t[i][j-1];snap(t,[i,j],'Compare '+x[i-1]+' and '+y[j-1]+(eq?': equal, copy the diagonal ('+d+').':': differ. Replace = '+(d+1)+', delete = '+(u+1)+', insert = '+(l+1)+'.'),'c',rl,cl);t[i][j]=eq?d:1+Math.min(d,u,l);snap(t,[i,j],'Cell = '+t[i][j],'w',rl,cl)}
  snap(t,null,'Edit distance from "'+x+'" to "'+y+'" is '+t[n][m]+'.','i',rl,cl,[[n,m]])}
 if(id==='knap'){const w=nums(v[0],'Weights'),val=nums(v[1],'Values'),W=Number(v[2]);if(w.length!==val.length||w.length>8||!Number.isInteger(W)||W<1||W>20||w.some(x=>x<1))throw Error('Give up to 8 items: weights of 1 or more, the same number of values, and a capacity from 1 to 20.');
  const n=w.length,t=Array.from({length:n+1},()=>Array(W+1).fill(0)),rl=['no items',...w.map((x,i)=>'item '+(i+1)+' (w'+x+', v'+val[i]+')')],cl=Array.from({length:W+1},(_,j)=>j);
  snap(t,null,'Row 0 means no items, so every value is 0. Columns are capacities.','i',rl,cl);
  for(let i=1;i<=n;i++)for(let j=0;j<=W;j++){const sk=t[i-1][j],fit=w[i-1]<=j,tk=fit?t[i-1][j-w[i-1]]+val[i-1]:-1;snap(t,[i,j],'Item '+i+', capacity '+j+': skip = '+sk+(fit?', take = '+val[i-1]+' + '+t[i-1][j-w[i-1]]+' = '+tk:', it does not fit'),'c',rl,cl);t[i][j]=Math.max(sk,tk);snap(t,[i,j],'Best = '+t[i][j],'w',rl,cl)}
  let j=W;const pick=[],path=[];for(let i=n;i>0;i--){if(t[i][j]!==t[i-1][j]){pick.push(i);path.push([i,j]);j-=w[i-1]}}
  snap(t,null,'Maximum value '+t[n][W]+(pick.length?' by taking item(s) '+pick.reverse().join(', '):' (nothing fits)')+'.','i',rl,cl,path)}
 if(id==='coin'){const c=nums(v[0],'Coins'),tg=Number(v[1]);if(c.some(x=>x<1)||c.length>6||!Number.isInteger(tg)||tg<1||tg>40)throw Error('Give up to 6 coins (each 1 or more) and a target from 1 to 40.');
  const t=[[0,...Array(tg).fill(Infinity)]],ch=Array(tg+1).fill(0),rl=['min coins'],cl=Array.from({length:tg+1},(_,j)=>j);snap(t,[0,0],'Zero coins make amount 0.','i',rl,cl);
  for(let j=1;j<=tg;j++){const cand=c.filter(x=>x<=j).map(x=>({x,k:t[0][j-x]+1}));snap(t,[0,j],'Amount '+j+': '+(cand.map(o=>'coin '+o.x+' gives '+(o.k===Infinity?'∞':o.k)).join(', ')||'no coin fits'),'c',rl,cl);
   let b=Infinity;cand.forEach(o=>{if(o.k<b){b=o.k;ch[j]=o.x}});t[0][j]=b;snap(t,[0,j],'Minimum for '+j+' = '+(b===Infinity?'∞ (impossible)':b),'w',rl,cl)}
  const used=[];let j=tg;if(t[0][tg]<Infinity)while(j>0){used.push(ch[j]);j-=ch[j]}
  snap(t,null,t[0][tg]===Infinity?'Amount '+tg+' cannot be made with these coins.':'Minimum coins for '+tg+': '+t[0][tg]+' ('+used.join(' + ')+').','i',rl,cl,[[0,tg]])}
 return ev}
function dpTable(e){if(e.q)return queenBoard(e);return '<div class=dsv style="overflow:auto;padding:10px"><table style="width:auto"><tr><th></th>'+e.cl.map(c=>'<th>'+esc(String(c))+'</th>').join('')+'</tr>'+e.tbl.map((r,i)=>'<tr><th style="white-space:nowrap">'+esc(String(e.rl[i]))+'</th>'+r.map((v,j)=>{const on=e.cell&&e.cell[0]===i&&e.cell[1]===j,pa=e.path.some(q=>q[0]===i&&q[1]===j);return `<td style="text-align:center;min-width:34px;${on?'background:rgba(34,211,238,.3);outline:2px solid #22D3EE;':pa?'background:rgba(52,211,153,.3);':''}">${v===Infinity?'∞':v}</td>`}).join('')+'</tr>').join('')+'</table></div>'}
