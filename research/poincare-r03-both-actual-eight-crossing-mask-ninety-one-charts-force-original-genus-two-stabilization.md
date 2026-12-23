# Both actual eight-crossing mask-91 charts force original genus-two stabilization

Use either actual genus-two filling null trace of the [twenty-five-chart compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md) with time word \(0120341562475376\) or \(0120341562735746\), both mask \(91\) (or the simultaneous mirror). For **each** of these two physical charts the four exact boundary-marked handlebodies killing the trace have four identity doubles, and twelve distinct-type ordered pairs which actually destabilize to the ordinary genus-one splitting of \(S^3\). Thus an actual integral homology-sphere splitting carrying either of the two named common-kernel traces is stabilized. Neither their existence on an arbitrary surface diagram nor any other eight-crossing chart is classified here.

## 1. Two old trees and the separate physical markings

The original eight crossing disks and sixteen edge strips are numbered by the actual temporal chart, with oriented dart \(2i\) forward on edge \(i\) and dart \(2i+1\) backward on edge \(i-1\) mod \(16\). Apply the exact old tree–dual-tree compiler. In the first chart the genuine primal tree, dual tree and surviving old edges are
\[
 (0,1,3,4,6,7,10),\qquad(2,5,11,12,13),\qquad(8,9,14,15).
\]
In the second they are
\[
 (0,1,3,4,6,7,9),\qquad(2,5,10,11,12),\qquad(8,13,14,15).
\]
The surviving four rooted letters \(a,b,c,d\) are actual integral homology bases in their respective original charts. The compiler solves a genuine face word at each true dual edge, preserving the positive surface marking. The one remaining face relation has exponent sum zero. In both cases the relator pair is \(\mathsf{dcACBDab},\mathsf{AdBabDACBDabcd}\), but **the old strip images are different** (and are independently checked below). The [exact mask-91 algebra](poincare-r03-two-actual-eight-crossing-mask-ninety-one-relator-pairs-have-four-exact-rank-two-models.md) supplies all four whole handlebody markings on each surface:
\[
 {\rm I}=(p,q,QP,pq),\quad {\rm II}=(p,q,QQ,q),\quad
 {\rm III}=(p,PqPq,QP,q),\quad {\rm IV}=(1,p,q,1).
\]
Different marked types later give determinant one, so their complete boundary markings are indeed distinct on homology.

## 2. Six genuine opposite one-hit pairs in each original chart

Each listed edge set is a true embedded circuit in the old trace graph. Read its word from its least-numbered edge forward, applying the corresponding original elimination. If two sets share a strip, its local lane-order bit is listed in increasing strip order; bit zero reads first rim then second at the forward dart and bit one reverses this order. At an inverse dart take the reverse order, because the two ends belong to the same true untwisted strip. In the actual rotations precisely the indicated disk has an alternating pair of chords.

First chart \(0120341562475376:91\):
\[
\begin{array}{c|l|l|l|l|c|c}
 &\text{first edges}&\text{word}&\text{second edges}&\text{word}&
 \text{bits}&\text{vertex}\\\hline
 {\rm I,II}&(1,2,3,4,5)&AdB&(4,5,6,12)&BACBDab&00&1\\
 {\rm I,III}&(1,2,3,4,5)&AdB&(1,2,3,5,10,11,12)&AdBAdbcadB&0000&4\\
 {\rm I,IV}&(1,2,3,4,5)&AdB&(0,1,2)&Ad&00&1\\
 {\rm II,III}&(2,3,4,5,6,7,8)&AdBa&(0,1,3,7,8,12)&AACBDab&000&1\\
 {\rm II,IV}&(2,3,4,5,6,7,8)&AdBa&(0,1,2)&Ad&0&1\\
 {\rm III,IV}&(0,1,3,7,8,12)&AACBDab&(1,6,7,8)&A&100&5
\end{array}
\]

Second chart \(0120341562735746:91\):
\[
\begin{array}{c|l|l|l|l|c|c}
 &\text{first edges}&\text{word}&\text{second edges}&\text{word}&
 \text{bits}&\text{vertex}\\\hline
 {\rm I,II}&(1,2,3,4,5)&AdB&(1,6,9,12)&Adbca&0&1\\
 {\rm I,III}&(0,2,6,9,12)&ACB&(0,1,3,7,8,10,12)&AACBDab&01&0\\
 {\rm I,IV}&(1,2,3,4,5)&AdB&(0,1,2)&Ad&00&1\\
 {\rm II,III}&(2,3,4,5,6,7,8)&AdBa&(0,1,3,7,8,10,12)&AACBDab&000&1\\
 {\rm II,IV}&(2,3,4,5,6,7,8)&AdBa&(0,1,2)&Ad&0&1\\
 {\rm III,IV}&(0,1,3,7,8,10,12)&AACBDab&(1,6,7,8)&A&100&5
\end{array}
\]
Round both actual circuits by parallel strips and arcs in the named original crossing disks. Any two chords with nonalternating endpoints can be drawn disjointly; alternating chord endpoints give one transverse intersection. No interior strip intersection occurs. This gives two true simple essential nonseparating rims (their algebraic intersection has absolute value one). The exact replay checks their respective words die in the asserted marked targets. Thus Dehn's lemma produces genuine opposite meridian disks on that very original surface.

The two original disk-neighborhood balls meet along one footprint square. Replace the old once-holed torus in their union ball by an equatorial disk, attaching only the disk caps to the two actual cut solid tori. This is genuine original genus-one destabilization. For each of the six unordered pairs, in both original markings the stacked exponent matrix has determinant of absolute value one. By the actual Mayer–Vietoris sequence the closed \(H_1\) is zero, so this reduced genus-one gluing is the standard \(S^3\) meridian–longitude exchange. The equal types are actual identity doubles by marked uniqueness; each is \(\#^2(S^1\times S^2)\). This accounts for all \(4^2\) ordered types separately in each chart.

## 3. Exact local replays

The replay recalculates both actual primal and dual trees, both face words and all original strip words. It then checks the two distinct six-row certificates, including signed reverse-end lanes, the genuine single alternating disk, and the stacked original determinant. It does not select alternative strip perturbations after testing a word.

~~~js
function register(KEY,mask){
const n=8,N=2*n,D=2*N;
const flip=Array.from({length:D},(_,d)=>(d+(d%2?D-3:3))%D);
const edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
function lower(w,start,sign){
  const seen=Array(n).fill(-1);let k=0;
  for(let i=0;i<N;i++){
    const x=w[(start+i*sign+N)%N];
    if(seen[x]===-1)seen[x]=k++;
    if(seen[x]!==w[i])return seen[x]<w[i];
  }return false;
}
const red=a=>{let b=[];for(const x of a)if(b.at(-1)===-x)b.pop();else b.push(x);return b;};
const inv=a=>a.slice().reverse().map(x=>-x);
function forest(n){let a=Array.from({length:n},(_,i)=>i);
  const r=i=>a[i]===i?i:a[i]=r(a[i]);
  return (i,j)=>{i=r(i);j=r(j);if(i===j)return false;a[i]=j;return true;};
}
function compile(W,f,face){
  const join=forest(n),T=[];
  for(let i=0;i<N;i++)if(join(W[i],W[(i+1)%N]))T.push(i);
  const dual=forest(f.length),S=[],A=Array.from({length:f.length},()=>[]);
  for(let i=0;i<N;i++)if(!T.includes(i)){
    const a=face[2*i],b=face[flip[2*i]];
    if(dual(a,b)){S.push(i);A[a].push([b,i]);A[b].push([a,i]);}
  }
  if(T.length!==7||S.length!==5)throw Error("tree counts");
  let old=Array.from({length:N},(_,i)=>T.includes(i)?[]:[i+1]);
  let R=f.map(p=>red(p.flatMap(d=>d%2?inv(old[edge(d)]):old[edge(d)])));
  let trace=red(old.flat());
  function visit(i,prev){
    for(const [j,s] of A[i])if(j!==prev){
      visit(j,i);
      const key=s+1,Q=R[j],k=Q.findIndex(x=>Math.abs(x)===key);
      if(k<0||Q.filter(x=>Math.abs(x)===key).length!==1)throw Error("literal leaf");
      let v=Q.slice(k+1).concat(Q.slice(0,k));if(Q[k]>0)v=inv(v);
      const change=w=>red(w.flatMap(x=>x===key?v:x===-key?inv(v):[x]));
      R=R.map(change);trace=change(trace);old=old.map(change);
    }
  }
  visit(0,-1);
  const B=Array.from({length:N},(_,i)=>i).filter(i=>!T.includes(i)&&!S.includes(i));
  function print(w){return w.map(x=>{
    const a="abcd"[B.indexOf(Math.abs(x)-1)];if(!a)throw Error("old tree image");
    return x>0?a:a.toUpperCase();
  }).join("");}
  if(B.length!==4||R.slice(1).some(x=>x.length)||R[0].length!==8)throw Error("remaining complex");
  const words=[R[0],trace].map(print);
  for(const w of words)for(const a of "abcd")
    if([...w].filter(c=>c===a).length!==[...w].filter(c=>c===a.toUpperCase()).length)
      throw Error("not balanced");
  return {T,S,B,words,old:old.map(print)};
}

const w=[...KEY].map(Number),rot=[],F=new Array(D).fill(-1),f=[];
for(let j=0;j<n;j++){const p=2*w.indexOf(j),q=2*w.lastIndexOf(j),u=(mask>>j&1)?q+1:q,v=2*q+1-u;
rot[p]=u;rot[u]=p+1;rot[p+1]=v;rot[v]=p;}
for(let d=0;d<D;d++)if(F[d]<0){
 let s=d,p=[];do{F[s]=f.length;p.push(s);s=rot[flip[s]];}while(s!==d);f.push(p);}
if(f.length!==6||f.some(p=>p.length<3))throw Error("actual faces");
return compile(w,f,F);
}
function certify(KEY,OLD,ROWS){
const w=[...KEY].map(Number), N=16, D=32, mask=91;
const sw=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const inv=x=>[...x].reverse().map(sw).join("");
function red(x){let s=[];for(const c of x){if(s.at(-1)===sw(c))s.pop();else s.push(c);}
  return s.join("");
}
const sub=OLD;
const targets=[["p","q","QP","pq"],["p","q","QQ","q"],["p","PqPq","QP","q"],["","p","q",""]];
const emit=(r,j,sgn)=>sgn?r[j]:inv(r[j]);
const edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
const rev=d=>(d+(d%2?D-3:3))%D;
const rot=[],out=[];
for(let x=0;x<8;x++){
 const p=w.indexOf(x),q=w.lastIndexOf(x);
 const r=mask>>x&1?[2*p,2*q+1,2*p+1,2*q]:[2*p,2*q,2*p+1,2*q+1];
 rot.push(r);r.forEach((d,j)=>out[d]=r[(j+1)%4]);
}
const E=i=>[w[i],w[(i+1)%N]];
function read(Q){
  let v=E(Q[0])[0],initial=v,i=Q[0],z="",edges=new Set(),verts=new Set();
  for(let j=0;j<Q.length;j++){
    if(edges.has(i)||verts.has(v))throw Error("not a simple circuit");
    edges.add(i);verts.add(v);
    const e=E(i),k=e.indexOf(v);
    if(k<0)throw Error("incorrect traversal");
    z+=emit(sub,i,k===0);v=e[1-k];
    const R=Q.filter(t=>t!==i&&E(t).includes(v));
    if(R.length!==1)throw Error("actual degree is not two");
    i=R[0];
  }
  if(v!==initial||edges.size!==Q.length||i!==Q[0])throw Error("circuit not closed");
  return red(z);
}
const killed=(w,T)=>!red([...w].map(c=>emit(T,"abcd".indexOf(c.toLowerCase()),c===c.toLowerCase())).join(""));
const ab=z=>[...z].reduce(([x,y],c)=>[x+(c==="p"?1:c==="P"?-1:0),y+(c==="q"?1:c==="Q"?-1:0)],[0,0]);
const det=M=>M.length===0?1:M[0].reduce((v,c,i)=>v+(i%2?-1:1)*c*
  det(M.slice(1).map(r=>r.filter((_,j)=>i!==j))),0);


let k=0;for(let i=0;i<targets.length;i++)for(let j=i+1;j<targets.length;j++){
 const [a,x,b,y,v,h,marks]=ROWS[k++];
 if(read(a)!==x||read(b)!==y||!killed(x,targets[i])||!killed(y,targets[j]))throw Error("actual circuit word");
 const shared=a.filter(e=>b.includes(e));if(shared.length!==marks.length||!/^[01]*$/.test(marks))throw Error("physical lanes");
 const m=[...marks].reduce((n,s,i)=>n+(+s<<i),0);
 const alt=[];for(const [z,r]of rot.entries()){let F="";
 for(const d of r){const e=edge(d),u=a.includes(e),v=b.includes(e);
 if(u&&v)F+=((m>>shared.indexOf(e)&1)^ (d%2))?"ba":"ab";else if(u)F+="a";else if(v)F+="b";}
 if(F==="abab"||F==="baba")alt.push(z);}
 if(alt.length!==1||alt[0]!==v)throw Error("one true hit");
 const M=targets[i].map((s,r)=>[...ab(s),...ab(targets[j][r])]);
 if(h!==1||Math.abs(det(M))!==h)throw Error("homology");
}
return k;
}
const rows=[{"key":"0120341562475376","T":[0,1,3,4,6,7,10],"S":[2,5,11,12,13],"B":[8,9,14,15],"old":["","","Ad","","","B","","","a","b","","D","ACBDab","","c","d"],"p":[[[1,2,3,4,5],"AdB",[4,5,6,12],"BACBDab",1,1,"00"],[[1,2,3,4,5],"AdB",[1,2,3,5,10,11,12],"AdBAdbcadB",4,1,"0000"],[[1,2,3,4,5],"AdB",[0,1,2],"Ad",1,1,"00"],[[2,3,4,5,6,7,8],"AdBa",[0,1,3,7,8,12],"AACBDab",1,1,"000"],[[2,3,4,5,6,7,8],"AdBa",[0,1,2],"Ad",1,1,"0"],[[0,1,3,7,8,12],"AACBDab",[1,6,7,8],"A",5,1,"100"]]},{"key":"0120341562735746","T":[0,1,3,4,6,7,9],"S":[2,5,10,11,12],"B":[8,13,14,15],"old":["","","Ad","","","B","","","a","","b","D","ACBDa","b","c","d"],"p":[[[1,2,3,4,5],"AdB",[1,6,9,12],"Adbca",1,1,"0"],[[0,2,6,9,12],"ACB",[0,1,3,7,8,10,12],"AACBDab",0,1,"01"],[[1,2,3,4,5],"AdB",[0,1,2],"Ad",1,1,"00"],[[2,3,4,5,6,7,8],"AdBa",[0,1,3,7,8,10,12],"AACBDab",1,1,"000"],[[2,3,4,5,6,7,8],"AdBa",[0,1,2],"Ad",1,1,"0"],[[0,1,3,7,8,10,12],"AACBDab",[1,6,7,8],"A",5,1,"100"]]}];
for(const {key,T,S,B,old,p} of rows){
const Q=register(key,91);
if(JSON.stringify([Q.T,Q.S,Q.B,Q.old,Q.words])!==JSON.stringify([T,S,B,old,["dcACBDab","AdBabDACBDabcd"]]))throw Error("true separately marked graph");
console.log(key,certify(key,old,p),"actual one-hit pairs (all determinant one)");}

~~~
