/* DS-START */
const BX=(a,h=[],off=0)=>'<div class=boxes>'+a.map((v,i)=>`<div class="bx${h.includes(i+off)?' h':''}"><b>${v==null?'':esc(String(v))}</b><i>${i+off}</i></div>`).join('')+'</div>';
const kids2=n=>[n.l,n.r],num=(x,nm)=>{if(!/^-?\d+$/.test(String(x).trim()))throw Error((nm||'Value')+' must be a whole number.');return +x},ix=(a,b)=>b!==''?b:a;
function TR(root,kids,o={}){if(!root)return '<div class=mut style="padding:24px">Empty. Insert a value to begin.</div>';
 let cnt=0,dep=0;const nodes=[];
 const L=(n,d)=>{dep=Math.max(dep,d);n._y=d;nodes.push(n);if(o.mean){const ks=kids(n);ks.forEach(k=>L(k,d+1));n._x=ks.length?(ks[0]._x+ks[ks.length-1]._x)/2:cnt++}else{const [l,r]=kids(n);if(l)L(l,d+1);n._x=cnt++;if(r)L(r,d+1)}};
 L(root,0);const X=n=>28+n._x*46,Y=n=>28+n._y*60;let e='',v='';
 nodes.forEach(n=>kids(n).forEach(k=>{if(k)e+=`<line x1=${X(n)} y1=${Y(n)} x2=${X(k)} y2=${Y(k)} stroke="#4B5675" stroke-width=1.5 />`+(k.k?`<text x=${(X(n)+X(k))/2+4} y=${(Y(n)+Y(k))/2} fill="#FBBF24" font-size=11>${esc(k.k)}</text>`:'')}));
 nodes.forEach(n=>{const h=o.is&&o.is(n),f=o.col?o.col(n):'#1B2236';v+=`<circle cx=${X(n)} cy=${Y(n)} r=17 fill="${f}" stroke="${h?'#22D3EE':'#8B5CF6'}" stroke-width=${h?4:1.5} /><text x=${X(n)} y=${Y(n)+4} text-anchor=middle fill="#E6E9F2" font-size=12 font-weight=700>${esc(String(o.lab?o.lab(n):n.v))}</text>`+(o.sub?`<text x=${X(n)} y=${Y(n)+30} text-anchor=middle fill="#8B93A7" font-size=9>${esc(o.sub(n))}</text>`:'')});
 return `<div style="overflow-x:auto"><svg class=gr style="height:auto;min-height:140px;min-width:${cnt*46+40}px" viewBox="0 0 ${cnt*46+40} ${dep*60+66}">${e}${v}</svg></div>`}
const Hh=n=>n?n.h:0,upd=n=>{n.h=1+Math.max(Hh(n.l),Hh(n.r))},bfo=n=>Hh(n.l)-Hh(n.r);
const rotR=y=>{const x=y.l;y.l=x.r;x.r=y;upd(y);upd(x);return x},rotL=x=>{const y=x.r;x.r=y.l;y.l=x;upd(x);upd(y);return y};
const rotLc=h=>{const x=h.r;h.r=x.l;x.l=h;x.c=h.c;h.c='r';return x},rotRc=h=>{const x=h.l;h.l=x.r;x.r=h;x.c=h.c;h.c='r';return x};
function mkTree(a){const ns=a.map((v,i)=>({v,i}));ns.forEach((n,i)=>{n.l=ns[2*i+1];n.r=ns[2*i+2]});return ns[0]}
function trav(root,op,F,id){const out=[];const vis=n=>{out.push(n.v);F('Visit '+n.v+'. Output so far: '+out.join(', '),'c',[id(n)])};const w=n=>{if(!n)return;if(op==='pre')vis(n);w(n.l);if(op==='in')vis(n);w(n.r);if(op==='post')vis(n)};w(root);F('Traversal finished: '+(out.join(', ')||'tree is empty'),'i',[])}
function avlFix(s,F,n,p,sd){upd(n);const f=bfo(n),put=x=>{if(p)p[sd]=x;else s.root=x;return x};
 if(f>1){if(bfo(n.l)<0){F('Left-Right case: rotate left at '+n.l.v+' first','w',[n.l]);n.l=rotL(n.l)}F('Unbalanced at '+n.v+' (balance factor '+f+'): rotate right','w',[n]);const r=put(rotR(n));F('Rotated: '+r.v+' is the new subtree root','w',[r]);return r}
 if(f<-1){if(bfo(n.r)>0){F('Right-Left case: rotate right at '+n.r.v+' first','w',[n.r]);n.r=rotR(n.r)}F('Unbalanced at '+n.v+' (balance factor '+f+'): rotate left','w',[n]);const r=put(rotL(n));F('Rotated: '+r.v+' is the new subtree root','w',[r]);return r}
 return n}
function rbFix(s,F,n,p,sd){const R=x=>x&&x.c==='r',put=x=>{if(p)p[sd]=x;else s.root=x;return x};
 if(R(n.r)&&!R(n.l)){F('Red right child: rotate left at '+n.v,'w',[n]);n=put(rotLc(n));F('Rotated left','w',[n])}
 if(R(n.l)&&R(n.l.l)){F('Two reds in a row: rotate right at '+n.v,'w',[n]);n=put(rotRc(n));F('Rotated right','w',[n])}
 if(R(n.l)&&R(n.r)){F('Both children red: flip colors at '+n.v,'w',[n]);n.c='r';n.l.c=n.r.c='b'}return n}
const M={};
M.arr={init:o=>({a:o.dyn?[5,12,9]:[5,12,9,20],cap:o.dyn?4:8}),rd:(s,h)=>BX(Array.from({length:s.cap},(_,i)=>s.a[i]),h),
 ops:[['Insert (value, index)','ins'],['Delete at index','del'],['Search value','find'],['Update (value, index)','upd']],
 run(s,op,a,b,F,o){const n=s.a.length;
  if(op==='ins'){const v=num(a),i=b===''?n:num(b,'Index');if(i<0||i>n)throw Error('Index must be from 0 to '+n+'.');
   if(n===s.cap){if(!o.dyn)throw Error('The array is full (capacity '+s.cap+'). A static array cannot grow. Try Dynamic Array.');F('Full: allocate a new array of size '+s.cap*2+' and copy '+n+' items','w',[]);s.cap*=2;F('Capacity is now '+s.cap,'w',[])}
   s.a.push(null);for(let j=n;j>i;j--){s.a[j]=s.a[j-1];F('Shift '+s.a[j]+' right to index '+j,'w',[j])}s.a[i]=v;F('Insert '+v+' at index '+i,'w',[i])}
  else if(op==='del'){const i=num(ix(a,b),'Index');if(i<0||i>=n)throw Error('Index must be from 0 to '+(n-1)+'.');for(let j=i;j<n-1;j++){s.a[j]=s.a[j+1];F('Shift '+s.a[j]+' left to index '+j,'w',[j])}s.a.pop();F('Deleted the item at index '+i,'w',[])}
  else if(op==='find'){const v=num(a);for(let i=0;i<n;i++){F('Check index '+i+': is '+s.a[i]+' equal to '+v+'?','c',[i]);if(s.a[i]===v){F('Found '+v+' at index '+i,'i',[i]);return}}F(v+' is not in the array','i',[])}
  else{const v=num(a),i=num(b,'Index');if(i<0||i>=n)throw Error('Index must be from 0 to '+(n-1)+'.');s.a[i]=v;F('Index '+i+' now holds '+v+' (direct access, O(1))','w',[i])}}};
M.list={init:()=>({a:[3,7,12]}),
 rd:(s,h,o)=>{const ar=o.kind==='double'?'⇄':'→',n=s.a.length;return '<div class=chain><span class=tg>head</span>'+(o.kind==='double'?'<span class=ar>null ⇄</span>':'')+s.a.map((v,i)=>`<div class="nd${h.includes(i)?' h':''}">${v}</div>${i<n-1?'<span class=ar>'+ar+'</span>':''}`).join('')+(n?(o.kind==='circ'?'<span class=ar>↩ back to head</span>':'<span class=ar>→ null</span>'):'<span class=mut>empty (head = null)</span>')+'</div>'},
 ops:[['Insert at head','h'],['Insert at tail','t'],['Delete value','del'],['Search value','find']],
 run(s,op,a,b,F,o){const v=num(a),A=s.a,n=A.length;
  if(op==='h'){F('Create node '+v+' and point it to the old head','w',[]);A.unshift(v);F(v+' is the new head','w',[0])}
  else if(op==='t'){if(o.kind==='single'){for(let i=0;i<n;i++)F('Walk to the last node: at index '+i,'c',[i])}else F('A tail pointer gives the last node directly: no walk needed','i',[]);A.push(v);F(v+' linked after the old tail','w',[A.length-1])}
  else{let f=-1;for(let i=0;i<n;i++){F('Visit index '+i+': is '+A[i]+' equal to '+v+'?','c',[i]);if(A[i]===v){f=i;break}}
   if(f<0)F(v+' is not in the list','i',[]);else if(op==='find')F('Found '+v+' at index '+f,'i',[f]);else{F('Re-link the previous node to skip '+v,'w',[f]);A.splice(f,1);F('Deleted '+v,'w',[])}}}};
M.lin={init:o=>o.kind==='cq'?{b:Array(6).fill(null),f:0,n:0}:{a:[4,8,15]},
 rd:(s,h,o)=>{const k=o.kind;if(k==='cq')return BX(s.b,h)+`<p class=mut style="padding:6px 8px">front = ${s.f}, rear = ${(s.f+s.n)%6} (next free slot), size = ${s.n} of 6. Indexes wrap around.</p>`;
  if(!s.a.length)return '<p class=mut style="padding:20px">Empty. Add a value.</p>';
  if(k==='stack')return '<div class=stk>'+s.a.map((v,i)=>({v,i})).reverse().map((x,j)=>`<div class="bx w${h.includes(x.i)?' h':''}"><b>${x.v}</b>${j===0?'<em>← top</em>':''}</div>`).join('')+'</div>';
  return '<div class=chain><span class=tg>front</span>'+s.a.map((v,i)=>`<div class="nd${h.includes(i)?' h':''}">${v}</div>`).join('')+'<span class=tg>rear</span></div>'},
 ops:o=>({stack:[['Push','push'],['Pop','pop'],['Peek','peek']],queue:[['Enqueue','enq'],['Dequeue','deq'],['Front','peek']],cq:[['Enqueue','enq'],['Dequeue','deq']],deque:[['Add front','af'],['Add rear','ar'],['Remove front','rf'],['Remove rear','rr']]})[o.kind],
 run(s,op,a,b,F,o){
  if(o.kind==='cq'){const C=6;if(op==='enq'){const v=num(a);if(s.n===C)throw Error('The queue is full (size '+C+'). Dequeue first.');const r=(s.f+s.n)%C;F('rear = (front + size) mod '+C+' = '+r,'c',[r]);s.b[r]=v;s.n++;F('Stored '+v+' at index '+r,'w',[r])}else{if(!s.n)throw Error('The queue is empty.');F('Remove from the front, index '+s.f,'c',[s.f]);const v=s.b[s.f];s.b[s.f]=null;s.f=(s.f+1)%C;s.n--;F('Dequeued '+v+'. Front moves to '+s.f+(s.f===0?' (wrapped around)':''),'w',[s.f])}return}
  const A=s.a;
  if(op==='push'||op==='enq'||op==='ar'){const v=num(a);A.push(v);F('Added '+v+' at the '+(o.kind==='stack'?'top':'rear'),'w',[A.length-1])}
  else if(op==='af'){const v=num(a);A.unshift(v);F('Added '+v+' at the front','w',[0])}
  else{if(!A.length)throw Error('Nothing to remove: it is empty.');const last=op==='pop'||op==='rr',i=last?A.length-1:0;
   if(op==='peek'){F((o.kind==='stack'?'Top':'Front')+' item is '+A[i],'i',[i]);return}
   F('Removing '+A[i],'c',[i]);const v=last?A.pop():A.shift();F('Removed '+v,'w',[])}}};
M.tree={init:o=>{const s={root:null};({bst:[50,30,70,20,40],avl:[10,20,30,40],rb:[10,20,30,15]})[o.kind].forEach(v=>M.tree.run(s,'ins',String(v),'',()=>{},o));return s},
 rd:(s,h,o)=>TR(s.root,kids2,{is:n=>h.includes(n),col:o.kind==='rb'?n=>n.c==='r'?'#B91C1C':'#0B0F19':null,sub:o.kind==='avl'?n=>'h'+n.h+' bf'+bfo(n):null}),
 ops:o=>[['Insert','ins'],...(o.kind==='rb'?[]:[['Delete','del']]),['Search','find'],['Inorder','in'],['Preorder','pre'],['Postorder','post']],
 run(s,op,a,b,F,o){const k=o.kind;
  if(op==='ins'){const v=num(a);let nw=null,dup=false;
   const go=(n,p,sd)=>{if(!n){nw={v,h:1,c:'r'};return nw}F('Compare '+v+' with '+n.v+(v===n.v?': duplicate':v<n.v?': go left':': go right'),'c',[n]);if(v===n.v){dup=true;return n}if(v<n.v)n.l=go(n.l,n,'l');else n.r=go(n.r,n,'r');return dup?n:k==='avl'?avlFix(s,F,n,p,sd):k==='rb'?rbFix(s,F,n,p,sd):n};
   s.root=go(s.root,null,'');if(k==='rb'&&s.root)s.root.c='b';F(dup?v+' already exists: duplicates are ignored':'Inserted '+v,dup?'i':'w',nw&&!dup?[nw]:[])}
  else if(op==='del'){if(k==='rb')throw Error('Delete is not available for the Red-Black tree here.');let v=num(a),v0=v,hit=0;
   const go=(n,p,sd)=>{if(!n){F(v+' is not in the tree','i',[]);return null}F('Compare '+v+' with '+n.v,'c',[n]);
    if(v<n.v)n.l=go(n.l,n,'l');else if(v>n.v)n.r=go(n.r,n,'r');
    else{hit=1;if(!n.l||!n.r){F('Remove '+n.v+(n.l||n.r?': its only child takes its place':': it is a leaf'),'w',[n]);return n.l||n.r}let m=n.r;while(m.l)m=m.l;F('Two children: copy in-order successor '+m.v+' here, then delete it below','w',[n,m]);n.v=m.v;v=m.v;n.r=go(n.r,n,'r')}
    return k==='avl'?avlFix(s,F,n,p,sd):n};
   s.root=go(s.root,null,'');if(hit)F('Deleted '+v0,'w',[])}
  else if(op==='find'){const v=num(a);let n=s.root;while(n){F('Compare '+v+' with '+n.v,'c',[n]);if(v===n.v){F('Found '+v,'i',[n]);return}n=v<n.v?n.l:n.r}F(v+' is not in the tree','i',[])}
  else trav(s.root,op,F,n=>n)}};
M.bt={init:()=>({a:[1,2,3,4,5,6]}),rd:(s,h)=>TR(mkTree(s.a),kids2,{is:n=>h.includes(n.i)}),
 ops:[['Insert','ins'],['Delete','del'],['Search','find'],['Inorder','in'],['Preorder','pre'],['Postorder','post']],
 run(s,op,a,b,F){const A=s.a;
  if(op==='ins'){const v=num(a),i=A.length;A.push(v);F('First free spot in level order is index '+i+(i?' (parent index '+((i-1)>>1)+')':' (the root)'),'w',[i])}
  else if(op==='find'){const v=num(a);for(let i=0;i<A.length;i++){F('Level-order check index '+i+': is '+A[i]+' equal to '+v+'?','c',[i]);if(A[i]===v){F('Found '+v,'i',[i]);return}}F(v+' is not in the tree','i',[])}
  else if(op==='del'){const v=num(a),i=A.indexOf(v);if(i<0)throw Error(v+' is not in the tree.');F('Found '+v+' at index '+i+'. Replace it with the last node to keep the tree complete','c',[i,A.length-1]);A[i]=A[A.length-1];A.pop();F('Deleted '+v,'w',[])}
  else trav(mkTree(A),op,F,n=>n.i)}};
M.heap={init:o=>{const s={a:[]};[3,9,5,1,7].forEach(v=>M.heap.run(s,'ins',String(v),'',()=>{},o));return s},
 rd:(s,h)=>TR(mkTree(s.a),kids2,{is:n=>h.includes(n.i)})+BX(s.a,h),ops:[['Insert','ins'],['Extract root','ext'],['Peek','peek']],
 run(s,op,a,b,F,o){const A=s.a,ok=(x,y)=>o.kind==='max'?x>y:x<y,nm=o.kind==='max'?'larger':'smaller';
  if(op==='ins'){const v=num(a);A.push(v);let i=A.length-1;F('Add '+v+' at the end (index '+i+')','w',[i]);while(i>0){const p=(i-1)>>1;F('Compare '+A[i]+' with parent '+A[p],'c',[i,p]);if(ok(A[i],A[p])){[A[i],A[p]]=[A[p],A[i]];F('Swap up: '+A[p]+' is '+nm,'w',[p,i]);i=p}else break}F('Heap property holds','i',[i])}
  else if(op==='peek'){if(!A.length)throw Error('The heap is empty.');F('Root is '+A[0],'i',[0])}
  else{if(!A.length)throw Error('The heap is empty.');const top=A[0];F('Take the root '+top,'c',[0]);A[0]=A[A.length-1];A.pop();const n=A.length;F('Move the last item to the root','w',n?[0]:[]);let i=0;
   while(n){const l=2*i+1,r=l+1;let b=i;if(l<n&&ok(A[l],A[b]))b=l;if(r<n&&ok(A[r],A[b]))b=r;F('Compare '+A[i]+' with its children','c',[i,l,r].filter(x=>x<n));if(b===i)break;[A[i],A[b]]=[A[b],A[i]];F('Swap down with the '+nm+' child','w',[i,b]);i=b}F('Extracted '+top,'i',[])}}};
M.trie={init:o=>{const s={root:{c:{},e:false}};['cat','car','dog'].forEach(w=>M.trie.run(s,'ins',w,'',()=>{}));return s},
 rd:(s,h)=>TR(s.root,n=>Object.keys(n.c).sort().map(k=>n.c[k]),{mean:true,is:n=>h.includes(n),lab:n=>n.k||'•',col:n=>n.e?'#047857':'#1B2236'}),
 ops:[['Insert word','ins'],['Search word','find'],['Starts with','pre']],
 run(s,op,a,b,F){const w=a.trim();if(!/^[a-z]+$/.test(w))throw Error('Use lowercase letters only (a to z).');let n=s.root;
  for(const ch of w){if(!n.c[ch]){if(op!=='ins'){F('No edge '+ch+': '+(op==='find'?'word':'prefix')+' not found','i',[n]);return}n.c[ch]={c:{},e:false,k:ch};F('Create node '+ch,'w',[n.c[ch]])}else F('Edge '+ch+' exists: follow it','c',[n.c[ch]]);n=n.c[ch]}
  if(op==='ins'){n.e=true;F('Mark the end of the word (green)','w',[n])}else if(op==='find')F(n.e?'"'+w+'" is a stored word':'"'+w+'" is only a prefix; no word ends here','i',[n]);else F('Prefix "'+w+'" exists','i',[n])}};
const sbuild=(a,lo,hi)=>{if(lo===hi)return{v:a[lo],lo,hi};const m=(lo+hi)>>1,l=sbuild(a,lo,m),r=sbuild(a,m+1,hi);return{v:l.v+r.v,lo,hi,l,r}};
M.seg={init:()=>{const a=[2,5,1,4,9,3];return{a,root:sbuild(a,0,5)}},rd:(s,h)=>TR(s.root,kids2,{is:n=>h.includes(n),sub:n=>'['+n.lo+','+n.hi+']'})+BX(s.a),
 ops:[['Range sum (l, r)','q'],['Point update (index, value)','u']],
 run(s,op,a,b,F){const n=s.a.length;
  if(op==='q'){const l=num(a,'l'),r=num(b,'r');if(l<0||r>=n||l>r)throw Error('Need 0 ≤ l ≤ r ≤ '+(n-1)+'.');
   const q=x=>{if(r<x.lo||l>x.hi){F('['+x.lo+','+x.hi+'] is outside the query: skip','c',[x]);return 0}if(l<=x.lo&&x.hi<=r){F('['+x.lo+','+x.hi+'] is fully inside: use its sum '+x.v,'w',[x]);return x.v}F('['+x.lo+','+x.hi+'] partly overlaps: ask both children','c',[x]);return q(x.l)+q(x.r)};
   const t=q(s.root);F('Sum of indexes '+l+'..'+r+' = '+t,'i',[])}
  else{const i=num(a,'Index'),v=num(b,'Value');if(i<0||i>=n)throw Error('Index must be from 0 to '+(n-1)+'.');let x=s.root;while(x){F('Walk down to index '+i+': at ['+x.lo+','+x.hi+']','c',[x]);if(x.lo===x.hi)break;x=i<=((x.lo+x.hi)>>1)?x.l:x.r}s.a[i]=v;s.root=sbuild(s.a,0,n-1);F('Leaf updated; sums on the path back to the root are recomputed','w',[])}}};
const fmk=a=>{const t=Array(a.length+1).fill(0);a.forEach((v,i)=>{for(let j=i+1;j<t.length;j+=j&-j)t[j]+=v});return t};
M.fen={init:()=>{const a=[3,2,-1,6,5,4,-3,3];return{a,t:fmk(a)}},
 rd:(s,h)=>'<p class=mut style="padding:6px 8px 0">Original array (positions 1 to '+s.a.length+')</p>'+BX(s.a,[],1)+'<p class=mut style="padding:0 8px">Fenwick array: tree[i] is the sum of the last lowbit(i) items ending at i</p>'+BX(s.t.slice(1),h,1),
 ops:[['Prefix sum (1..i)','pre'],['Add delta (index, delta)','add'],['Range sum (l, r)','rng']],
 run(s,op,a,b,F){const n=s.a.length,chk=(i,nm)=>{if(i<1||i>n)throw Error(nm+' must be from 1 to '+n+'.')};
  const pre=i=>{let t=0,j=i;while(j>0){F('tree['+j+'] = '+s.t[j]+' covers '+(j-(j&-j)+1)+'..'+j+'. Add it, then j = '+(j-(j&-j)),'c',[j]);t+=s.t[j];j-=j&-j}return t};
  if(op==='pre'){const i=num(a,'Index');chk(i,'Index');const t=pre(i);F('Sum of 1..'+i+' = '+t,'i',[])}
  else if(op==='rng'){const l=num(a,'l'),r=num(b,'r');chk(l,'l');chk(r,'r');if(l>r)throw Error('l must not exceed r.');const x=pre(r),y=pre(l-1);F('Range sum = prefix('+r+') − prefix('+(l-1)+') = '+(x-y),'i',[])}
  else{const i=num(a,'Index'),d=num(b,'Delta');chk(i,'Index');s.a[i-1]+=d;let j=i;while(j<=n){s.t[j]+=d;F('tree['+j+'] += '+d+'. Next j = '+(j+(j&-j)),'w',[j]);j+=j&-j}F('Update finished','i',[])}}};
const nb=(s,u,o)=>{const r=[];s.E.forEach(([a,b,w])=>{if(a===u)r.push([b,w]);else if(!o.dir&&b===u)r.push([a,w])});return r};
M.gds={init:()=>({N:['A','B','C','D'],E:[['A','B',4],['A','C',2],['B','D',3],['C','D',1]]}),
 rd:(s,h,o)=>{const N=s.N,P={};N.forEach((n,i)=>{const t=2*Math.PI*i/N.length-Math.PI/2;P[n]=[200+120*Math.cos(t),110+80*Math.sin(t)]});
  let g='<svg class=gr style="height:240px" viewBox="0 0 400 220"><defs><marker id=ah viewBox="0 0 10 10" refX=9 refY=5 markerWidth=7 markerHeight=7 orient=auto><path d="M0 0L10 5L0 10z" fill="#8B93A7"/></marker></defs>';
  s.E.forEach(([u,v,w])=>{const [x1,y1]=P[u],[x2,y2]=P[v],d=Math.hypot(x2-x1,y2-y1)||1,ex=x2-(x2-x1)/d*20,ey=y2-(y2-y1)/d*20;g+=`<line x1=${x1} y1=${y1} x2=${o.dir?ex:x2} y2=${o.dir?ey:y2} stroke="#8B93A7" stroke-width=1.8 ${o.dir?'marker-end="url(#ah)"':''}/>`+(o.wt?`<text x=${(x1+x2)/2} y=${(y1+y2)/2-5} fill="#FBBF24" font-size=11 text-anchor=middle>${w}</text>`:'')});
  N.forEach(n=>{const [x,y]=P[n],on=h.includes(n);g+=`<circle cx=${x} cy=${y} r=17 fill="${on?'#0E7490':'#1B2236'}" stroke="${on?'#22D3EE':'#8B5CF6'}" stroke-width=2.5 /><text x=${x} y=${y+4} text-anchor=middle fill="#E6E9F2" font-weight=700>${esc(n)}</text>`});g+='</svg>';
  const cell=(u,v)=>{const e=s.E.find(e=>(e[0]===u&&e[1]===v)||(!o.dir&&e[0]===v&&e[1]===u));return e?(o.wt?e[2]:1):0};
  const mat='<table><tr><th></th>'+N.map(n=>'<th>'+esc(n)+'</th>').join('')+'</tr>'+N.map(u=>'<tr><th>'+esc(u)+'</th>'+N.map(v=>'<td>'+cell(u,v)+'</td>').join('')+'</tr>').join('')+'</table>';
  const lst=N.map(u=>'<div><b>'+esc(u)+'</b> → '+(nb(s,u,o).map(([v,w])=>esc(v)+(o.wt?'('+w+')':'')).join(', ')||'–')+'</div>').join('');
  return g+`<div class="grid g2" style="padding:8px"><div style="overflow-x:auto"><h3>Adjacency matrix</h3>${mat}</div><div><h3>Adjacency list</h3>${lst}</div></div>`},
 ops:[['Add edge (A-B or A-B:3)','add'],['Remove edge (A-B)','rm'],['Neighbours (node)','nb']],
 run(s,op,a,b,F,o){if(op==='nb'){if(!s.N.includes(a))throw Error('Node '+a+' does not exist.');const r=nb(s,a,o);F('Neighbours of '+a+': '+(r.map(x=>x[0]).join(', ')||'none'),'i',[a,...r.map(x=>x[0])]);return}
  const m=a.match(/^(\w+)\s*-\s*(\w+)\s*(?::\s*(\d+))?$/);if(!m)throw Error('Write an edge as A-B or A-B:4.');const [,u,v,w]=m,same=e=>(e[0]===u&&e[1]===v)||(!o.dir&&e[0]===v&&e[1]===u);
  if(op==='add'){if(s.E.some(same))throw Error('That edge already exists.');const nw=[u,v].filter((x,i,r)=>!s.N.includes(x)&&r.indexOf(x)===i);if(s.N.length+nw.length>10)throw Error('Use at most 10 nodes.');nw.forEach(x=>{s.N.push(x);F('New node '+x,'w',[x])});s.E.push([u,v,o.wt&&w?+w:1]);F('Edge '+u+(o.dir?' → ':' — ')+v+' added: matrix cell'+(o.dir?'':'s (both directions)')+' and list'+(o.dir?'':'s')+' updated','w',[u,v])}
  else{const i=s.E.findIndex(same);if(i<0)throw Error('No such edge.');s.E.splice(i,1);F('Edge removed','w',[u,v])}}};
const hkey=k=>/^-?\d+$/.test(k)?Math.abs(+k):[...k].reduce((x,c)=>x+c.charCodeAt(0),0);
M.hash={init:o=>{const s={t:Array.from({length:7},()=>o.mode==='chain'?[]:null)};['15','22','8','36'].forEach(k=>M.hash.run(s,'ins',k,'1',()=>{},o));return s},
 rd:(s,h,o)=>{const lab=e=>esc(o.map?e.k+':'+e.v:e.k);let n=0;const rows=s.t.map((c,i)=>{let cell;if(o.mode==='chain'){n+=c.length;cell='<div class=chain>'+(c.map(e=>`<div class=nd>${lab(e)}</div>`).join('<span class=ar>→</span>')||'<span class=mut>empty</span>')+'</div>'}else{if(c&&c!=='x')n++;cell=c===null?'<span class=mut>empty</span>':c==='x'?'<span class=mut>deleted marker</span>':`<div class=nd>${lab(c)}</div>`}return `<div class="hrow${h.includes(i)?' h':''}"><b>${i}</b>${cell}</div>`}).join('');return rows+`<p class=mut style="padding:6px 8px">Items ${n} in ${s.t.length} slots, load factor ${(n/s.t.length).toFixed(2)}. Keys that are numbers use key mod ${s.t.length}; text keys use the sum of letter codes.</p>`},
 ops:[['Insert (key, value)','ins'],['Search key','find'],['Delete key','del']],
 run(s,op,a,b,F,o){const k=a.trim();if(!k)throw Error('Enter a key.');const m=s.t.length,h=hkey(k)%m,pr=o.mode==='quad'?t=>(h+t*t)%m:t=>(h+t)%m,v=o.map?(b||'1'):'';
  F('hash('+k+') = '+hkey(k)+' mod '+m+' = '+h,'i',[h]);
  if(o.mode==='chain'){const c=s.t[h],hit=c.findIndex(e=>e.k===k);c.forEach(e=>F('Slot '+h+': compare with '+e.k,'c',[h]));
   if(op==='ins'){if(hit>=0){if(o.map){c[hit].v=v;F('Key exists: value updated','w',[h])}else F(k+' is already stored','i',[h]);return}F(c.length?'Collision: '+c.length+' item(s) already here, so the chain grows':'Slot is empty: store the key','w',[h]);c.push({k,v});F('Stored '+k,'w',[h])}
   else if(op==='find')F(hit>=0?'Found '+k+(o.map?' → '+c[hit].v:''):k+' is not in the table','i',[h]);
   else if(hit<0)F(k+' is not in the table','i',[h]);else{c.splice(hit,1);F('Removed '+k,'w',[h])}return}
  let free=-1,pos=-1;for(let t=0;t<m;t++){const i=pr(t),c=s.t[i];F('Probe slot '+i+(c===null?': empty':c==='x'?': deleted marker, keep going':': holds '+c.k+(c.k===k?'':' (collision)')),'c',[i]);if(c===null){if(free<0)free=i;break}if(c==='x'){if(free<0)free=i;continue}if(c.k===k){pos=i;break}}
  if(op==='ins'){if(pos>=0){if(o.map){s.t[pos].v=v;F('Key exists: value updated','w',[pos])}else F(k+' is already stored','i',[pos]);return}if(free<0)throw Error('No free slot on this probe sequence (table full, or quadratic probing cannot reach one).');s.t[free]={k,v};F('Stored '+k+' in slot '+free,'w',[free])}
  else if(op==='find')F(pos>=0?'Found '+k+' in slot '+pos+(o.map?' → '+s.t[pos].v:''):k+' is not in the table','i',pos>=0?[pos]:[]);
  else if(pos<0)F(k+' is not in the table','i',[]);else{s.t[pos]='x';F('Removed '+k+'. The slot gets a deleted marker so later probes continue past it','w',[pos])}}};
const PY={
arr:`class DynamicArray:
    def __init__(self):
        self.cap, self.n = 2, 0
        self.data = [None] * self.cap
    def append(self, x):
        if self.n == self.cap:             # full: double the capacity
            self.cap *= 2
            new = [None] * self.cap
            for i in range(self.n):
                new[i] = self.data[i]
            self.data = new
        self.data[self.n] = x
        self.n += 1
    def insert(self, i, x):                # O(n): shift items right
        self.append(None)
        for j in range(self.n - 1, i, -1):
            self.data[j] = self.data[j - 1]
        self.data[i] = x`,
list:`class Node:
    def __init__(self, val):
        self.val, self.next = val, None    # doubly: also self.prev

class LinkedList:
    def __init__(self):
        self.head = None
    def push_front(self, val):             # O(1)
        node = Node(val)
        node.next = self.head
        self.head = node
    def find(self, val):                   # O(n)
        cur = self.head
        while cur:
            if cur.val == val:
                return True
            cur = cur.next
        return False
    def delete(self, val):
        if self.head and self.head.val == val:
            self.head = self.head.next
            return
        cur = self.head
        while cur and cur.next:
            if cur.next.val == val:
                cur.next = cur.next.next   # skip the node
                return
            cur = cur.next`,
stack:`stack = []
stack.append(4)      # push
stack.append(8)
top = stack[-1]      # peek -> 8
stack.pop()          # pop  -> 8 (LIFO)`,
queue:`from collections import deque

q = deque()
q.append(4)          # enqueue at rear
q.append(8)
front = q[0]         # peek -> 4
q.popleft()          # dequeue -> 4 (FIFO), O(1)`,
cq:`class CircularQueue:
    def __init__(self, cap):
        self.buf, self.cap = [None] * cap, cap
        self.front = self.size = 0
    def enqueue(self, x):
        if self.size == self.cap:
            raise OverflowError("queue is full")
        self.buf[(self.front + self.size) % self.cap] = x
        self.size += 1
    def dequeue(self):
        if self.size == 0:
            raise IndexError("queue is empty")
        x = self.buf[self.front]
        self.front = (self.front + 1) % self.cap   # wrap around
        self.size -= 1
        return x`,
deque:`from collections import deque

d = deque([4, 8, 15])
d.appendleft(1)      # add front
d.append(23)         # add rear
d.popleft()          # remove front
d.pop()              # remove rear`,
bt:`from collections import deque

class Node:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None

def insert_level_order(root, val):         # first free spot
    node = Node(val)
    if root is None:
        return node
    q = deque([root])
    while q:
        cur = q.popleft()
        if cur.left is None:
            cur.left = node
            break
        if cur.right is None:
            cur.right = node
            break
        q.append(cur.left)
        q.append(cur.right)
    return root

def inorder(r):
    return inorder(r.left) + [r.val] + inorder(r.right) if r else []`,
bst:`class Node:
    def __init__(self, key):
        self.key, self.left, self.right = key, None, None

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.key:
        root.left = insert(root.left, key)
    elif key > root.key:
        root.right = insert(root.right, key)
    return root

def search(root, key):
    while root and root.key != key:
        root = root.left if key < root.key else root.right
    return root is not None

def inorder(r):                            # sorted order
    return inorder(r.left) + [r.key] + inorder(r.right) if r else []`,
avl:`def height(n): return n.h if n else 0
def update(n): n.h = 1 + max(height(n.left), height(n.right))
def balance(n): return height(n.left) - height(n.right)

def rotate_right(y):
    x = y.left
    y.left, x.right = x.right, y
    update(y); update(x)
    return x

def rotate_left(x):
    y = x.right
    x.right, y.left = y.left, x
    update(x); update(y)
    return y

def rebalance(n):
    update(n)
    if balance(n) > 1:                     # left heavy
        if balance(n.left) < 0:
            n.left = rotate_left(n.left)   # Left-Right case
        return rotate_right(n)
    if balance(n) < -1:                    # right heavy
        if balance(n.right) > 0:
            n.right = rotate_right(n.right)  # Right-Left case
        return rotate_left(n)
    return n                               # call after each insert/delete`,
rb:`RED, BLACK = True, False   # left-leaning red-black tree (LLRB)

def is_red(n): return n is not None and n.color == RED

def rotate_left(h):
    x = h.right
    h.right, x.left = x.left, h
    x.color, h.color = h.color, RED
    return x

def rotate_right(h):
    x = h.left
    h.left, x.right = x.right, h
    x.color, h.color = h.color, RED
    return x

def insert(h, key):
    if h is None:
        return Node(key, RED)
    if key < h.key: h.left = insert(h.left, key)
    elif key > h.key: h.right = insert(h.right, key)
    if is_red(h.right) and not is_red(h.left): h = rotate_left(h)
    if is_red(h.left) and is_red(h.left.left): h = rotate_right(h)
    if is_red(h.left) and is_red(h.right):     # flip colors
        h.color, h.left.color, h.right.color = RED, BLACK, BLACK
    return h                                   # root is set to BLACK`,
heap:`class MaxHeap:                           # for a min-heap, flip the comparisons
    def __init__(self):
        self.a = []
    def push(self, x):
        a = self.a
        a.append(x)
        i = len(a) - 1
        while i > 0 and a[i] > a[(i - 1) // 2]:   # sift up
            a[i], a[(i - 1) // 2] = a[(i - 1) // 2], a[i]
            i = (i - 1) // 2
    def pop(self):
        a = self.a
        top, a[0] = a[0], a[-1]
        a.pop()
        i = 0
        while True:                               # sift down
            l, r, b = 2 * i + 1, 2 * i + 2, i
            if l < len(a) and a[l] > a[b]: b = l
            if r < len(a) and a[r] > a[b]: b = r
            if b == i: break
            a[i], a[b] = a[b], a[i]
            i = b
        return top`,
trie:`class TrieNode:
    def __init__(self):
        self.children, self.end = {}, False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.end = True
    def _walk(self, s):
        node = self.root
        for ch in s:
            node = node.children.get(ch)
            if node is None:
                return None
        return node
    def search(self, word):
        n = self._walk(word)
        return n is not None and n.end
    def starts_with(self, prefix):
        return self._walk(prefix) is not None`,
seg:`class SegmentTree:                         # sum, size n (iterative)
    def __init__(self, a):
        self.n = len(a)
        self.t = [0] * self.n + a[:]
        for i in range(self.n - 1, 0, -1):
            self.t[i] = self.t[2 * i] + self.t[2 * i + 1]
    def update(self, i, v):                   # O(log n)
        i += self.n
        self.t[i] = v
        while i > 1:
            i //= 2
            self.t[i] = self.t[2 * i] + self.t[2 * i + 1]
    def query(self, l, r):                    # sum of [l, r], O(log n)
        res, l, r = 0, l + self.n, r + self.n + 1
        while l < r:
            if l & 1: res += self.t[l]; l += 1
            if r & 1: r -= 1; res += self.t[r]
            l //= 2; r //= 2
        return res`,
fen:`class Fenwick:                              # 1-indexed
    def __init__(self, n):
        self.t = [0] * (n + 1)
    def add(self, i, delta):                  # O(log n)
        while i < len(self.t):
            self.t[i] += delta
            i += i & -i                       # next responsible node
    def prefix(self, i):                      # sum of 1..i
        s = 0
        while i > 0:
            s += self.t[i]
            i -= i & -i                       # strip the lowest set bit
        return s
    def range_sum(self, l, r):
        return self.prefix(r) - self.prefix(l - 1)`,
graph:`from collections import defaultdict

class Graph:
    def __init__(self, directed=False):
        self.adj, self.directed = defaultdict(list), directed
    def add_edge(self, u, v, w=1):
        self.adj[u].append((v, w))
        if not self.directed:
            self.adj[v].append((u, w))
    def neighbours(self, u):
        return [v for v, _ in self.adj[u]]

def to_matrix(g, nodes):                      # adjacency matrix
    idx = {n: i for i, n in enumerate(nodes)}
    m = [[0] * len(nodes) for _ in nodes]
    for u in nodes:
        for v, w in g.adj[u]:
            m[idx[u]][idx[v]] = w
    return m`,
hchain:`class HashTable:                           # separate chaining
    def __init__(self, m=7):
        self.m = m
        self.t = [[] for _ in range(m)]
    def put(self, key, val):
        bucket = self.t[hash(key) % self.m]
        for pair in bucket:
            if pair[0] == key:
                pair[1] = val                 # update existing key
                return
        bucket.append([key, val])             # collision: chain grows
    def get(self, key):
        for k, v in self.t[hash(key) % self.m]:
            if k == key:
                return v
        return None`,
hprobe:`DELETED = object()                         # tombstone

class ProbingTable:                           # linear: step = i, quadratic: i * i
    def __init__(self, m=7, quad=False):
        self.m, self.quad = m, quad
        self.t = [None] * m
    def _slot(self, key, i):
        return (hash(key) + (i * i if self.quad else i)) % self.m
    def put(self, key, val):
        free = None
        for i in range(self.m):
            s = self._slot(key, i)
            c = self.t[s]
            if c is None or c is DELETED:
                free = s if free is None else free
                if c is None:
                    break
            elif c[0] == key:
                self.t[s] = (key, val)
                return
        if free is None:
            raise OverflowError("no free slot")
        self.t[free] = (key, val)`};
const D={};
const dd=(id,n,g,t,o,def,use,cx,pro,con,code,mis)=>{D[id]={n,g,t,o,def,use,cx,pro,con,code,mis}};
const LG='Linear',NL='Non-linear',GG='Graph structures',HG='Hashing',GX=['O(1) with a list','O(E) with a list','O(V+E)','O(V+E) list, O(V²) matrix'];
dd('arr','Array',LG,'arr',{},'A fixed-size block of memory holding items side by side. Every item is reached directly by its index.','Look-ups by position, tables, buffers, and the base of almost every other structure.',['O(n) (shifts items)','O(n) (shifts items)','O(n); O(1) by index','O(n)'],'Instant access by index;Compact and cache-friendly','Size is fixed;Insert or delete in the middle shifts items','arr','Forgetting that indexes start at 0 and that insert and delete shift every later item.');
dd('dyn','Dynamic Array',LG,'arr',{dyn:1},'An array that grows by itself. When it is full it allocates a bigger array, usually twice the size, and copies the items. Python’s list works this way.','Python lists, Java ArrayList, C++ vector.',['O(1) at the end (amortized)','O(n)','O(n)','O(n)'],'Grows on demand;O(1) access by index;Amortized O(1) append','Occasional O(n) copy when it grows;Unused capacity wastes memory','arr','Assuming every append costs O(1). The resize step costs O(n); only the average is O(1).');
dd('sll','Singly Linked List',LG,'list',{kind:'single'},'A chain of nodes. Each node holds a value and a pointer to the next node. The first node is the head.','Fast insert at the front, building stacks and queues, memory that grows one node at a time.',['O(1) at head, O(n) at tail','O(n)','O(n)','O(n)'],'O(1) insert at the head;No resizing or shifting','No random access;Extra memory for pointers','list','Overwriting head before linking the new node, which loses the rest of the list.');
dd('dll','Doubly Linked List',LG,'list',{kind:'double'},'Each node points to both the next and the previous node, so you can walk in either direction.','Browser history, undo and redo, LRU caches.',['O(1) at head or tail','O(1) given the node','O(n)','O(n)'],'Walk both ways;O(1) delete when you hold the node','Two pointers per node;More links to keep consistent','list','Updating next but forgetting prev.');
dd('cll','Circular Linked List',LG,'list',{kind:'circ'},'The last node points back to the head, so the list forms a loop with no null at the end.','Round-robin scheduling, repeating playlists.',['O(1) with a tail pointer','O(n)','O(n)','O(n)'],'Can cycle forever;Any node can be the starting point','Easy to create endless loops;Traversal must stop when it returns to the start','list','Looping with “while node is not None”, which never ends on a circular list.');
dd('stack','Stack',LG,'lin',{kind:'stack'},'A last-in, first-out (LIFO) list. You add (push) and remove (pop) only at the top, like a pile of plates.','Undo, the function call stack, bracket matching, DFS.',['O(1) push','O(1) pop','O(n)','O(n)'],'Push and pop are O(1);Very simple','Only the top item is reachable','stack','Popping from an empty stack (underflow).');
dd('queue','Queue',LG,'lin',{kind:'queue'},'A first-in, first-out (FIFO) line. Add (enqueue) at the rear and remove (dequeue) at the front.','Task scheduling, BFS, printer queues.',['O(1) enqueue','O(1) dequeue','O(n)','O(n)'],'Fair ordering;O(1) operations','Only the ends are reachable','queue','Using list.pop(0) in Python, which is O(n). Use collections.deque.');
dd('cq','Circular Queue',LG,'lin',{kind:'cq'},'A queue in a fixed array where the rear wraps around to index 0 after the last slot, so freed space is reused.','Streaming buffers, keyboard input, fixed-size logs.',['O(1)','O(1)','O(n)','O(n) fixed'],'No wasted space after dequeues;O(1) operations','Fixed capacity','cq','Using front == rear for both “empty” and “full”. Keep a size counter.');
dd('deque','Deque',LG,'lin',{kind:'deque'},'A double-ended queue. You can add or remove at both the front and the rear in O(1).','Sliding-window problems, palindrome checks, work stealing.',['O(1) at both ends','O(1) at both ends','O(n)','O(n)'],'Flexible: works as a stack or a queue','No fast access in the middle','deque','Using a plain list, where inserting at index 0 is O(n).');
dd('bt','Binary Tree',NL,'bt',{},'A tree where every node has at most two children, called left and right. Here it is filled level by level (a complete binary tree). Try the three traversals.','Expression trees, decision trees, the base of BSTs and heaps.',['O(1) with an array','O(n)','O(n)','O(n)'],'Natural for hierarchies;Foundation for many trees','No ordering rule, so search is O(n)','bt','Mixing up inorder, preorder and postorder: the name says when the node itself is visited.');
dd('bst','Binary Search Tree',NL,'tree',{kind:'bst'},'A binary tree where everything in the left subtree is smaller than the node and everything in the right subtree is larger. Inorder traversal gives sorted order.','Ordered sets and maps, range queries, sorted data.',['O(h)','O(h)','O(h)','O(n)'],'Sorted order from inorder;O(log n) when balanced','Sorted input makes a chain, so height h becomes n','bst','Inserting sorted data into a plain BST and expecting O(log n). Try 1, 2, 3, 4, 5.');
dd('avl','AVL Tree',NL,'tree',{kind:'avl'},'A BST that keeps itself balanced: at every node the left and right heights differ by at most 1. It rotates after inserts and deletes to restore this. Each node shows its height (h) and balance factor (bf).','Databases and indexes where reads far outnumber writes.',['O(log n)','O(log n)','O(log n)','O(n)'],'Guaranteed O(log n);Very fast look-ups','More rotations than red-black trees;Extra height field per node','avl','Forgetting the double rotations (Left-Right and Right-Left).');
dd('rb','Red-Black Tree',NL,'tree',{kind:'rb'},'A BST where every node is red or black, with rules that keep the longest path at most twice the shortest. This page uses the left-leaning variant and supports insert and search.','Standard libraries: C++ std::map, Java TreeMap.',['O(log n)','O(log n)','O(log n)','O(n)'],'Guaranteed O(log n);Fewer rotations than AVL','Harder to implement than AVL, especially delete','rb','Making the root red. The root is always black.');
dd('maxh','Max Heap',NL,'heap',{kind:'max'},'A complete binary tree stored in an array where every parent is larger than or equal to its children, so the maximum is always at the root.','Priority queues, heap sort, top-k problems.',['O(log n)','O(log n) (extract)','O(n)','O(n)'],'Maximum in O(1);Compact array storage','Searching is O(n);Not fully sorted','heap','Mixing up index formulas: parent = (i−1)//2, children = 2i+1 and 2i+2.');
dd('minh','Min Heap',NL,'heap',{kind:'min'},'The same idea with the order flipped: every parent is smaller than or equal to its children, so the minimum is at the root.','Dijkstra’s algorithm, event simulation, merging sorted lists.',['O(log n)','O(log n) (extract)','O(n)','O(n)'],'Minimum in O(1);Compact array storage','Searching is O(n);Not fully sorted','heap','Expecting the array to be sorted. A heap only orders parents against children.');
dd('trie','Trie',NL,'trie',{},'A tree where each edge is a letter, so words that share a prefix share a path. Green nodes mark where a word ends.','Autocomplete, spell check, IP routing.',['O(L)','O(L)','O(L)','O(total letters)'],'Prefix search in O(L);No hashing needed','Uses a lot of memory','trie','Forgetting to mark the end: “car” is not a word if only “cart” was inserted. L is the word length.');
dd('seg','Segment Tree',NL,'seg',{},'A tree where each node stores the sum of a range of the array. Range queries and point updates both take O(log n). Indexes are inclusive and start at 0.','Range sum, min or max queries with updates.',['O(log n) update','–','O(log n) query','O(n)'],'Fast queries and updates;Works for sum, min, max, gcd','More memory than the array;More code than a Fenwick tree','seg','Off-by-one errors in ranges. Decide early whether ranges are inclusive.');
dd('fen','Fenwick Tree',NL,'fen',{},'A Fenwick tree (Binary Indexed Tree) keeps partial sums in one array so prefix sums and updates take O(log n). Index i covers the last lowbit(i) items ending at i.','Prefix sums with updates, counting inversions.',['O(log n) update','–','O(log n) query','O(n)'],'Tiny code;Only O(n) memory','Best for sums (invertible operations);Less flexible than a segment tree','fen','Using index 0. A Fenwick tree is 1-indexed.');
dd('dg','Directed Graph',GG,'gds',{dir:1},'A graph where each edge has a direction. An edge A→B lets you go from A to B but not back.','Web links, task dependencies, one-way streets.',GX,'Models one-way relations;Basis for topological sort','A→B does not imply B→A','graph','Adding an edge in only one direction when the relation is two-way (or both when it is one-way).');
dd('ug','Undirected Graph',GG,'gds',{},'A graph where edges have no direction: A—B means you can travel both ways, so the matrix is symmetric.','Friendships, road networks, connected components.',GX,'Simple to model symmetric relations;Matrix is symmetric','Each edge is stored twice in the list','graph','Storing only one direction in the adjacency list.');
dd('wg','Weighted Graph',GG,'gds',{wt:1},'A graph where each edge carries a number (weight), such as distance or cost. Add edges like A-B:7.','Maps, routing (Dijkstra), network costs.',GX,'Models costs and distances','Needs weighted algorithms','graph','Using BFS for shortest paths on a weighted graph.');
dd('uwg','Unweighted Graph',GG,'gds',{},'A graph where every edge counts the same. The matrix holds 1 for an edge and 0 for none.','Social networks, mazes (BFS finds the fewest edges).',GX,'Simplest model;BFS gives shortest paths','No costs on edges','graph','Treating an unweighted graph as weighted with random numbers.');
dd('mat','Adjacency Matrix',GG,'gds',{wt:1},'A V×V table where cell [u][v] says whether an edge exists, or its weight. Checking any edge takes O(1).','Dense graphs, Floyd-Warshall.',['O(1)','O(1)','O(1) edge check','O(V²)'],'O(1) edge check;Easy to code','O(V²) memory even when there are few edges','graph','Using a matrix for a huge sparse graph.');
dd('adjl','Adjacency List',GG,'gds',{},'For each node, a list of its neighbours. Memory grows with V+E, so it suits sparse graphs best.','BFS, DFS, Dijkstra on sparse graphs.',['O(1)','O(degree)','O(degree) edge check','O(V+E)'],'Memory proportional to V+E;Fast neighbour loops','Edge check is not O(1)','graph','Forgetting to add the reverse edge in an undirected graph.');
const HX=['O(1) average','O(1) average','O(1) average','O(n)'];
dd('ht','Hash Table',HG,'hash',{mode:'chain'},'A table that turns a key into an array index with a hash function, so look-ups are O(1) on average. This one has 7 slots and uses chaining for collisions.','Caches, symbol tables, counting.',HX,'Very fast average look-ups','Unordered;Worst case O(n) if many keys collide','hchain','Assuming two keys never share a slot. Collisions always need a plan.');
dd('hm','Hash Map',HG,'hash',{mode:'chain',map:1,fb:'value'},'A hash table that stores key → value pairs. Python’s dict is a hash map. Type the key, then the value.','Dictionaries, caches, indexes.',HX,'Fast lookup by key;Flexible values','Unordered;Needs hashable keys','hchain','Using a changeable object (like a list) as a key.');
dd('hs','Hash Set',HG,'hash',{mode:'chain'},'A hash table that stores only keys and ignores duplicates. Python’s set is a hash set.','Removing duplicates, fast membership checks.',HX,'O(1) membership test;Removes duplicates','Unordered;No values','hchain','Expecting items to come out in insertion order.');
dd('coll','Collision Handling',HG,'hash',{mode:'chain',pick:1},'A collision happens when two keys hash to the same slot. The two main fixes are chaining (a list per slot) and open addressing (probe for another slot). Switch the method with the menu.','Every real hash table must handle collisions.',HX,'Chaining never fills up;Probing has no extra lists','Chaining uses extra memory;Probing clusters as it fills','hchain','Ignoring the load factor. Performance drops as the table fills up.');
dd('lp','Linear Probing',HG,'hash',{mode:'lin'},'Open addressing: on a collision, try the next slot (i+1, i+2, …). Deleted slots get a marker so later probes keep going.','Cache-friendly hash tables.',HX,'Simple;Good cache behaviour','Clusters of filled slots build up','hprobe','Emptying a slot on delete. That breaks the probe chain; use a marker.');
dd('qp','Quadratic Probing',HG,'hash',{mode:'quad'},'Open addressing: on a collision, try slots i+1², i+2², i+3², … This spreads items out and reduces clustering.','Hash tables that want fewer clusters.',HX,'Less clustering than linear probing','May not reach every slot unless the table size and load are chosen well','hprobe','Letting the table fill past half full, when the probe sequence can miss free slots.');
dd('chn','Chaining',HG,'hash',{mode:'chain'},'Each slot holds a list of every key that hashes there, so colliding keys simply join the chain.','Java HashMap, many language libraries.',HX,'Never fills up;Simple delete','Extra memory for lists;Long chains slow look-ups','hchain','Letting chains grow long. Resize the table when the load factor gets high.');
/* DS-END */
