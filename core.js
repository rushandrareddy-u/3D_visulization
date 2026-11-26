const $=(s,e=document)=>e.querySelector(s);
const LS={g(k,d){try{const v=localStorage.getItem('av_'+k);return v?JSON.parse(v):d}catch(e){return d}},s(k,v){try{localStorage.setItem('av_'+k,JSON.stringify(v))}catch(e){}}};
const day=()=>new Date().toISOString().slice(0,10);
const P=()=>LS.g('p',{visited:{},runs:0,steps:0,secs:0,days:{},q:{a:0,c:0},recent:[]});
function save(p){LS.s('p',p)}
function bump(f){const p=P();f(p);p.days[day()]=(p.days[day()]||0)+1;save(p)}
setInterval(()=>{if(!document.hidden)bump(p=>{p.secs+=10})},10000);
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function hl(c){return esc(c).replace(/(#.*)$/gm,'<span class=cm>$1</span>').replace(/\b(def|return|for|in|while|if|else|elif|and|or|not|range|len|import|from|break|continue|None|float|True|False)\b/g,'<span class=k>$1</span>')}

/* ---------- algorithm engine: every visual comes from these event lists ---------- */
