# The actual eight-crossing \(0120341567435276:36\) chart has four marked handlebodies and a genuine genus-one roster

Use the genuine genus-two common-null filling trace with time word \(0120341567435276\) and mask \(36\), or its simultaneous mirror, in the [original eight-crossing compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md). Exactly four whole actual boundary-marked handlebodies kill its trace. Their sixteen ordered original pairs give four identity doubles, ten definite original genus-two destabilizations to \(S^3\), and two original genus-two destabilizations to \(S^1\times S^2\). Thus any original integral homology-sphere pair with this supplied chart is stabilized. The earlier seven-crossing mask \(36\) has a different temporal word and is not invoked.

## 1. Original rooted marks and exact whole targets

The genuine primal and dual trees are \((0,1,3,4,6,7,8)\) and \((2,5,10,11,12)\), respectively; the retained edge marks \(a,b,c,d\) come from original edges \(9,13,14,15\). Solve the actual disk faces along the genuine dual tree, rooting at the face of dart 0 as in the compiler. Apart from the four original surviving single letters, the nontrivial old edge spellings are \(\texttt{Cd}\) at edge 2, \(\texttt{AB}\) at edge 5, and \(\texttt D\) at edges 10 and 11. The actual face and trace read \(\texttt{baDAcBCd}\) and \(\texttt{CdABaDDbcd}\). The local code below checks each of these old rooted words from the genuine rotations. The retained classes form the actual integral surface basis, since the eliminated faces did so integrally and the remaining face is balanced.

The [exact mask-\(36\) algebra for this eight-crossing word](poincare-r03-the-eight-crossing-0120341567435276-mask-36-relators-have-four-exact-rank-two-models.md) supplies the complete list of actual rank-two target words on \(a,b,c,d\):
\[
                (qq,p,q,q),\quad(p,1,q,1),\quad(Pqq,p,1,q),\quad(Pq,p,P,q).
\]
Here \(p,q\) form a genuine free basis. Each is a surjection from the true marked surface group to the rank-two free group killing its original trace. [Jaco, Lemma 4.1, pp. 373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0) realizes them by genuine handlebodies and [Biringer–Johnson–Minsky, Lemma 4.2](https://arxiv.org/pdf/1011.0021#page=15) gives uniqueness for the whole boundary kernel. They are pairwise distinct: the concrete opposite one-hit witnesses below would be impossible for two equal disk lattices, each of which is isotropic. This distinction does not require the one zero stacked determinant to be nonzero.

## 2. Genuine opposite disks and the actual reduced genus one

Each row uses two true embedded circuits in the original graph, sharing no old edge. Read their true words starting on the least edge forward. In the original crossing disks their two chord pairs alternate only at the named vertex.
\[
\begin{array}{c|l|l|l|l|c}
&\text{first old edges}&\text{word}&\text{second old edges}&\text{word}&\text{vertex}\\\hline
 I,II&0,1,2&\texttt{Cd}&7,8,12,13&\texttt{B}&2\\
 I,III&0,1,2&\texttt{Cd}&5,6,10,11&\texttt{ABdd}&1\\
 I,IV&0,1,2&\texttt{Cd}&4,5,6,11&\texttt{ABd}&1\\
 II,III&5,6,7,8,9&\texttt{ABa}&2,3,11,12&\texttt{C}&5\\
 II,IV&7,8,12,13&\texttt{B}&3,4,9,14,15&\texttt{Acd}&6\\
 III,IV&1,2,3,5,10&\texttt{CddAB}&7,12,13,14&\texttt{CB}&2
\end{array}
\]
Use the original strips and simple chords through the actual crossing disks, disjoint at each nonalternating disk and transverse once at the one alternating disk. The respective words die in the asserted true targets (verified below), and the rounded circles are essential and nonseparating by their algebraic intersection \(\pm1\). The actual Dehn disks are therefore genuine opposite meridians meeting once on the old level.

Their original disk neighborhoods meet along one real footprint square. The resulting ball replaces the original once-holed torus by an equatorial disk, attaching only ball caps to the original cut solid tori, as in the [pentagon one-hit argument](poincare-r03-an-actual-five-crossing-pentagon-trace-has-five-marked-handlebodies-and-forces-original-destabilization.md), §2. Thus the old splitting truly destabilizes for every distinct pair. The original homology matrix is the stack of the two actual exponent-sum maps. The determinant has magnitude one except in row \(I,IV\), where it is zero. In the actual genus-one splitting, determinant zero means the two primitive meridian slopes are parallel, hence the gluing is the meridian-to-meridian \(S^1\times S^2\); determinant one gives the ordinary \(S^3\) exchange. Equal marked types are the true doubles \(\#^2(S^1\times S^2)\). This proves the stated exact original sixteen-pair roster.

## 3. Exact original replay

~~~js
const w=[..."0120341567435276"].map(Number),n=8,N=16,D=32,mask=36;
const flip=d=>(d+(d%2?D-3:3))%D,edge=d=>d%2?((d-1)/2+N-1)%N:d/2;
const E=i=>[w[i],w[(i+1)%N]];
const sw=x=>x===x.toLowerCase()?x.toUpperCase():x.toLowerCase();
const inv=w=>[...w].reverse().map(sw).join("");
function red(w){let s=[];for(const c of w){if(s.at(-1)===sw(c))s.pop();else s.push(c);}return s.join("");}
const rot=[],R=[];
for(let i=0;i<n;i++){
 const p=w.indexOf(i),q=w.lastIndexOf(i),
 q0=(mask>>i&1)?[2*p,2*q+1,2*p+1,2*q]:[2*p,2*q,2*p+1,2*q+1];
 rot.push(q0);q0.forEach((d,j)=>R[d]=q0[(j+1)%4]);
}
const f=Array(D).fill(-1),faces=[];
for(let s=0;s<D;s++)if(f[s]<0){let d=s,x=[];
 do{f[d]=faces.length;x.push(d);d=R[flip(d)];}while(d!==s);
 faces.push(x);
}
const T=[0,1,3,4,6,7,8],S=[2,5,10,11,12],B=[9,13,14,15];
function tree(n,E){const p=Array.from({length:n},(_,i)=>i),r=i=>p[i]===i?i:r(p[i]);
  return E.length===n-1&&E.every(([a,b])=>{a=r(a);b=r(b);if(a===b)return false;p[a]=b;return true;});}
if(!tree(n,T.map(E))||!tree(faces.length,S.map(i=>[f[2*i],f[flip(2*i)]]))
    ||new Set([...T,...S,...B]).size!==N)throw Error("actual cut trees");
const raw=Array.from({length:N},(_,i)=>T.includes(i)?"":"abcdefghijklmnop"[i]);
let old=raw.slice(),wds=faces.map(C=>red(C.map(d=>d%2?inv(raw[edge(d)]):raw[edge(d)]).join("")));
const L=Array.from({length:faces.length},()=>[]);
for(const i of S){const a=f[2*i],b=f[flip(2*i)];L[a].push([b,i]);L[b].push([a,i]);}
function cut(i,p){
 for(const [j,e] of L[i])if(j!==p){
   cut(j,i);const s=raw[e],Q=wds[j],k=[...Q].findIndex(c=>c.toLowerCase()===s);
   if(k<0||[...Q].filter(c=>c.toLowerCase()===s).length!==1)throw Error("true cap removal");
   const q=Q.slice(k+1)+Q.slice(0,k),v=Q[k]===s?inv(q):q;
   const r=w=>red([...w].map(c=>c===s?v:c===sw(s)?inv(v):c).join(""));
   old=old.map(r);wds=wds.map(r);
 }
}
cut(0,-1);
const relabel=w=>[...w].map(c=>{
 const k=B.map(e=>raw[e]).indexOf(c.toLowerCase());if(k<0)throw Error("old removed mark");
 return c===c.toLowerCase()?"abcd"[k]:"ABCD"[k];
}).join("");
old=old.map(relabel);wds=wds.map(relabel);
if(wds.join("|")!=="baDAcBCd|||||"||red(old.join(""))!=="CdABaDDbcd"
  ||JSON.stringify(old)!=="[\"\",\"\",\"Cd\",\"\",\"\",\"AB\",\"\",\"\",\"\",\"a\",\"D\",\"D\",\"\",\"b\",\"c\",\"d\"]")throw Error("old marks");
const M=[["qq","p","q","q"],["p","","q",""],["Pqq","p","","q"],["Pq","p","P","q"]];
const killed=(w,M)=>!red([...w].map(c=>{const z=M["abcd".indexOf(c.toLowerCase())];
  return c===c.toLowerCase()?z:inv(z);}).join(""));
function read(Q){
 const start=E(Q[0])[0];let v=start,i=Q[0],s="",seen=new Set();
 for(let j=0;j<Q.length;j++){
  if(seen.has(v))throw Error("not embedded");seen.add(v);
  const e=E(i),k=e.indexOf(v);if(k<0)throw Error("wrong old vertex");
  s+=k?inv(old[i]):old[i];v=e[1-k];
  const r=Q.filter(e=>e!==i&&E(e).includes(v));if(r.length!==1)throw Error("not circuit");
  i=r[0];
 }
 if(v!==start||i!==Q[0])throw Error("not closed");return red(s);
}
const ab=w=>[...w].reduce(([x,y],c)=>[x+(c==="p"?1:c==="P"?-1:0),y+(c==="q"?1:c==="Q"?-1:0)],[0,0]);
const det=M=>M.length?M[0].reduce((s,v,i)=>s+(i%2?-1:1)*v*
 det(M.slice(1).map(r=>r.filter((_,j)=>i!==j))),0):1;
const table=[[0,1,[0,1,2],"Cd",[7,8,12,13],"B",2,1],[0,2,[0,1,2],"Cd",[5,6,10,11],"ABdd",1,1],[0,3,[0,1,2],"Cd",[4,5,6,11],"ABd",1,0],[1,2,[5,6,7,8,9],"ABa",[2,3,11,12],"C",5,1],[1,3,[7,8,12,13],"B",[3,4,9,14,15],"Acd",6,1],[2,3,[1,2,3,5,10],"CddAB",[7,12,13,14],"CB",2,1]];
for(const [i,j,A,g,B,h,v,q] of table){
 if(A.some(e=>B.includes(e))||read(A)!==g||read(B)!==h||!killed(g,M[i])||!killed(h,M[j]))
  throw Error("actual meridian rims");
 const vtx=rot.flatMap((r,k)=>["0101","1010"].includes(r.map(edge).map(e=>
   A.includes(e)?"0":B.includes(e)?"1":"").join(""))?[k]:[]);
 if(vtx.length!==1||vtx[0]!==v)throw Error("not original one-hit");
 if(Math.abs(det(M[i].map((x,k)=>[...ab(x),...ab(M[j][k])])))!==q)throw Error("old homology");
}
console.log("eight crossing mask 36: true strips, six disjoint-strip one-hits and exact determinants verified");
~~~