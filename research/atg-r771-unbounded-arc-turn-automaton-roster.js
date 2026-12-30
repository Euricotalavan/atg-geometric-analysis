
function perms(n){let a=Array.from({length:n},(_,i)=>i),out=[];function go(k){if(k===n){out.push(a.slice());return}for(let i=k;i<n;i++){[a[k],a[i]]=[a[i],a[k]];go(k+1);[a[k],a[i]]=[a[i],a[k]]}}go(0);return out}
const ps=Array.from({length:7},(_,n)=>n?perms(n):[]);
function canon(n,E,root=-1){let M=Array.from({length:n},()=>Array(n).fill(0));for(let[u,v]of E){M[u][v]++;if(u!==v)M[v][u]++}let best=null,bp;for(let p of ps[n]){if(root>=0&&p[0]!==root)continue;let s="";for(let i=0;i<n;i++)for(let j=i;j<n;j++)s+=M[p[i]][p[j]];if(best===null||s<best){best=s;bp=p}}let inv=Array(n);for(let i=0;i<n;i++)inv[bp[i]]=i;let edges=E.map(([u,v])=>[Math.min(inv[u],inv[v]),Math.max(inv[u],inv[v])]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return {key:best,n,E:edges,root:root<0?-1:0}}
const trees=[null,[{n:1,E:[]}]];
for(let n=2;n<=6;n++){let seen=new Map;for(let t of trees[n-1])for(let i=0;i<n-1;i++){let c=canon(n,[...t.E,[i,n-1]]);seen.set(c.key,c)}trees[n]=[...seen.values()]}
const rooted=[],unicyclic=[];
for(let n=1;n<=6;n++){let seen=new Map,uc=new Map;for(let t of trees[n]){for(let r=0;r<n;r++){let c=canon(n,t.E,r);seen.set(c.key,c)}for(let i=0;i<n;i++)for(let j=i;j<n;j++){let c=canon(n,[...t.E,[i,j]]);uc.set(c.key,c)}}rooted[n]=[...seen.values()];unicyclic[n]=[...uc.values()]}
function rootedVers(list,rt){if(!rt)return list.map(x=>({...x,root:-1}));let s=new Map;for(let t of list)for(let r=0;r<t.n;r++){let c=canon(t.n,t.E,r);s.set(c.key,c)}return [...s.values()]}
function adj(g){let N=Array.from({length:g.n},()=>new Set);for(let[u,v]of g.E){if(u!==v){N[u].add(v);N[v].add(u)}}return N}
function graphs(){let out=[];for(let n=2;n<=6;n++)for(let t of rooted[n])out.push({kind:0,A:t,B:null});
for(let a=1;a<=6;a++)for(let b=1;b<=4;b++)if(a+b<=7)for(let rootA of [false,true]){if(rootA&&b<2||!rootA&&b>3)continue;let B={n:b,E:Array.from({length:b-1},(_,i)=>[0,i+1]),root:rootA?-1:0};for(let A of rootedVers(unicyclic[a],rootA))out.push({kind:1,A,B})}return out}
function valid(g){let {A,B,kind}=g;let n=A.n+(B?.n||0),E=[...A.E,...(B?B.E.map(([u,v])=>[u+A.n,v+A.n]):[])],root=A.root>=0?A.root:B?B.root+A.n:-1;
let N=adj({n,E}),fa=[...E,[root,root]];
for(let mask=0;mask<1<<n;mask++){let S=[];for(let i=0;i<n;i++)if(mask>>i&1)S.push(i);if(S.some((v,i)=>S.slice(i+1).some(w=>N[v].has(w))))continue;let k=S.length,sa=S.every(x=>x<A.n),sb=S.every(x=>x>=A.n);
if(k>4||kind&&(sa||sb)&&k>3)return false;
let hit=fa.filter(([u,v])=>mask>>u&1||mask>>v&1).length;
if(k>=3&&n-hit>=3)return false;
if((!kind&&k===4)||(kind&&sa&&k===3)){let forces=(v,w)=>v===root||w===root||E.some(([u,z])=>u===z&&(u===v||u===w))||[...N[v]].some(q=>!N[w].has(q))||[...N[w]].some(q=>!N[v].has(q));
if(S.every((v,i)=>S.slice(i+1).every(w=>forces(v,w))))return false;
}
}
return true}
const all=graphs(),cases=all.filter(valid);
return {total:all.length,cases:cases.map(g=>{const A=g.A;let E=[...A.E,...(A.root>=0?[[A.root,A.root]]:[])],N=adj(A),req=[];for(let v=0;v<A.n;v++)for(let i=0;i<E.length;i++){let[u,w]=E[i];if(v!==u&&v!==w&&!N[v].has(u)&&!N[v].has(w))req.push([v,i])}return {kind:g.kind,n:A.n,E,root:A.root,B:g.B,req}})}
