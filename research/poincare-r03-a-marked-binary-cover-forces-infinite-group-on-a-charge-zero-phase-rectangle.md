# A marked binary cover forces infinite group on a charge-zero phase rectangle

Keep the first actual convention row \((0,0,1,0,+1)\) of the [compatible charge-zero two-phase reference](poincare-r03-the-actual-charge-zero-mixed-cap-has-an-exact-two-phase-binary-icosahedral-register.md), with its genuine integer phases \((a,b)\). For every
\[
                         a\equiv1\pmod4,\qquad b\equiv1\pmod6,
\]
the same marked epimorphism of the actual filled group onto \(2I\) has an actual connected \(120\)-sheeted cover with \(H_1(-;\mathbb F_2)\cong\mathbb F_2^{12}\). Every such filled group is infinite. In particular \((1,1)\) and \((5,7)\), which have exactly one binary kernel and no \(PSL_2(\mathbb F_7)\) witness in the [earlier joint sieve](poincare-r03-two-exact-marked-finite-targets-force-infinite-group-on-seven-hundred-four-charge-zero-residues.md), now have rigorous infinite-group certificates. No other physical convention row, old phase placement, or rational Betti rank is asserted.

## 1. Use the actual based gluing presentation, not a cover of an unrelated presentation

In this named actual row the \(d\) lip is the first strip, so its lower word is \(L_0=x\); the other strip is the octagon. Keep the true \(P\)-side \((x,y,t)\) and \(Q\)-side \((r,s)\). The unchanged first-row path output of the cited raw register gives the first two lower, upper, and span words in the \(Q\) basis (upper case means inverse):
\[
  A=(s,\;\texttt{SrSRR}),\qquad
  F=(\texttt{rrrsRRR},\;\texttt{rrrSRRSRR}),\qquad
  R=(\texttt{RRR},\;\texttt{rrsRRR}).
\]
The actual \(P\) words are \(h=y^2,\ U=xyxy^{-1},\ H=y^2xy^{-1},\ C=[x,h]^{-1}\), with
\[
  L=(x,hx^{-1}h^{-1}),\quad B=(U,HU^{-1}H^{-1}),\quad
  S=(t^{-1},ht^{-1}H^{-1}).
\]
The relators of the genuine pushout, on those five named generators, are exactly
\[
  txt^{-1}U^{-1},\quad
  L_iA_i^{-1},\quad C^aB_iC^{-a}F_i^{-1}\ (i=0,1),\quad
  S_1C^{-a}R_1^{-1},\quad L_0^b S_0C^{-a}R_0^{-1}.
\]
The third lower and upper cuff equalities are redundant by the pants product on both actual pages; both actual spanning paths remain. These are seven relators, not an assertion that the resulting two-dimensional presentation complex is a spine. It has the exact filled fundamental group by the genuine based van Kampen comparison. This suffices: the first homology of either connected cover is the abelianization with coefficients of the same kernel.

Use the literal first-row matrices on \((x,y,t,r,s)\) from the old witness:
\[
 \left(\begin{pmatrix}0&1\\4&1\end{pmatrix},
 \begin{pmatrix}0&2\\2&1\end{pmatrix},
 \begin{pmatrix}2&2\\1&4\end{pmatrix},
 \begin{pmatrix}2&2\\2&0\end{pmatrix},
 \begin{pmatrix}0&1\\4&1\end{pmatrix}\right)
 \quad \text{in }SL_2(\mathbb F_5).
\]
Their \(C,L_0\) orders are \(4,6\), and they satisfy the seven relators at \((1,1)\). Thus the same matrices define a map at every specified \((a,b)\). An actual finite Cayley traversal verifies surjectivity; no kernel is inferred from a conjugacy-class comparison.

## 2. The exact characteristic-two lifted boundary

Let the vertices be deck states \(g\in2I\). For each presentation generator \(u\) use the positively directed edge \((g,u)\) from \(g\) to \(g\rho(u)\); inverse letters traverse the same directed edge backwards. From every state lift each relator word, checking that it closes. This gives the full cellular boundary in top degree of the presentation cover. Collapse a connected spanning tree with \(119\) edges. The remaining \(600-119=481\) edges are a genuine cellular basis in degree one with zero boundary; the \(7\cdot120=840\) lifted relators give their relations. Equivalently this is the Fox boundary in the signed deck basis with the tree contracted. Rank \(469\) over \(\mathbb F_2\) gives dimension \(12\).

It is enough to check \((a,b)\in\{1,5\}\times\{1,7\}\). Adding \(8\) to \(a\) or \(12\) to \(b\) inserts or deletes a power path whose two halves are identical closed walks in every deck state: \(C^4\) and \(L_0^6\) return to that state. Each inserted or deleted pair has zero edge chain over \(\mathbb F_2\), and the endpoint of the rest of the walk is unchanged, including for inverse powers. Thus the lifted boundary in this same edge basis is periodic with those increments, for all signed exponents in the stated rectangle. The computation below checks rank \(469\) at each of the four marked representatives.

Every member is an actual integral homology sphere. If its group were finite, existence of the onto \(2I\) map would make it nontrivial, and the [PC-free group-only classification](poincare-r03-a-nontrivial-finite-original-homology-sphere-group-is-binary-icosahedral-without-sphere-recognition.md) makes the map an isomorphism. Its \(120\)-sheeted cover would be simply connected and have zero first homology over every field. The positive mod-two rank contradicts that; no geometric classification of the cover is used. A zero in such a mod-two test would not identify the group or its cover, and no characteristic-zero claim is needed here.

## 3. Standalone exact four-case replay

~~~js
function makeComplex(D,a,b,v){
 const ck=(ok,l)=>{if(!ok)throw Error(l)};
 const flip=x=>x===x.toUpperCase()?x.toLowerCase():x.toUpperCase();
 const iw=w=>[...w].reverse().map(flip).join("");
 const rw=w=>[...w].reduce((u,x)=>u.at(-1)===flip(x)?u.slice(0,-1):u+x,"");
 const pow=(w,n)=>n>=0?w.repeat(n):iw(w).repeat(-n);
 const h="yy",U="xyxY",H="yyxY",C=iw("x"+h+"X"+iw(h));
 const L=["x",h+"X"+iw(h),C],B=[U,H+iw(U)+iw(H),C],S=["T",h+"T"+iw(H)];
 const A=["s","SrSRR"],F=["rrrsRRR","rrrSRRSRR"],R=["RRR","rrsRRR"];
 const rs=["txT"+iw(U),L[0]+iw(A[0]),L[1]+iw(A[1]),pow(C,a)+B[0]+pow(C,-a)+iw(F[0]),pow(C,a)+B[1]+pow(C,-a)+iw(F[1]),S[1]+pow(C,-a)+iw(R[1]),pow(L[0],b)+S[0]+pow(C,-a)+iw(R[0])].map(rw);
 const {mul,inv,one}=D, j=w=>"xytrs".indexOf(w.toLowerCase());
 const N=mul.length,m=v.length,tree=new Uint8Array(N*m),seen=new Set([one]),vertices=[one];
 for(let k=0;k<vertices.length;k++){
   const g=vertices[k];
   for(let i=0;i<m;i++){
     const u=mul[g][v[i]];
     if(!seen.has(u)){tree[g*m+i]=1;seen.add(u);vertices.push(u);}
   }
 }
 ck(seen.size===N,"actual epimorphism");
 let n=0,id=Array.from(tree,x=>x?-1:n++),rows=[];
 for(const w of rs)for(let start=0;start<N;start++){
   let g=start, row=new Map;
   for(const x of w){
      let i=j(x),K=v[i],plus=x===x.toLowerCase(), z;
      if(plus){z=id[g*m+i];g=mul[g][K];}else{g=mul[g][inv[K]];z=id[g*m+i];}
      if(z<0)continue;
      const c=(row.get(z)||0)+(plus?1:-1);
      if(c===0)row.delete(z);else row.set(z,c);
   }
   ck(g===start,"relator lift not closed");rows.push(row);
 }
 ck(n===481&&rows.length===840,"lifted CW dimensions"); return {n,rows,rs};
}

function rank2(rows,n){
 const B=Array(n).fill(0n);let rank=0;
 const E=Array.from({length:n},(_,i)=>1n<<BigInt(i));
 for(const r of rows){
   let v=0n;
   for(const [i,a] of r)if(a%2)v^=E[i];
   while(v){
      const i=v.toString(2).length-1;
      if(B[i]) v^=B[i];
      else {B[i]=v;rank++;break;}
   }
   if(rank===n)break;
 }
 return rank;
}

const ck=(ok,l)=>{if(!ok)throw Error(l)};
const mod=x=>(x%5+5)%5,G=[];
for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++)
 if(mod(a*d-b*c)===1)G.push([a,b,c,d]);
const id=new Map(G.map((g,i)=>[g.join(""),i])),one=id.get("1001");
ck(G.length===120,"deck group order");
const mul=G.map(([a,b,c,d])=>G.map(([e,f,g,h])=>id.get([mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)].join(""))));
const inv=mul.map(r=>r.indexOf(one));
const v=[[0,1,4,1],[0,2,2,1],[2,2,1,4],[2,2,2,0],[0,1,4,1]].map(g=>id.get(g.join("")));
const ev=w=>[...w].reduce((g,x)=>{
 const k=v["xytrs".indexOf(x.toLowerCase())];return mul[g][x===x.toLowerCase()?k:inv[k]];
},one);
const ord=k=>{let r=k,n=1;while(r!==one){r=mul[r][k];if(++n>120)throw Error("order");}return n;};
ck(ord(ev("yyxYYX"))===4&&ord(v[0])===6,"real cuff orders");
const out=[];
for(const a of [1,5])for(const b of [1,7]){
 const c=makeComplex({mul,inv,one},a,b,v),rank=rank2(c.rows,c.n);
 ck(rank===469,"actual mod-2 rank");
 out.push([a,b,c.n,c.rows.length,rank,c.n-rank]);
}
return out;
~~~
