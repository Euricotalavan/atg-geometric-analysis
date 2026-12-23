# The actual \(0120324563571476:52\) chart has five marked handlebodies and a genuine genus-one roster

Use the genuine genus-two filling common-null trace with original time word \(0120324563571476\) and mask \(52\), or its simultaneous mirror, in the [eight-crossing actual compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md). Exactly five actual whole marked handlebodies kill the original trace. Their 25 ordered gluings are five identity doubles, eighteen actual original genus-two destabilizations to \(S^3\), and two actual original genus-two destabilizations to \(L(3,1)\) up to orientation. In particular every integral homology sphere carrying this supplied physical chart is stabilized. The other old time word with mask \(52\) is not treated.

## 1. Genuine surface words and actual marked targets

The original spanning tree and dual tree are respectively \((0,1,3,5,6,7,10)\) and \((2,9,11,13,14)\). The true surviving edge marks \(a,b,c,d\) are at old temporal edges \(4,8,12,15\). Solving the original disk faces along the real dual tree as in the compiler leaves face word \(\texttt{bacADCBd}\) and actual trace word \(\texttt{ADCBdabDcd}\). Every nontrivial old edge word is either one of its four preserved letters, the word \(\texttt{ADCBd}\) at original edge 2, or \(\texttt D\) at original edge 9. The replay below obtains this from the actual face rotations and true old signed cuts, not only from the final two formal relations. Because the face eliminations are integral and the remaining face balanced, the four survivors are a genuine original integral homology basis.

The [exact algebra of this actual chart](poincare-r03-the-eight-crossing-0120324563571476-mask-52-relators-have-five-exact-rank-two-models.md) gives the five genuine target word tuples in order \(a,b,c,d\):
\[
       (p,1,1,q),\quad(p,q,PQ,q),\quad(p,P,Q,q),\quad
       (1,p,q,1),\quad(p,q,PQQ,qqpq).
\]
Here \(p,q\) form an actual free basis and capital letters mean inverses. Each tuple is an epimorphism from the true marked surface group killing the actual old trace. These are genuinely marked handlebodies by [Jaco, Lemma 4.1, printed pp. 373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0) and are unique for their actual marked boundary kernels by [Biringer–Johnson–Minsky, Lemma 4.2](https://arxiv.org/pdf/1011.0021#page=15). All are distinct since the stacked determinants below are nonzero.

## 2. Ten disjoint-strip original one-hits

The table uses genuine embedded circuits in the old graph. Read their words starting forward along their least old edge, then applying the actual edge labels of §1. The two sets in each row use disjoint original strips. In the true old rotation the two chord pairs alternate in exactly the named original disk.
\[
\begin{array}{c|l|l|l|l|c}
&\text{first old edges}&\text{word}&\text{second old edges}&\text{word}&\text{vertex}\\\hline
 I,II&2,3,4&\texttt{ADCBda}&7,8,9&\texttt{bD}&3\\
 I,III&2,3,4&\texttt{ADCBda}&0,6,7,12,15&\texttt{cd}&0\\
 I,IV&2,3,4&\texttt{ADCBda}&0,11,14,15&\texttt{d}&0\\
 I,V&2,3,4&\texttt{ADCBda}&6,8,9,11,12,14&\texttt{dBc}&3\\
 II,III&0,1,2&\texttt{ADCBd}&4,5,6,7,8&\texttt{ab}&2\\
 II,IV&0,1,2&\texttt{ADCBd}&4,5,6,9&\texttt{ad}&2\\
 II,V&0,1,2&\texttt{ADCBd}&6,8,9,11,12,14&\texttt{dBc}&1\\
 III,IV&4,5,6,7,8&\texttt{ab}&0,11,14,15&\texttt{d}&6\\
 III,V&4,5,8,13,14&\texttt{ab}&1,2,3,6,9,12&\texttt{ADCBC}&2\\
 IV,V&4,5,6,9&\texttt{ad}&1,2,3,8,11,14&\texttt{ADCBdB}&2
\end{array}
\]
Use actual strip neighborhoods and embedded chords in the original crossing disks. Nonalternating endpoints can be connected by disjoint chords and alternating endpoints by a single transverse pair. Thus the embedded original rims meet exactly once and are both essential by their algebraic intersection. The replay verifies their true words die in the specified actual targets; Dehn's lemma gives original opposite meridians.

The two actual original disk collars give the common footprint square and actual destabilization ball of the [five-crossing proof](poincare-r03-an-actual-five-crossing-pentagon-trace-has-five-marked-handlebodies-and-forces-original-destabilization.md), §2. This replaces the original once-holed torus level by an equatorial disk and caps the two original cut solid tori. The actual stacked exponent map on the genuine four old classes gives \(H_1\) by Mayer–Vietoris: magnitudes are one except for \(IV,V\), whose determinant magnitude is three. The actual genus-one gluing is respectively ordinary \(S^3\) or \(L(3,1)\) up to orientation (both possible coprime residues mod three differ by sign). Equal marked types are the true identity doubles \(\#^2(S^1\times S^2)\). This accounts for every actual original ordered pair in this chart.

## 3. Exact local replay on actual old edges

~~~js
const w=[..."0120324563571476"].map(Number),n=8,N=16,D=32,mask=52;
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
const T=[0,1,3,5,6,7,10],S=[2,9,11,13,14],B=[4,8,12,15];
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
if(wds.join("|")!=="bacADCBd|||||"||red(old.join(""))!=="ADCBdabDcd"
  ||JSON.stringify(old)!=="[\"\",\"\",\"ADCBd\",\"\",\"a\",\"\",\"\",\"\",\"b\",\"D\",\"\",\"\",\"c\",\"\",\"\",\"d\"]")throw Error("old marks");
const M=[["p","","","q"],["p","q","PQ","q"],["p","P","Q","q"],["","p","q",""],["p","q","PQQ","qqpq"]];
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
const table=[[0,1,[2,3,4],"ADCBda",[7,8,9],"bD",3,1],[0,2,[2,3,4],"ADCBda",[0,6,7,12,15],"cd",0,1],[0,3,[2,3,4],"ADCBda",[0,11,14,15],"d",0,1],[0,4,[2,3,4],"ADCBda",[6,8,9,11,12,14],"dBc",3,1],[1,2,[0,1,2],"ADCBd",[4,5,6,7,8],"ab",2,1],[1,3,[0,1,2],"ADCBd",[4,5,6,9],"ad",2,1],[1,4,[0,1,2],"ADCBd",[6,8,9,11,12,14],"dBc",1,1],[2,3,[4,5,6,7,8],"ab",[0,11,14,15],"d",6,1],[2,4,[4,5,8,13,14],"ab",[1,2,3,6,9,12],"ADCBC",2,1],[3,4,[4,5,6,9],"ad",[1,2,3,8,11,14],"ADCBdB",2,3]];
for(const [i,j,A,g,B,h,v,q] of table){
 if(A.some(e=>B.includes(e))||read(A)!==g||read(B)!==h||!killed(g,M[i])||!killed(h,M[j]))
  throw Error("actual meridian rims");
 const vtx=rot.flatMap((r,k)=>["0101","1010"].includes(r.map(edge).map(e=>
   A.includes(e)?"0":B.includes(e)?"1":"").join(""))?[k]:[]);
 if(vtx.length!==1||vtx[0]!==v)throw Error("not original one-hit");
 if(Math.abs(det(M[i].map((x,k)=>[...ab(x),...ab(M[j][k])])))!==q)throw Error("old homology");
}
console.log("first mask 52: actual tree marks, ten disjoint-strip one-hit pairs and all determinants verified");
~~~