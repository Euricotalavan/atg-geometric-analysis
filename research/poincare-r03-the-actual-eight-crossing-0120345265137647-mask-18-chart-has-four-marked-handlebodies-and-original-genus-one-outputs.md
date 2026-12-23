# The actual eight-crossing \(0120345265137647:18\) chart has four marked handlebodies and a genuine genus-one roster

Use the genuine genus-two common-null filling trace with time word \(0120345265137647\) and mask \(18\), or its simultaneous mirror, in the [actual eight-crossing compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md). Exactly four whole actual boundary-marked handlebodies kill its trace. Their sixteen ordered original pairs consist of four genuine identity doubles, ten genuine original genus-two destabilizations of \(S^3\), and two genuine original genus-two destabilizations of \(S^1\times S^2\). Thus any original integral homology sphere with this supplied chart is stabilized. Neither mask \(100\) on this temporal word nor the other word with mask \(18\) is treated.

## 1. Genuine old tree marks and four whole boundary kernels

The original primal and dual trees are \((0,1,3,4,5,7,11)\) and \((2,6,8,9,15)\), with original surviving rooted marks \(a,b,c,d\) at edges \(10,12,13,14\). Solve the genuine face words along the actual dual tree towards the face containing dart zero. The actual face and original trace reduce to \(\texttt{adbcDCAB}\) and \(\texttt{BCAcDCabcd}\). Apart from the four retained single letters, the only nontrivial old edge words are \(\texttt B,\texttt{CA},\texttt{cD},\texttt C\) at edges \(2,6,8,9\), respectively. The local code below computes all these marked old words from the actual signed rotations. The retained classes give the original integral surface basis because each eliminated face is solved integrally and the remaining face is balanced.

The [exact rank-two free target theorem for this particular chart](poincare-r03-the-eight-crossing-0120345265137647-mask-18-relators-have-four-exact-rank-two-models.md) gives the four whole marked tuples
\[
                     (1,p,PQ,q),\quad(Q,p,Q,q),\quad(P,p,P,q),\quad(p,1,q,1).
\]
Here \(p,q\) are an actual free basis. All four are genuine epimorphisms of the marked surface group killing the stated actual trace. [Jaco, Lemma 4.1, pp. 373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0) realizes them as whole marked handlebodies and [Biringer–Johnson–Minsky, Lemma 4.2](https://arxiv.org/pdf/1011.0021#page=15) gives genuine marked uniqueness. They are distinct because the concrete original opposite one-hit disks below cannot belong to two equal isotropic meridian lattices.

## 2. The genuine opposite pairs and their actual genus-one outcomes

Each listed edge circuit uses distinct old vertices until closing, and its true word is read starting along its least edge forward. Each pair uses disjoint original strips. The displayed vertex is the sole actual crossing disk where the two sets of chord endpoints alternate.
\[
\begin{array}{c|l|l|l|l|c}
&\text{first old edges}&\text{word}&\text{second old edges}&\text{word}&\text{vertex}\\\hline
 I,II&12,13,14&\texttt{bcd}&6,7,8&\texttt{CAcD}&6\\
 I,III&12,13,14&\texttt{bcd}&4,5,9,10&\texttt{Ca}&4\\
 I,IV&5,6,7,13&\texttt{CAc}&0,1,2&\texttt{B}&2\\
 II,III&6,7,8&\texttt{CAcD}&1,2,3,10&\texttt{BA}&2\\
 II,IV&6,7,8&\texttt{CAcD}&0,1,2&\texttt{B}&2\\
 III,IV&4,5,9,10&\texttt{Ca}&0,1,2&\texttt{B}&1
\end{array}
\]
Use the true strips and rounded chords in the original crossing disks. At every nonalternating disk the two chord arcs may be taken disjoint, while at the unique alternating disk one transverse crossing occurs. Both rims are essential and nonseparating by their algebraic intersection of magnitude one. The exact check verifies the two true marked words die in each row's genuine targets, so Dehn's lemma gives the original opposite meridian pair.

Their actual disk neighborhoods meet along a footprint square. The [usual original one-hit ball operation](poincare-r03-an-actual-five-crossing-pentagon-trace-has-five-marked-handlebodies-and-forces-original-destabilization.md), §2, replaces the original once-holed-torus footprint by an actual disk, capping only the two original cut solid tori. Thus the old splitting actually destabilizes to the true genus-one splitting. By the original integral Mayer–Vietoris sequence the determinant of the stacked exponent maps gives the homology presentation. All distinct rows have determinant of magnitude one except \(II,III\), which has determinant zero. After the genuine destabilization, the first outcome is the usual meridian–longitude \(S^3\) exchange; determinant zero means primitive meridians are parallel, giving the ordinary \(S^1\times S^2\) gluing. Equal marks are true identity doubles \(\#^2(S^1\times S^2)\). This accounts for every actual original ordered pair in the supplied chart.

## 3. Exact original physical replay

~~~js
const w=[..."0120345265137647"].map(Number),n=8,N=16,D=32,mask=18;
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
const T=[0,1,3,4,5,7,11],S=[2,6,8,9,15],B=[10,12,13,14];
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
if(wds.join("|")!=="adbcDCAB|||||"||red(old.join(""))!=="BCAcDCabcd"
  ||JSON.stringify(old)!=="[\"\",\"\",\"B\",\"\",\"\",\"\",\"CA\",\"\",\"cD\",\"C\",\"a\",\"\",\"b\",\"c\",\"d\",\"\"]")throw Error("old marks");
const M=[["","p","PQ","q"],["Q","p","Q","q"],["P","p","P","q"],["p","","q",""]];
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
const table=[[0,1,[12,13,14],"bcd",[6,7,8],"CAcD",6,1],[0,2,[12,13,14],"bcd",[4,5,9,10],"Ca",4,1],[0,3,[5,6,7,13],"CAc",[0,1,2],"B",2,1],[1,2,[6,7,8],"CAcD",[1,2,3,10],"BA",2,0],[1,3,[6,7,8],"CAcD",[0,1,2],"B",2,1],[2,3,[4,5,9,10],"Ca",[0,1,2],"B",1,1]];
for(const [i,j,A,g,B,h,v,q] of table){
 if(A.some(e=>B.includes(e))||read(A)!==g||read(B)!==h||!killed(g,M[i])||!killed(h,M[j]))
  throw Error("actual meridian rims");
 const vtx=rot.flatMap((r,k)=>["0101","1010"].includes(r.map(edge).map(e=>
   A.includes(e)?"0":B.includes(e)?"1":"").join(""))?[k]:[]);
 if(vtx.length!==1||vtx[0]!==v)throw Error("not original one-hit");
 if(Math.abs(det(M[i].map((x,k)=>[...ab(x),...ab(M[j][k])])))!==q)throw Error("old homology");
}
console.log("eight crossing mask 18: true strips, six disjoint-strip one-hits and exact determinants verified");
~~~