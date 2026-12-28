// Independently verify the literal mode table in the native source and complete output sequence.
// Parameters SOURCE = complete cpp; MODES = concatenated previous six JSONL mode-sieve rows;
// OUT = entire concatenated native stdout (in exact increasing job order, 1 then 3).
const a=MODES.trim().split('\n').map(JSON.parse).filter(o=>o.which!=='U')
  .flatMap(o=>o.ret.map(x=>({M:o.M,K:o.which==='H'?0:1,w:x.w,r:x.r,t:x.term})));
a.sort((x,y)=>y.t.length-x.t.length||x.M-y.M||y.K-x.K||x.w.localeCompare(y.w)||x.r.localeCompare(y.r));
if(a.length!==744)throw Error('wrong mode count');
const body=SOURCE.split('vector<Job> jobs={')[1].split('};')[0];
const matches=[...body.matchAll(/\{([01]),([01]),"([0-5]{12})","([01]{6})",(-1|[0-5]),(-1|[0-5])\}/g)];
if(matches.length!==a.length)throw Error('wrong literal job count');
const lines=OUT.trimEnd().split('\n');
if(lines.length!==1488)throw Error('wrong output row count');
const totals=new Map();
for(let i=0;i<a.length;i++){
 const x=a[i],t=[x.t[0]??-1,x.t[1]??-1],m=matches[i];
 if(JSON.stringify([+m[1],+m[2],m[3],m[4],+m[5],+m[6]])!==JSON.stringify([x.M,x.K,x.w,x.r,...t]))throw Error('job mismatch '+i);
 // Independent actual parity split: each raw M label occurs exactly twice and stays on one parity.
 let mp=Array(6).fill(-1),count=Array(6).fill(0),n=[0,0];
 [...x.w].forEach((v,j)=>{v=+v;count[v]++;if(mp[v]!==-1&&mp[v]!==j%2)throw Error('M same-target parity');mp[v]=j%2;});
 if(count.some(v=>v!==2))throw Error('M multiplicity');
 const ap=mp.map((v,z)=>v^(x.K?+x.r[z]:0));ap.forEach(v=>n[v]++);
 if(n[0]!==3||n[1]!==3)throw Error('balance');
 if(x.t.length===2&&ap[x.t[0]]===ap[x.t[1]])throw Error('terminal parity');
 for(let p=0;p<2;p++){
  const y=lines[2*i+p].split(' '),g={};if(y[0]!=='TOTAL'||+y[1]!==i||+y[2]!==x.M||y[3]!==x.w||y[4]!==x.r||+y[5]!==x.K||y[6]!==t.join(',')||+y[7]!==2*p+1)throw Error('output roster '+i);
  for(let z=8;z<y.length;z+=2)g[y[z]]=y[z+1];
  const gen=2*120**(2-x.t.length)*20**x.t.length;
  if(+g.gen!==gen)throw Error('word count '+i);
  if(['full','primitive','sphere','connected'].some(k=>+g[k]!==0))throw Error('survivor');
  const key=[x.M,x.K,x.t.length].join(' '),v=totals.get(key)||[0,0,0,0,0,0];
  v[0]++;['gen','modes','local','chainfail','gaussfail'].forEach((k,j)=>v[j+1]+=+g[k]);totals.set(key,v);
 }
}
const arr=[...totals].sort((a,b)=>a[0].localeCompare(b[0]));
for(const [k,v] of arr)console.log(k+' '+v.join(' '));
console.log('total '+Array.from({length:6},(_,i)=>arr.reduce((t,x)=>t+x[1][i],0)).join(' '));
