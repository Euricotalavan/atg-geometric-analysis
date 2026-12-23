# The actual \(0120324567135476:52\) chart has five marked handlebodies and a genuine genus-one roster

Use the genuine genus-two filling common-null trace with original time word \(0120324567135476\) and mask \(52\), or its simultaneous mirror, in the [eight-crossing actual compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md). Exactly five actual whole boundary-marked handlebodies kill the original trace. Their 25 ordered gluings are five identity doubles, eighteen actual original genus-two destabilizations to \(S^3\), and two actual original genus-two destabilizations to \(L(3,1)\) up to orientation. A supplied integral homology sphere in this particular chart is stabilized. The other actual time word with mask \(52\) is not treated.

## 1. Genuine original tree marks and whole targets

The actual primal and dual trees are \((0,1,3,5,6,7,8)\) and \((2,4,9,10,11)\), with true surviving old edges \(12,13,14,15\) marking \(a,b,c,d\). Solving the genuine disk faces along the original dual tree gives face \(\texttt{bcBaDACd}\) and original trace \(\texttt{DACdBDabcd}\). The complete nontrivial original edge labels are the four retained letters and \(\texttt{DACd}\), \(\texttt B\), \(\texttt D\) at original edges \(2,9,11\), respectively. The local replay below computes all these marks from the actual signed dart rotations and old tree comparison. The survivors form the actual integral homology basis because the elimination is signed integral and the remaining genuine face is balanced.

The [exact algebra in this one marking](poincare-r03-the-eight-crossing-0120324567135476-mask-52-relators-have-five-exact-rank-two-models.md) supplies all five genuine tuples in original order \(a,b,c,d\):
\[
             (p,q,1,p),\quad(p,q,Q,1),\quad(p,1,P,q),
             \quad (1,p,q,P),\quad(p,P,qPP,q).
\]
Each converse tuple is a surjection from the genuine surface group onto the actual free target \(F_2\) killing the stated true traced loop. Hence [Jaco, Lemma 4.1, pp. 373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0) realizes it by an actual marked handlebody and [Biringer–Johnson–Minsky, Lemma 4.2](https://arxiv.org/pdf/1011.0021#page=15) makes that realization unique up to the true boundary marking. Different rows are distinct already on homology, as their paired stacked determinants are nonzero.

## 2. Actual original meridian intersections

Each listed old edge circuit is an embedded circle after rounding actual strip ports in their true original crossing disks. Its rooted word is read starting on its least edge forward. On a shared old strip a bit zero puts first then second lane in the forward dart rotation, with reversed order at the backward end of that same physical strip. A dash means no shared strips. Here all required lane bits are zero. Outside of the uniquely named true crossing disk, the two paired chord sets have nonalternating ends and can be rounded disjointly.
\[
\begin{array}{c|l|l|l|l|c|c}
&\text{first old edges}&\text{word}&\text{second old edges}&\text{word}&\text{bits}&\text{vertex}\\\hline
 I,II&4,5,11,12&\texttt{Ad}&6,7,13,14&\texttt{CB}&-&5\\
 I,III&4,5,11,12&\texttt{Ad}&0,1,2&\texttt{DACd}&-&2\\
 I,IV&4,5,11,12&\texttt{Ad}&6,12&\texttt{a}&0&5\\
 I,V&8,14&\texttt{c}&7,8,12,13&\texttt{BA}&0&7\\
 II,III&4,5,6,11&\texttt{d}&0,1,2&\texttt{DACd}&-&2\\
 II,IV&6,7,13,14&\texttt{CB}&0,8,9,15&\texttt{bd}&-&7\\
 II,V&4,5,6,11&\texttt{d}&7,8,12,13&\texttt{BA}&-&4\\
 III,IV&2,3,4&\texttt{DACd}&0,8,9,15&\texttt{bd}&-&0\\
 III,V&1,2,3,10&\texttt{DACd}&0,2,4,7,8,9,11&\texttt{bACd}&0&0\\
 IV,V&6,12&\texttt{a}&7,8,12,13&\texttt{BA}&0&4
\end{array}
\]
In particular a two-edge entry is a true simple two-strip circuit with distinct vertices, not a monogon or digon *face*. At the displayed crossing the ordered endpoints alternate, giving exactly one geometric intersection on the actual original \(\Sigma\). Both rims are essential, nonseparating by their algebraic intersection. Each actual word dies in its indicated target by the exact check below, so the original Dehn disks give a genuine one-hit pair.

The real two disk-neighborhood balls meet in one footprint square and form the original destabilization ball, as in the [pentagon original disk operation](poincare-r03-an-actual-five-crossing-pentagon-trace-has-five-marked-handlebodies-and-forces-original-destabilization.md), §2. Replacing the genuine once-holed torus footprint by a disk caps the two original cut solid tori and yields an actual old genus-one splitting. The stacked integral determinant in the genuine four-edge basis is one in absolute value for every distinct pair except \(II,V\), where it is three. Hence the actual genus-one splitting is the ordinary \(S^3\) exchange or \(L(3,1)\) up to orientation, respectively. Equal types are genuine identity doubles \(\#^2(S^1\times S^2)\). This exhausts the actual 25 ordered original pairs in the stated chart only.

## 3. Exact local replay

~~~js
const w=[..."0120324567135476"].map(Number),n=8,N=16,D=32,mask=52;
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
const T=[0,1,3,5,6,7,8],S=[2,4,9,10,11],B=[12,13,14,15];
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
if(wds.join("|")!=="bcBaDACd|||||"||red(old.join(""))!=="DACdBDabcd"
  ||JSON.stringify(old)!=="[\"\",\"\",\"DACd\",\"\",\"\",\"\",\"\",\"\",\"\",\"B\",\"\",\"D\",\"a\",\"b\",\"c\",\"d\"]")throw Error("old marks");
const M=[["p","q","","p"],["p","q","Q",""],["p","","P","q"],["","p","q","P"],["p","P","qPP","q"]];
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
const table=[[0,1,[4,5,11,12],"Ad",[6,7,13,14],"CB",0,5,1,0],[0,2,[4,5,11,12],"Ad",[0,1,2],"DACd",0,2,1,0],[0,3,[4,5,11,12],"Ad",[6,12],"a",0,5,1,1],[0,4,[8,14],"c",[7,8,12,13],"BA",0,7,1,1],[1,2,[4,5,6,11],"d",[0,1,2],"DACd",0,2,1,0],[1,3,[6,7,13,14],"CB",[0,8,9,15],"bd",0,7,1,0],[1,4,[4,5,6,11],"d",[7,8,12,13],"BA",0,4,3,0],[2,3,[2,3,4],"DACd",[0,8,9,15],"bd",0,0,1,0],[2,4,[1,2,3,10],"DACd",[0,2,4,7,8,9,11],"bACd",0,0,1,1],[3,4,[6,12],"a",[7,8,12,13],"BA",0,4,1,1]];
for(const [i,j,A,g,B,h,m,v,q,sh] of table){
 if(read(A)!==g||read(B)!==h||!killed(g,M[i])||!killed(h,M[j]))
  throw Error("actual meridian rims");
 const S=A.filter(e=>B.includes(e));
 if(S.length!==sh||m>=1<<S.length)throw Error("old shared strips");
 const vtx=rot.flatMap((r,k)=>["0101","1010"].includes(r.flatMap(d=>{
  const e=edge(d),a=A.includes(e),b=B.includes(e);
  if(!a&&!b)return[];if(!b)return["0"];if(!a)return["1"];
  return ((m>>S.indexOf(e)&1)^(d%2))?["1","0"]:["0","1"];
 }).join(""))?[k]:[]);
 if(vtx.length!==1||vtx[0]!==v)throw Error("not original one-hit");
 if(Math.abs(det(M[i].map((x,k)=>[...ab(x),...ab(M[j][k])])))!==q)throw Error("old homology");
}
console.log("second mask 52: actual tree marks, ten true one-hit pairs and all determinants verified");
~~~