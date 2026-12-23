# The actual eight-crossing mask-42 chart has five marked handlebodies and a genuine genus-one roster

Use only the genuine genus-two null-homologous filling ribbon with temporal word \(0120341546726357\) and mask \(42\), or its simultaneous mirror, from the [eight-crossing actual compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md). Exactly five whole boundary-marked genus-two handlebodies kill its actual old trace. Their 25 ordered gluings consist of five identity doubles, eighteen original genus-two destabilizations of \(S^3\), and two original genus-two destabilizations of \(L(3,1)\) up to orientation. Thus any original integral homology sphere with this supplied chart is stabilized, not by a different marking but by its own original two disks. No other eight-crossing chart or trace existence is asserted.

## 1. True old words and the five real marks

The original spanning tree is \((0,1,3,4,6,8,9)\). The true dual face tree edges are \((2,5,7,12,15)\). Collapse the first and solve the five genuine disk-face words along the second, towards the face of dart 0 as in the [actual compiler](poincare-r03-eight-crossing-genus-two-filling-ribbons-have-twenty-five-actual-four-generator-charts.md), §1. The surviving true edges \(10,11,13,14\) mark \(a,b,c,d\) in their original temporal directions. The resulting nontrivial edge words are: old edge 2 reads \(\texttt{bDCBcA}\); edge 5 reads \(\texttt B\); edge 7 reads \(\texttt C\); and edges 10, 11, 13, 14 read their corresponding single letters. Every other old edge reads the identity. The one remaining surface face and old trace read exactly
\[
                      \texttt{dabDCBcA},\qquad \texttt{bDCBcABCabcd}.
\]
All these signed true edge marks are rechecked below from the actual rotations, not inferred just from this pair of final words. The four surviving classes form the genuine integral surface basis, since the face eliminations are signed integral and the remaining face is balanced.

The [exact mask-42 algebra theorem](poincare-r03-the-eight-crossing-mask-forty-two-relator-pair-has-five-exact-rank-two-models.md) classifies the whole marked quotient into the actual original \(F_2\) target. The five slots of images in order \(a,b,c,d\) are
\[
       (p,q,1,QP),\quad(p,q,Q,1),\quad(p,q,p,P),
       \quad(p,QpQQ,q,qP),\quad(1,1,p,q),
\]
where \(p,q\) is an actual free basis and capital letters denote inverses. Conversely these are actual onto maps, so [Jaco, Lemma 4.1, printed pp. 373–374](https://doi.org/10.1090/S0002-9947-1969-0253340-0) realizes all five as genuine marked handlebodies and [Biringer–Johnson–Minsky, Lemma 4.2](https://arxiv.org/pdf/1011.0021#page=15) makes each unique for its actual boundary kernel. The marks are distinct already on integral homology because their distinct-row stacked determinants below are nonzero.

## 2. Ten actual opposite pairs with one original intersection

Here each edge set is an actual embedded circuit in the original trace graph, with its word read starting along its least old edge forward, then using the old marks above. The two sets in every row are physically edge-disjoint. In the true crossing rotations their chord endpoints alternate exactly at the displayed vertex.
\[
\begin{array}{c|l|l|l|l|c}
&\text{first old edges}&\text{word}&\text{second old edges}&\text{word}&\text{vertex}\\\hline
 I,II &2,3,11,12& bDCBcAB&0,6,14,15&d&0\\
 I,III&2,3,11,12& bDCBcAB&7,8,9,14&CD&6\\
 I,IV&7,8,10,11,14&CBAD&1,2,3,6,13&bDCBcAc&2\\
 I,V&1,2,3,4,5&bDCBcAB&9,10,11&ab&2\\
 II,III&5,6,7&BC&0,1,2&bDCBcA&1\\
 II,IV&5,6,7&BC&2,11,12,13,14,15&bDCBcADCB&5\\
 II,V&5,6,7&BC&0,1,10,15&A&1\\
 III,IV&1,6,9,10,12,13&Ac&2,7,8,11,14,15&bDCBcADCB&7\\
 III,V&0,1,2&bDCBcA&9,10,11&ab&2\\
 IV,V&1,2,3,6,13&bDCBcAc&9,10,11&ab&2
\end{array}
\]
In the actual chord disks round each true circuit, taking disjoint chords at all nonalternating disks and a transverse pair at the unique alternating disk. Between them the actual old strips are disjoint. Both rims are essential and nonseparating by their algebraic intersection \(\pm1\); the word checks below give actual original meridian disks by Dehn's lemma.

The two original disk collars give the actual one-hit destabilizing ball as in the [pentagon disk-neighborhood operation](poincare-r03-an-actual-five-crossing-pentagon-trace-has-five-marked-handlebodies-and-forces-original-destabilization.md), §2. The old once-holed torus footprint in that ball is replaced by an actual equatorial disk, attaching only balls to the two cut solid tori. Thus every distinct-type case gives the actual genus-one splitting. The genuine first-homology presentation is the stack of the two actual maps on the old integral basis. Its determinant has magnitude three in row \(IV,V\), and one in all other distinct rows. A genuine genus-one splitting with first homology of order three is \(L(3,1)\) up to orientation (the coprime complementary coordinate is \(1\) or \(-1\bmod3\)); order one gives the ordinary \(S^3\) exchange. Equal-type marks are the actual identity doubles \(\#^2(S^1\times S^2)\), not integral homology spheres. This finishes the exact original roster.

## 3. Exact old marks and physical replay

~~~js
const w=[..."0120341546726357"].map(Number),n=8,N=16,D=32,mask=42;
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
const T=[0,1,3,4,6,8,9],S=[2,5,7,12,15],B=[10,11,13,14];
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
if(wds.join("|")!=="dabDCBcA|||||"||red(old.join(""))!=="bDCBcABCabcd"
  ||JSON.stringify(old)!=="[\"\",\"\",\"bDCBcA\",\"\",\"\",\"B\",\"\",\"C\",\"\",\"\",\"a\",\"b\",\"\",\"c\",\"d\",\"\"]")throw Error("old marks");
const M=[["p","q","","QP"],["p","q","Q",""],["p","q","p","P"],
 ["p","QpQQ","q","qP"],["","","p","q"]];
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
const table=[[0,1,[2,3,11,12],"bDCBcAB",[0,6,14,15],"d",0,1],[0,2,[2,3,11,12],"bDCBcAB",[7,8,9,14],"CD",6,1],[0,3,[7,8,10,11,14],"CBAD",[1,2,3,6,13],"bDCBcAc",2,1],[0,4,[1,2,3,4,5],"bDCBcAB",[9,10,11],"ab",2,1],[1,2,[5,6,7],"BC",[0,1,2],"bDCBcA",1,1],[1,3,[5,6,7],"BC",[2,11,12,13,14,15],"bDCBcADCB",5,1],[1,4,[5,6,7],"BC",[0,1,10,15],"A",1,1],[2,3,[1,6,9,10,12,13],"Ac",[2,7,8,11,14,15],"bDCBcADCB",7,1],[2,4,[0,1,2],"bDCBcA",[9,10,11],"ab",2,1],[3,4,[1,2,3,6,13],"bDCBcAc",[9,10,11],"ab",2,3]];
for(const [i,j,A,g,B,h,v,q] of table){
 if(A.some(e=>B.includes(e))||read(A)!==g||read(B)!==h||!killed(g,M[i])||!killed(h,M[j]))
  throw Error("actual meridian rims");
 const vtx=rot.flatMap((r,k)=>["0101","1010"].includes(r.map(edge).map(e=>
   A.includes(e)?"0":B.includes(e)?"1":"").join(""))?[k]:[]);
 if(vtx.length!==1||vtx[0]!==v)throw Error("not original one-hit");
 if(Math.abs(det(M[i].map((x,k)=>[...ab(x),...ab(M[j][k])])))!==q)throw Error("old homology");
}
console.log("mask 42: actual tree marks, ten disjoint-strip one-hit pairs and all determinants verified");
~~~