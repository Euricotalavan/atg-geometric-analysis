"use strict";
const assert=(b,s)=>{if(!b)throw Error(s)};
const neg={a:"A",A:"a",b:"B",B:"b"};
const inv=s=>[...s].reverse().map(x=>neg[x]).join("");
function red(w){const r=[];for(const x of w){if(r.at(-1)===neg[x])r.pop();else r.push(x)}while(r.length&&r[0]===neg[r.at(-1)]){r.shift();r.pop()}return r.join("")}
function cyc(w){const z=red(w); const rotations=s=>[...s].map((_,i)=>s.slice(i)+s.slice(0,i));return [...rotations(z),...rotations(inv(z))].sort()[0]||""}
function shift(w,sign){const z=sign?"ba":"Ba";return cyc([...w].map(x=>x==="a"?z:x==="A"?inv(z):x).join(""))}
function perm(a,i,fn){if(i===a.length){fn(a);return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(a,i+1,fn);[a[i],a[j]]=[a[j],a[i]]}}
function test(w){
 let N=w.length; assert(N===10&&w===cyc(w),"bad normalized short row");
 const E=[...w].map((x,i)=>[neg[x],w[(i+1)%N]]);
 const connected=new Set(["a"]);for(let it=0;it<4;it++)for(const [u,v] of E){if(connected.has(u))connected.add(v);if(connected.has(v))connected.add(u)}
 assert(connected.size===4,"nonconnected");
 const cuts={};
 for(const x of "aAbB"){
   const others=[..."aAbB"].filter(y=>y!==x&&y!==neg[x]);
   const d=E.filter(e=>e.includes(x)).length,t=[];
   for(let mask=0;mask<4;mask++){
     const S=new Set([x,...others.filter((_,i)=>mask>>i&1)]);
     t.push(E.filter(([u,v])=>S.has(u)!==S.has(v)).length);
   }
   assert(d===5&&Math.min(...t)>=d,"not minimal");cuts[x]=t;
 }
 // Arc i goes from after occurrence i (even dart) to before occurrence i+1 (odd dart).
 // For each letter occurrence, port[0] lies at its lowercase disk spot, port[1] at inverse.
 const port=[...w].map((x,i)=>x===x.toLowerCase()?[(2*i+2*N-1)%(2*N),2*i]:[2*i,(2*i+2*N-1)%(2*N)]);
 const L={a:[],b:[]};[...w].forEach((x,i)=>L[x.toLowerCase()].push(i));
 const r=new Int32Array(2*N),counts={};let total=0;
 function reg(q){for(let i=0;i<q.length;i++){const u=q[i],v=q[(i+1)%q.length];r[port[u][0]]=port[v][0];r[port[v][1]]=port[u][1]}}
 perm(L.a,1,aa=>{reg(aa);perm(L.b,1,bb=>{reg(bb);const seen=new Uint8Array(2*N);let faces=0;
   for(let i=0;i<2*N;i++)if(!seen[i]){faces++;let j=i;do{seen[j]=1;j=r[j^1]}while(j!==i)}
   total++;counts[faces]=(counts[faces]||0)+1;
 })});
 assert(total===576&&!counts[8],"planar inverse-port rotation encountered");
 return {cuts,counts,total};
}
const certs=[];
for(const p of ["a","A"])for(const q of ["a","A"])for(const plus of [false,true]){
 const w=plus?"b"+p+"B"+q+"b"+inv(p)+"baBB"+inv(q):"b"+p+"B"+q+"bbaB"+inv(p)+"B"+inv(q);
 const images=[shift(w,false),shift(w,true)];const sign=images.findIndex(s=>s.length===10);
 assert(sign>=0,"no demonstrated Whitehead reduction");
 const z=images[sign];certs.push({p,q,plus,w,shift:sign?"a->ba":"a->Ba",z,...test(z)});
}
console.log(JSON.stringify(certs));