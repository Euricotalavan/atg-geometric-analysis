# The actual \(0120345263157647:53\) chart has four marked handlebodies and twelve original \(S^3\) destabilizations

Use the genuine genus-two filling common-null trace with original word \(0120345263157647\) and mask \(53\), or its simultaneous mirror, from the [actual eight-crossing compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md). Exactly four marked handlebodies kill that trace. Four ordered gluings are actual identity doubles; the other twelve all have a true original one-hit and destabilize to a genus-one splitting of \(S^3\). In particular an integral homology sphere in this supplied chart has this genuine original destabilization.

## 1. True old surfaces and actual whole targets

The actual primal and dual trees are \((0,1,3,4,5,7,11)\), \((2,8,9,13,14)\), with remaining old edges \((6,10,12,15)\) marking \((a,b,c,d)\). The old edge labels in order \(0,\ldots,15\) are
\[
(\varnothing,\varnothing,\texttt{AB},\varnothing,\varnothing,\varnothing,
 \texttt a,\varnothing,\texttt C,\texttt{BAdbaCDc},\texttt b,\varnothing,
 \texttt c,\texttt{ABDab},\varnothing,\texttt d).
\]
The genuine rooted cap word is \(\texttt{CdcABDab}\), and the literal old trace is \(\texttt{ABaCBAdbaCDcbcABDabd}\). The actual strip and cap replay below checks those labels and the original integral homology basis. The [exact signed two-relator argument](poincare-r03-the-eight-crossing-0120345263157647-mask-53-relators-have-four-exact-rank-two-models.md) leaves four free rank-two epimorphisms with images
\[
\begin{array}{c|cccc}
\mathrm I&p^{-1}&p&1&q\\
\mathrm{II}&p^{-2}&p&qp^{-1}&q\\
\mathrm{III}&q&p&q&q\\
\mathrm{IV}&p&1&q&1 .
\end{array}
\]
Each is an actual whole marked handlebody, by Jaco's rank-maximal surface-epimorphism realization and the usual marked kernel criterion [as used in the genuine marked atlas](poincare-r03-marked-handlebody-discrimination-gives-the-finite-minimal-compressionbody-atlas.md). Their homology kernels differ, so the four are distinct. The same kernel on both sides gives the genuine handlebody double \(\#^2(S^1\times S^2)\), since the marking identifies the full disk sets.

## 2. Six one-hit original pairs

A bracket denotes a genuine embedded circuit in the old four-valent trace graph, in the original signed strip-and-disk thickening. The words are read around the circuit starting with the positive orientation of its first listed edge. Each circuit has distinct successive physical vertices until closure. Each row below yields original meridian boundaries under the corresponding whole target since its literal trace word dies in that exact target; embeddedness and nonzero old integral homology give essentiality, and Dehn's lemma gives actual disks. The verifier independently checks each displayed nonzero old exponent vector and the stacked original homology determinant.
\[
\begin{array}{c|l|l|c}
\text{targets}&\text{first edges and word}&\text{second edges and word}&\text{crossing}\\\hline
\mathrm{I,II}&012:\texttt{AB}&(4,9,10,11,12,13):\texttt{BAdbaCBCdcABDab}&1\\
\mathrm{I,III}&012:\texttt{AB}&(6,7,11,12):\texttt{aC}&2\\
\mathrm{I,IV}&012:\texttt{AB}&(4,5,9,10):\texttt{BCdcABDab}&1\\
\mathrm{II,III}&(1,2,3,4,5,10):\texttt{ABB}&(12,13,14):\texttt{cABDab}&4\\
\mathrm{II,IV}&(2,7,12,15):\texttt{ABDc}&(0,10,11,15):\texttt{bd}&0\\
\mathrm{III,IV}&(12,13,14):\texttt{cABDab}&(4,5,9,10):\texttt{BCdcABDab}&4
\end{array}
\]
For the sole shared strip \(15\) the two lanes use order \(0,1\) on the forward bank and \(1,0\) on the opposite bank; all other rows are edge-disjoint. At every old vertex, alternate incoming lane positions iff the two actual disk chords meet. The table gives exactly one such vertex in each row, with no additional contacts inside strips. The actual opposing original meridians make a genuine destabilizing pair. All six original stacked determinants are units; hence all twelve different-target ordered outputs have \(H_1=0\). Their actual genus-one reductions are standard \(S^3\) by the two solid torus meridian slope, not by applying general simply connected recognition.

## 3. Exact physical replay

~~~js
const w=[..."0120345263157647"].map(Number),n=8,N=16,D=32,mask=53;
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
const T=[0,1,3,4,5,7,11],S=[2,8,9,13,14],B=[6,10,12,15];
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
if(wds.join("|")!=="CdcABDab|||||"||red(old.join(""))!=="ABaCBAdbaCDcbcABDabd"
 ||JSON.stringify(old)!=="[\"\",\"\",\"AB\",\"\",\"\",\"\",\"a\",\"\",\"C\",\"BAdbaCDc\",\"b\",\"\",\"c\",\"ABDab\",\"\",\"d\"]")throw Error("old marks");
const M=[["P","p","","q"],["PP","p","qP","q"],["q","p","q","q"],["p","","q",""]];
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
const table=[[0,1,[0,1,2],"AB",[4,9,10,11,12,13],"BAdbaCBCdcABDab",0,1,1,0],[0,2,[0,1,2],"AB",[6,7,11,12],"aC",0,2,1,0],[0,3,[0,1,2],"AB",[4,5,9,10],"BCdcABDab",0,1,1,0],[1,2,[1,2,3,4,5,10],"ABB",[12,13,14],"cABDab",0,4,1,0],[1,3,[2,7,12,15],"ABDc",[0,10,11,15],"bd",0,0,1,1],[2,3,[12,13,14],"cABDab",[4,5,9,10],"BCdcABDab",0,4,1,0]];
for(const [i,j,A,g,B,h,m,v,q,sh] of table){
 const nonzero=z=>[..."abcd"].some(c=>[...z].filter(s=>s===c).length!==[...z].filter(s=>s===sw(c)).length);
 if(read(A)!==g||read(B)!==h||!killed(g,M[i])||!killed(h,M[j])||!nonzero(g)||!nonzero(h))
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
console.log("mask 53: old markings, six real one-contact pairs and all six unit determinants verified");
~~~
