# An actual one-cusp correction has a compressed scar action with its marked meridian

Use the true opposite chart with the **negative lane meridian restored**, so only the actual old \(c_1\) cusp is open. Give the genuine finite **uncorrected** one-cusp overlap diagram to the [executable scar register](poincare-r03-an-executable-actual-scar-register-extracts-six-generators-and-marked-cusp-words.md). Give also the actual word actions of the few chosen page correction factors, using the shared true spine loops and two marked lip accesses below. One can compute a straight-line word presentation for the **actual corrected** one-cusp group and its actual peripheral words without building the full iterated PL overlay. Its reuse graph has at most linearly many gates in the number of iterated elementary actions at fixed word data; expanded relator lengths can be exponentially larger. There is no claim of a CAD time bound or of an evaluated standard-bridge numeric presentation here.

## 1. The true powers act on a single fixed overlap and its based access

Let \(S\) be the genuine level with its actual \(c_1\) annulus interior removed. The actual correction \(g\) moves the opposite marking while fixing the real \(c_1\) collar pointwise. Use the simultaneous old-level re-marking by \(g^{-1}\) to keep \(B\) in its **uncorrected** marking. The near bank is then marked by \(g^{-1}\), so its true evaluation on a level path \(r\) is \(i_A(g(r))\), not \(i_A(g^{-1}(r))\): to read that path in the old near marking take the inverse of the new near attaching map. The opposite map \(i_B\) remains unchanged. This is an actual transport of the genuine exterior and keeps its collar, not a free-algebra change of its unknown cusp words.

Choose the common marked root \(o\) at any actual point fixed by all correction factors (for example on the true \(c_2\) collar), and let \(s_-,s_+\) be the two real tree accesses from \(o\) to the named \(c_1\) lips. The real root and both physical endpoints are fixed under all the true correction maps. Choose the five actual free loops \(z_1,\dots,z_5\) of the finite overlap graph spine. For an elementary factor \(f\) of the actual correction, the finite action data are
\[
        U_l(z)=f(z_l)\quad(1\le l\le5),\qquad
        D_\pm(z)=f(s_\pm)s_\pm^{-1}\quad\text{in }\pi_1(S,o).
\]
In the last equation use the two real paths with the same endpoints, not a chosen conjugate or a closure across the drilled tube. Read these words by applying just the specified one actual factor to the five polygonal loops and both real accesses. If images do not already run in the initial triangulation, refine their overlay with the original triangulation and send each refined vertex to an original vertex of its least carrier simplex, respecting the original marked endpoints. Each refined edge then lies in an original simplex and has the indicated edge path there; the simplicial straight homotopy in that carrier preserves the marked based word. The original dual collapses give the free word of this edge walk: mark oriented maximal-tree edges by the empty word and the five free edges by their own generators, then restore removed edges in reverse collapse order by their oriented triangle boundary equations. The routine \(\texttt{spineCoordinates}\) implements this last step on the original edge walk. Thus the action input can be read independently on finite single-factor diagrams; no iterated image is needed to obtain it.

For a current composition \(H\), let \(X_l=i_A(H(z_l))\) and \(Q_\pm=i_A(H(s_\pm))\). When the next factor is appended on the right, the new composition is \(H\circ f\) and the exact recurrences are
\[
                  X_l^{\rm new}=U_l(X),\qquad Q_\pm^{\rm new}=D_\pm(X)\,Q_\pm .
\]
Indeed the fixed based loop \(f(s_\pm)s_\pm^{-1}\) precedes the old access \(s_\pm\), and \(H\) is applied to both. Initialize \(X_l=i_A(z_l)\), \(Q_\pm=i_A(s_\pm)\). Process the factors in the order of the written composition, appending on the right, keeping one old \(X\)-tuple for both right-hand sides. In particular this computes a power with the actual indicated sign without inverting a factor inadvertently. Write \(Y_l=i_B(z_l)\). The genuine corrected edge identifications are \(X_lY_l^{-1}\). The actual peripheral words are, up to the explicit input orientations,
\[
              M=Q_-\,A_{\rm cut}\,Q_+^{-1}\,i_B(s_+)\,B_{\rm cut}\,i_B(s_-)^{-1},
                   \qquad L=i_B(s_-\ell^-s_-^{-1}).
\]
Here \(A_{\rm cut}\) runs minus-to-plus in the actual A-groove, \(B_{\rm cut}\) plus-to-minus in its actual B-groove, and \(\ell^-\) is the actual minus-lip circle starting at the end of \(s_-\). The semicircles themselves are unchanged because the correction fixes the true \(c_1\) collar. Reading the preferred parallel from B is equivalent to reading it from A in the actual pushout. These computations apply to this one-cusp overlap. With the negative lane still drilled a correcting page map can move that lane, so the same fixed-overlap input does **not** certify a two-cusp correction.

## 2. Reuse gates, preserve the presentation, and replay the small code

A signed reference \(i\) means variable \(i\) or its inverse; reference \(0\) means the identity and base references \(1,\dots,6\) are the six old generators. An ordered pair \((u,v)\) adds the gate \(w=uv\), taking the next positive reference. Interpreted as a group presentation this adds just a Tietze generator with definition \(w^{-1}uv=1\). Thus keeping all gates gives the **same group with the same peripheral marks**, without free-word expansion. In a quaternion real-algebraic calculation one can instead add one quaternion-valued auxiliary variable per gate and its exact product equations, using quaternion conjugation for inverses. Each auxiliary value is uniquely determined by the original six variables; the dense-image test still uses the original six actual bank variables. No estimate on optimization or quantifier elimination in this larger space is needed for its correctness.

The code below uses the first block of the [executable scar register](poincare-r03-an-executable-actual-scar-register-extracts-six-generators-and-marked-cusp-words.md) as its definitions. Its input \(\texttt{raw}\) is that actual one-cusp initial chart with the true \(\texttt{root}\) fixed by the correction. Each record in \(\texttt{actions}\) has \(\texttt{n}\) repeated applications of the given factor, its actual \(\texttt{U}\) words in the five free signed labels, and its two actual \(\texttt{D}=[D_-,D_+]\) access deviations. The returned \(\texttt{gates}\) are the ordered definitions, followed by the five main relators and the two marked signed references. Optionally supply an options object with a \(\texttt{basis}\) field as the third argument, with five actual based edge loops \(\texttt{basis.loops}\) (e.g. the two true page pairs and the genuine common cuff) and the five words \(\texttt{basis.inverse}\) expressing the default spine loops in their labels. The code checks the two inverse substitutions in the actual free group; the same optional \(\texttt{basis}\) in \(\texttt{spineCoordinates}\) reads elementary actions in this alternative basis. It checks the actual meridian basis and preferred longitude again by propagating exponent vectors through the gates, not by expanding those words. Polygonal source authenticity is still an input requirement; these algebraic checks cannot verify the geometry of a supplied word action.

The second block is a synthetic genus-two overlap with two boundary circles assembled from two holed torus grids, with a formal word substitution to test the reuse and the based access signs. In the replay, 54 gates replace an expanded first relator of length 4181, and direct expansion matches both its group relators and its actual formal meridian rule. This is not a computed actual correction exponent or a real candidate filling.


~~~js
const coordValid=w=>Array.isArray(w)&&w.every(i=>Number.isInteger(i)&&0<Math.abs(i)&&Math.abs(i)<=5);
const substitute=(w,A)=>reduceParts(w.map(i=>i<0?inv(A[-i-1]):A[i-1]));
function spineCoordinates(V,T,root,basis){
 const S=triangulation(V,T,root),D=Object.fromEntries(S.keep.map(k=>[k,[]]));
 for(const [j,[u,v]] of S.free.entries())D[key(u,v)]=[j+1];
 const edge=(u,v)=>u===v?[]:u<v?D[key(u,v)]:inv(D[key(u,v)]);
 for(const [f,k] of S.step.slice().reverse()){
   const t=T[f],i=t.findIndex((u,i)=>key(u,t[(i+1)%3])===k);
   const [u,v,w]=[t[i],t[(i+1)%3],t[(i+2)%3]];
   const p=inv(red(edge(v,w),edge(w,u)));D[k]=u<v?p:inv(p);
 }
 const read=p=>{
   check(p[0]===root&&p.at(-1)===root,"coordinate path is not based at root");
   check(p.every((v,i)=>i===0||p[i-1]===v||S.E.has(key(p[i-1],v))),"coordinate path not an edge walk");
   return reduceParts(p.slice(1).map((v,i)=>edge(p[i],v)));
  };
 if(!basis)return read;
 check(basis.loops?.length===5&&basis.inverse?.length===5&&basis.inverse.every(coordValid),"bad alternate basis data");
 const W=basis.loops.map(read),I=basis.inverse;
 for(let j=0;j<5;j++){
   const a=substitute(W[j],I),b=substitute(I[j],W);
   check(a.length===1&&a[0]===j+1&&b.length===1&&b[0]===j+1,"not an inverse free basis change");
 }
 return p=>substitute(read(p),I);
}
function compressedOld(raw,actions,{basis}={}){
 extract(raw); // require the genuine uncorrected, algebraically split input checks
 check(raw.cusps.length===1,"compressed correction here is one-cusp only");
 const {V,T,root,tracesA,tracesB}=raw, p=raw.cusps[0], S=triangulation(V,T,root);
 const accesses=[S.path[p.minus],S.path[p.plus]], A=tracesA, B=tracesB;
 if(basis)spineCoordinates(V,T,root,basis);
 const shift=(w,k)=>w.map(x=>Math.sign(x)*(Math.abs(x)+k));
 const walk=(r,T,k)=>shift(reduceParts(r.slice(1).map((v,i)=>{
   const u=r[i],w=T[key(u,v)];return u===v?[]:u<v?w:inv(w);
 })),k);
 const loops=basis?.loops??S.free.map(([u,v])=>[...S.path[u],v,...S.path[v].slice(0,-1).reverse()]);
 const gates=[], hv=Array.from({length:6},(_,i)=>vec([i+1]));
 const getVec=i=>i===0?Array(6).fill(0n):hv[Math.abs(i)-1].map(x=>i>0?x:-x);
 function mul(u,v){
   if(!u||!v)return u||v;if(u===-v)return 0;
   gates.push([u,v]);const a=getVec(u),b=getVec(v);hv.push(a.map((x,i)=>x+b[i]));
   return hv.length;
 }
 const values=(w,H)=>w.reduce((x,y)=>mul(x,Math.sign(y)*H[Math.abs(y)-1]),0);
 const native=w=>values(w,[1,2,3,4,5,6]);
 let Q=accesses.map(s=>native(walk(s,A,0))),X=loops.map(r=>native(walk(r,A,0)));
 const Y=loops.map(r=>native(walk(r,B,3)));
 for(const {n,U,D} of actions){
   check(Number.isSafeInteger(n)&&n>=0&&U?.length===5&&U.every(coordValid)&&D?.length===2&&D.every(coordValid),"bad signed action data");
   for(let k=0;k<n;k++){const now=X;Q=D.map((d,i)=>mul(values(d,now),Q[i]));X=U.map(w=>values(w,now));}
 }
 const relators=X.map((x,j)=>[x,-Y[j]].filter(Boolean));
 const K=accesses.map(s=>native(walk(s,B,3)));let circle=[p.minus];
 do circle.push(S.out.get(circle.at(-1)));while(circle.at(-1)!==p.minus);
 const mu=p.meridianSign*[Q[0],native(p.Acut),-Q[1],K[1],native(shift(p.Bcut,3)),-K[0]].reduce(mul,0);
 const lambda=p.longitudeSign*[K[0],native(walk(circle,B,3)),-K[0]].reduce(mul,0);
 const vecRef=w=>w.reduce((a,i)=>{const b=getVec(i);return a.map((x,j)=>x+b[j]);},Array(6).fill(0n));
 const rv=relators.map(vecRef);
 check([...minor([...rv,getVec(mu)],6)].reduce(gcd,0n)===1n,"corrected meridian/H1 inconsistency");
 check([...minor([...rv,getVec(lambda)],6)].every(x=>x===0n),"corrected longitude/H1 inconsistency");
 return {gates,relators,mu,lambda};
}
~~~

~~~js
function verifyCompressed(){
 const n=6,m=n*n,at=(i,j)=>(i%n)+n*(j%n),T0=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!(i===1&&j===1)&&!(i===3&&j===3)){
   const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1);T0.push([a,b,c],[a,c,d]);
 }
 const S0=triangulation(m,T0,0),C=S0.components[S0.part.get(at(1,1))];
 const link=Object.fromEntries(C.map((v,j)=>[m+C[(4-j)%4],v]));
 const T1=[...T0,...T0.map(t=>t.map(v=>link[m+v]??m+v))];
 const ids=[...new Set(T1.flat())].sort((a,b)=>a-b), is=new Map(ids.map((v,i)=>[v,i]));
 const V=ids.length,T=T1.map(t=>t.map(v=>is.get(v))),root=is.get(at(0,0)),minus=is.get(at(3,3));
 const S=triangulation(V,T,root),other=S.components.find(c=>!c.includes(minus))[0];
 const coord=spineCoordinates(V,T,root);
 for(const [k,[u,v]] of S.free.entries())check(JSON.stringify(coord([
   ...S.path[u],v,...S.path[v].slice(0,-1).reverse()
 ]))===JSON.stringify([k+1]),"wrong restored edge coordinate");
 function table(shift,amount){
   const R=Object.fromEntries(S.keep.map(k=>[k,[]]));
   for(let j=0;j<amount;j++)R[key(...S.free[j+shift])]=[j+1];
   for(const [f,k] of S.step.slice().reverse()){
     const t=T[f],i=t.findIndex((u,i)=>key(u,t[(i+1)%3])===k);
     const [u,v,w]=[t[i],t[(i+1)%3],t[(i+2)%3]];
     const edge=(a,b)=>a<b?R[key(a,b)]:inv(R[key(a,b)]);
     const p=inv(red(edge(v,w),edge(w,u)));R[k]=u<v?p:inv(p);
   }
   return R;
 }
 const raw={V,T,root,tracesA:table(0,3),tracesB:table(3,2),
   cusps:[{name:"old",minus,plus:other,Acut:[],Bcut:[3],meridianSign:1,longitudeSign:-1}]};
 const U=[[1,2],[1,2,2],[3],[4],[5]], D=[[3],[1,2]], nPow=9;
 const ans=compressedOld(raw,[{n:nPow,U,D}]), old=compressedOld(raw,[]);
 const L=Array.from({length:6},(_,i)=>[i+1]), R=[[],...L];
 const read=i=>i<0?inv(R[-i]):R[i];
 for(const [u,v] of ans.gates)R.push(red(read(u),read(v)));
 let X=[[1],[2],[3],[],[]],Dloop=[[],[]];
 const action=w=>reduceParts(w.map(i=>i<0?inv(X[-i-1]):X[i-1]));
 for(let j=0;j<nPow;j++){
   Dloop=D.map((d,k)=>red(action(d),Dloop[k]));X=U.map(action);
 }
 const expandedR=ans.relators.map(w=>reduceParts(w.map(read)));
 check(JSON.stringify(expandedR)===JSON.stringify([...X.slice(0,3),[-4],[-5]]),"wrong compressed loop recursion");
 const rawPath=(s,T,offset)=>reduceParts(s.slice(1).map((v,i)=>{
   const u=s[i],q=T[key(u,v)].map(x=>Math.sign(x)*(Math.abs(x)+offset));
   return u<v?q:inv(q);
 }));
 const [s,t]=[S.path[minus],S.path[other]], am=rawPath(s,raw.tracesA,0),ap=rawPath(t,raw.tracesA,0),
    bm=rawPath(s,raw.tracesB,3),bp=rawPath(t,raw.tracesB,3);
 check(JSON.stringify(read(ans.mu))===JSON.stringify(
   red(Dloop[0],am,inv(ap),inv(Dloop[1]),bp,[6],inv(bm))),"wrong based meridian correction");
 const loops=S.free.map(([u,v])=>[...S.path[u],v,...S.path[v].slice(0,-1).reverse()]);
 const swap=[1,0,2,3,4],basis={loops:swap.map(i=>loops[i]),inverse:swap.map(i=>[i+1])};
 check(JSON.stringify(spineCoordinates(V,T,root,basis)(loops[0]))==="[2]","alternate basis coordinates");
 const changed=compressedOld(raw,[],{basis});
 check(changed.relators.length===old.relators.length,"alternate marked basis length");
 check(ans.gates.length<100&&expandedR[0].length>1000,"synthetic expansion contrast failure");
 return {gates:ans.gates.length,firstExpandedRelator:expandedR[0].length};
}
console.log(verifyCompressed());
~~~
