# The actual eight-crossing \(0120345267431576:34\) chart has four marked handlebodies and a genuine genus-one roster

Use the genuine genus-two common-null filling trace with time word \(0120345267431576\) and mask \(34\), or its simultaneous mirror, in the [original eight-crossing compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md). Exactly four whole actual boundary-marked handlebodies kill its trace. The sixteen ordered original pairs give four true identity doubles, ten genuine original genus-two destabilizations of \(S^3\), and two genuine original genus-two destabilizations of \(S^1\times S^2\). Thus any original integral homology sphere with this supplied chart is stabilized. No existence or forcing of the chart, and no other temporal word, is asserted.

## 1. The actual inherited edge marking and four whole targets

The original primal tree uses \((0,1,3,4,5,7,8)\), the genuine dual tree uses \((2,6,9,10,11)\), and the surviving marks \(a,b,c,d\) are the true original edges \(12,13,14,15\). Solving the six true disk-face words along the original dual tree towards the face of dart zero gives the sole remaining surface face \(\texttt{aDbcBACd}\), and the original temporal trace \(\texttt{CdABDDabcd}\). The only nontrivial original edge spellings apart from the four surviving letters are \(\texttt{Cd}\), \(\texttt A\), \(\texttt B\), \(\texttt D\), \(\texttt D\) at old edges \(2,6,9,10,11\), respectively. The code below computes these true old edge words after signed tree elimination rather than relying on just the final relator pair. The retained classes are the genuine integral surface basis because these eliminations are integral and the final original face is exponent-balanced.

The [exact mask-34 rank-two classification](poincare-r03-the-eight-crossing-0120345267431576-mask-34-relators-have-four-exact-rank-two-models.md) gives all four genuine target tuples on the actual \(a,b,c,d\):
\[
                (p,QQ,q,q),\quad(pp,q,1,p),\quad(p,q,QP,p),\quad(p,P,q,1).
\]
Here \(p,q\) are a true free basis. These are all genuine epimorphisms on the supplied actual marked surface. [Jaco, Lemma 4.1, pp. 373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0) realizes them by actual marked handlebodies, and [Biringer–Johnson–Minsky, Lemma 4.2](https://arxiv.org/pdf/1011.0021#page=15) gives uniqueness for their true marked boundary kernels. They are distinct: an original opposite one-hit as checked below is impossible for two equal actual isotropic disk lattices, even in the one determinant-zero row.

## 2. Real original meridians and their reduced genus-one outputs

Each circuit below uses distinct original vertices until its return, and its true marked word is read starting from its least-numbered edge forward. The two circuits in each row share no original strips; their old crossing-disk endpoints alternate at precisely the displayed physical vertex.
\[
\begin{array}{c|l|l|l|l|c}
 &\text{first old edges}&\text{word}&\text{second old edges}&\text{word}&\text{vertex}\\\hline
 I,II&0,1,2&\texttt{Cd}&5,10,11,12&\texttt{Add}&1\\
 I,III&0,1,2&\texttt{Cd}&4,5,11,12&\texttt{Ad}&1\\
 I,IV&0,1,2&\texttt{Cd}&6,7,8,13&\texttt{AB}&2\\
 II,III&1,2,3,11&\texttt{C}&6,7,13,14&\texttt{ACB}&2\\
 II,IV&1,2,3,11&\texttt{C}&6,7,8,13&\texttt{AB}&2\\
 III,IV&4,5,11,12&\texttt{Ad}&0,1,7,15&\texttt{d}&1
\end{array}
\]
Round the two actual circuit paths in their original strips and genuine crossing disks. Nonalternating chord endpoints can be joined disjointly, and the unique alternating pair produces an actual transverse intersection. Hence both rounded rims are essential and nonseparating by their algebraic intersection. In the stated true targets each indicated word dies, as checked below; Dehn's lemma gives their genuine old opposite disks.

Their two real disk-neighborhoods meet along the one original footprint square and make the actual destabilizing ball of the [pentagon one-hit operation](poincare-r03-an-actual-five-crossing-pentagon-trace-has-five-marked-handlebodies-and-forces-original-destabilization.md), §2. Thus the original splitting destabilizes to the true genus-one level, instead of merely obtaining an auxiliary low-genus model. The stacked exponent maps in the actual four-edge basis give the original Mayer–Vietoris presentation of \(H_1\). The determinant has magnitude one in all distinct rows except \(I,III\), whose determinant is zero. In the actual genus-one splitting the former gives the standard \(S^3\) exchange and the latter gives parallel primitive meridian slopes and hence the ordinary \(S^1\times S^2\) gluing. Equal rows instead give the genuine identity doubles \(\#^2(S^1\times S^2)\). This accounts for every actual marked pair in the supplied chart.

## 3. Exact physical replay

~~~js
const w=[..."0120345267431576"].map(Number),n=8,N=16,D=32,mask=34;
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
const T=[0,1,3,4,5,7,8],S=[2,6,9,10,11],B=[12,13,14,15];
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
if(wds.join("|")!=="aDbcBACd|||||"||red(old.join(""))!=="CdABDDabcd"
  ||JSON.stringify(old)!=="[\"\",\"\",\"Cd\",\"\",\"\",\"\",\"A\",\"\",\"\",\"B\",\"D\",\"D\",\"a\",\"b\",\"c\",\"d\"]")throw Error("old marks");
const M=[["p","QQ","q","q"],["pp","q","","p"],["p","q","QP","p"],["p","P","q",""]];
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
const table=[[0,1,[0,1,2],"Cd",[5,10,11,12],"Add",1,1],[0,2,[0,1,2],"Cd",[4,5,11,12],"Ad",1,0],[0,3,[0,1,2],"Cd",[6,7,8,13],"AB",2,1],[1,2,[1,2,3,11],"C",[6,7,13,14],"ACB",2,1],[1,3,[1,2,3,11],"C",[6,7,8,13],"AB",2,1],[2,3,[4,5,11,12],"Ad",[0,1,7,15],"d",1,1]];
for(const [i,j,A,g,B,h,v,q] of table){
 if(A.some(e=>B.includes(e))||read(A)!==g||read(B)!==h||!killed(g,M[i])||!killed(h,M[j]))
  throw Error("actual meridian rims");
 const vtx=rot.flatMap((r,k)=>["0101","1010"].includes(r.map(edge).map(e=>
   A.includes(e)?"0":B.includes(e)?"1":"").join(""))?[k]:[]);
 if(vtx.length!==1||vtx[0]!==v)throw Error("not original one-hit");
 if(Math.abs(det(M[i].map((x,k)=>[...ab(x),...ab(M[j][k])])))!==q)throw Error("old homology");
}
console.log("eight crossing mask 34: true strips, six disjoint-strip one-hits and exact determinants verified");
~~~