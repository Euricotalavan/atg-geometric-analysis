// Exact signed integral ordinary boundary-cover Schreier H1, with peripheral unit elimination.
// Same genuine half-twist automorphism convention as the F2 orbit.
const trans=[[1,0,2],[0,2,1],[2,1,0]], I=[0,1,2],orig=[0,0,1,1,2,2];
const perms3=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function assert(x,m){if(!x)throw Error(m||"assert")}
function expand(w){let a=[];for(let x of w)if(x===6)a.push(-5,-4,-3,-2,-1);else if(x===-6)a.push(1,2,3,4,5);else a.push(x);return a}
function permIndex(p){return trans.findIndex(q=>p.every((x,i)=>x===q[i]))}
function path(r,w,s){let v=Array(15).fill(0);for(let x of expand(w)){let j=Math.abs(x)-1,t=trans[r[j]][s];v[3*j+(x>0?s:t)]+=Math.sign(x);s=t}return [s,v]}
function wordPerm(r,w){return I.map(s=>path(r,w,s)[0])}
function add(v,w,c=1){for(let i=0;i<v.length;i++){v[i]+=w[i]*c;assert(Number.isSafeInteger(v[i]))}return v}
function basis(r){
 let uf=[0,1,2],tree=[[],[],[]],other=[];
 function f(x){while(uf[x]!==x)x=uf[x];return x}
 for(let j=0;j<5;j++)for(let s=0;s<3;s++){
   let t=trans[r[j]][s],e=3*j+s;
   if(f(t)!==f(s)){uf[f(t)]=f(s);tree[s].push([t,e,1]);tree[t].push([s,e,-1]);}else other.push([s,t,e]);
 }
 function cross(s,t,p=-1){if(s===t)return Array(15).fill(0);for(let [s2,e,sign] of tree[s])if(s2!==p){let q=cross(s2,t,s);if(q){q[e]+=sign;return q}}return null}
 let cycles=[];for(let [s,t,e] of other){let q=cross(t,s);assert(q);q[e]+=1;cycles.push(q)}
 assert(cycles.length===13);
 let rel=[];
 for(let j=1;j<=6;j++){
   let seen=[false,false,false],w=[j];
   for(let s=0;s<3;s++)if(!seen[s]){
      let t=s,v=Array(15).fill(0);do{seen[t]=true;let z=path(r,w,t);t=z[0];add(v,z[1])}while(t!==s);
      rel.push(other.map(([s,t,e])=>v[e]))
   }
 }
 assert(rel.length===12);
 let expr=Array.from({length:13},(_,i)=>Array.from({length:13},(_,j)=>+(i===j))),active=Array.from({length:13},(_,i)=>i), piv=[];
 while(true){
    let i=-1,j=-1;
    for(let nr=0;nr<rel.length&&i<0;nr++)for(let k of active)if(Math.abs(rel[nr][k])===1){i=nr;j=k;break}
    if(i<0)break;
    let row=rel.splice(i,1)[0],coeff=row[j];piv.push(j);
    for(let v of [...rel,...expr]){
      let a=-v[j]/coeff;add(v,row,a);assert(v[j]===0)
    }
    active=active.filter(k=>k!==j)
 }
 assert(active.length===2&&rel.every(v=>v.every(x=>x===0)),"unit elimination did not finish");
 function coord(v){
  let bd=[0,0,0];for(let j=0;j<5;j++)for(let s=0;s<3;s++){let t=trans[r[j]][s],a=v[3*j+s];bd[s]-=a;bd[t]+=a}assert(bd.every(x=>x===0),"not cycle");
  let v0=Array(13).fill(0);for(let k=0;k<13;k++)add(v0,expr[k],v[other[k][2]]);
  assert(v0.every((x,k)=>active.includes(k)||x===0));return active.map(k=>v0[k])
 }
 let q=active.map(k=>cycles[k]);assert(coord(q[0])[0]===1&&coord(q[0])[1]===0&&coord(q[1])[0]===0&&coord(q[1])[1]===1);
 return {q,coord,piv};
}
const key=r=>r.join("");let reps=[];for(let k=0;k<729;k++){let r=[];for(let n=k,i=0;i<6;i++,n=Math.floor(n/3))r.push(n%3);if(new Set(r).size>1&&I.every(s=>{let t=s;for(let a of r)t=trans[a][t];return t===s}))reps.push(r)}
let ridx=new Map(reps.map((r,i)=>[key(r),i]));assert(reps.length===240);const bases=reps.map(basis),n0=ridx.get(key(orig));
function apply(m,v){return m[0].map((x,i)=>x*v[0]+m[1][i]*v[1])}
function compose(m,n){return n.map(v=>apply(m,v))}
const ident=[[1,0],[0,1]],det=m=>m[0][0]*m[1][1]-m[0][1]*m[1][0];
let gen=[];
for(let i=1;i<=5;i++)for(let s of [1,-1]){let aut=Array.from({length:6},(_,j)=>[j+1]);if(s===1){aut[i-1]=[i,i+1,-i];aut[i]=[i]}else{aut[i-1]=[i+1];aut[i]=[-(i+1),i,i+1]}gen.push({i,s,aut})}
let tr=reps.map((r,n)=>gen.map(({i,s,aut})=>{
 let r2=aut.map(w=>permIndex(wordPerm(r,w)));let k=ridx.get(key(r2));assert(k!==undefined);let chain=[];
 for(let j=0;j<5;j++)for(let s=0;s<3;s++){let [t,v]=path(r,aut[j],s);assert(t===trans[r2[j]][s]);chain.push(v)}
 function map(v){let z=Array(15).fill(0);for(let i=0;i<15;i++)add(z,chain[i],v[i]);return z}
 let m=bases[k].q.map(q=>bases[n].coord(map(q)));assert(Math.abs(det(m))===1);return {k,m}
}));
for(let r=0;r<240;r++)for(let j=0;j<10;j++){let t=tr[r][j],u=tr[t.k][j^1];assert(u.k===r&&JSON.stringify(compose(t.m,u.m))===JSON.stringify(ident))}
function relabel(k){let r=reps[k];let choices=perms3.filter(p=>orig.every((a,j)=>I.every(s=>p[trans[a][s]]===trans[r[j]][p[s]])));assert(choices.length===1,"not liftable");let p=choices[0];function map(v){let z=Array(15).fill(0);for(let i=0;i<15;i++)z[3*Math.floor(i/3)+p[i%3]]+=v[i];return z}return bases[n0].q.map(q=>bases[k].coord(map(q)))}
function evalWord(w){let r=n0,m=ident,p=[0,1,2,3,4,5];for(let x of w){let j=2*(Math.abs(x)-1)+(x<0?1:0),t=tr[r][j];m=compose(m,t.m);r=t.k;let a=Math.abs(x);[p[a-1],p[a]]=[p[a],p[a-1]]}
 let A=compose(m,relabel(r));assert(det(A)===1);return {word:w,perm:p.join(""),A}
}
const words=[[],[2,-4,-3,-3,2,-3,-3,4],[2,-1,-1,-4,3,3,2,-4],[2,2,4,-3,2,2,-3,-4],[2,-1,-1,-3,-3,2],[2,-4,-3,-3,2,5,5,-4],[1],[3],[5],[1,1],[3,3],[5,5]];
const c=bases[n0].coord(path(orig,[1,2],0)[1]);console.log(JSON.stringify({actualIntegralBasis:bases[n0].q,oldCore:c,unitPivotsAllTuples:bases.length,words:words.map(evalWord)}));

// R660: actual pure endpoint crossings and the separate off-diagonal lower shear.
const strand=[0,1,0,1,2,2]; // x1,x2,y1,y2,z0,z1: actual old lower pairings
function shear(w){
 let p=[0,1,2,3,4,5],n=Array.from({length:6},()=>Array(6).fill(0));
 for(let x of w){let i=Math.abs(x)-1,a=Math.min(p[i],p[i+1]),b=Math.max(p[i],p[i+1]);n[a][b]+=Math.sign(x);[p[i],p[i+1]]=[p[i+1],p[i]]}
 assert(p.join("")==="012345","not pure");let c=[0,0,0];
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){assert(n[a][b]%2===0,"not pure pair count");
  if(strand[a]!==strand[b]){let i=strand[a]+strand[b]-1;c[i]^=((n[a][b]/2)%2+2)%2}}
 return c;
}
function invword(w){return w.slice().reverse().map(x=>-x)}
const B=[5,5],B0=[1,1],V=[2,-4,-3,-3,2,-3,-3,4],U=[2,-1,-1,-3,-3,2],W=[2,-4,-3,-3,2,5,5,-4];
const S=B.concat(V),T=invword(S.concat(S,U)),ST=S.concat(T);
const K0=B0.concat(invword(B)),K1=ST.concat(ST,ST),K2=W.concat(invword(S.concat(S,V,T)));
const wr={B,B0,V,U,W,S,T,K0,K1,K2};
let rec={};for(let [a,w] of Object.entries(wr)){let ev=evalWord(w),c=shear(w);assert(ev.perm==="012345");rec[a]={A:ev.A,C:c,word:w}}
assert(JSON.stringify(rec.S.A)===JSON.stringify([[0,-1],[1,0]]));
assert(JSON.stringify(rec.T.A)===JSON.stringify([[1,0],[1,1]]));
for(let a of ["K0","K1","K2"])assert(JSON.stringify(rec[a].A)===JSON.stringify(ident));
let image=new Set;for(let k=0;k<8;k++){let c=[0,0,0];for(let i=0;i<3;i++)if(k>>i&1)for(let j=0;j<3;j++)c[j]^=rec["K"+i].C[j];image.add(c.join(""))}
assert(image.size===8);
console.log(JSON.stringify({pairing:strand,records:rec,kernelShears:[...image].sort()}));
