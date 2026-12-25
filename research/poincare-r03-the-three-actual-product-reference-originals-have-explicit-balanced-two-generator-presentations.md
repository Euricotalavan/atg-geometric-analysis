# The three actual product reference originals have explicit balanced two-generator presentations

For each of the three [constructive marked PL comparisons](poincare-r03-three-explicit-marked-product-comparisons-have-genuine-positive-integral-homology-sphere-restorations.md), this gives a finite based presentation of the genuine restoring exterior, explicitly marks its actual two slopes, and gives a balanced two-generator presentation of the actual original group. In the table below \(r\) is the parameter of the smaller bank and \(K,R\) the two parameters of the larger bank:
\[
     (n,m;r,K,R)=(3,23;2,4,6),(5,17;3,3,6),(9,11;5,3,4).
\]
Let \(A,B\) be the smaller old product-disk generators and \(C,D\) the larger ones, in their positively directed bases. Define words \(\mathfrak b,\mathfrak s\) in \(A,D\) by
\[
                  \mathfrak b=D^{-1}A^{-1}D^R,\qquad
                  \mathfrak s=A^2\mathfrak b.
\]
Then the actual oriented reference original has group
\[
 \boxed{\quad
 \langle A,D\mid A\mathfrak b^r=D^{-1}\mathfrak s D,\
        A\mathfrak s A^{-1}=(\mathfrak s D^{-R})^K D\rangle .
 \quad}
\]
The proof derives these from the actual nested spots, common interface, annular transverse circuit and unique signed restoring slope. The word result does not assert a genus-two splitting or recognize any manifold.

## 1. Exact vertex, orientation, and cusp paths on the true flat models

Use one bank with parameters \(k,r\) and write \(U,V\) for its two product-disk duals. Its real collars have centre curves \(a=(1,r)\) upper, \(b=(k,1)\) lower. Call the unique \(a\) crossing of the \(U\)-disk \(a_0\); its subsequent \(r\) crossings of the \(V\)-disk in its oriented order are \(a_1,\ldots,a_r\). Likewise \(b_0\) is the single \(b\) crossing of the \(V\)-disk, then \(b_1,\ldots,b_k\) are the \(U\)-disk crossings. This gives the actual positively directed cuff words \(a=UV^r\), \(b=VU^k\) starting just before the index-zero crossing. In the standard square coordinates \(a_0\) is at height \(1/2\) on \(x=0\) and \(a_j\) has coordinate \(x=(j-1/2)/r\) on \(y=0\); the analogous \(b_j\) has \(y=(j-1/2)/k\) on \(x=0\), starting \(b_0\) at \(x=1/2\) on \(y=0\). These are the actual positive lifts of straight curves, not abstract cyclic words.

Orient the \(U\)-disk by the normal \(+x\) and the \(V\)-disk by \(+y\) in the oriented product. On the \(U\)-disk boundary the lower lid is then traversed in \(+y\) and upper in \(-y\). On the \(V\)-disk boundary one traverses the upper lid in \(+x\) and the lower in \(-x\). Thus their genuine cyclic rim lists are \(a_0,b_1,\ldots,b_k\) and \(b_0,a_1,\ldots,a_r\). Let minus/plus designate the actual lips whose induced \(S\)-boundary orientation disagrees/agrees with the common oriented \(\sigma\). In an oriented annulus chart \((\sigma,t)\), a positive transverse span goes from minus to plus. With the indicated disk orientations, every disk span over a cuff goes from plus to minus: on the two upper spans its transverse directions \(-y,+x\) have negative determinant against \(a=(1,r)\), and on the lower spans \(+y,-x\) have negative determinant against \(b=(k,1)\) in the **reversed** lid orientation. Consequently choose these four real proper chords, in this ordered endpoint numbering:
\[
 \begin{array}{c|cc}
 \text{chord}&\text{start}&\text{end}\\ \hline
 0&(0,\ a_0^-)&(1,\ b_1^+)\\
 1&(2,\ b_k^-)&(3,\ a_0^+)\\
 2&(4,\ b_1^-)&(5,\ b_2^+)\\
 3&(6,\ a_1^-)&(7,\ a_2^+).
 \end{array}
\]
Each is a genuine segment of one of the same two product disks. Their two occurrence endpoints on each lip are distinct even for \(k=2\) or \(r=2\). Chords 0 and 1 are the two switches, chord 2 the \(b\)-continuation, chord 3 the \(a\)-continuation. Together with the two positively oriented lip segments on each of the four lips, they form the true \(S\) one-skeleton: the complement has two disk faces, as in the constructive reference. The lips in endpoint indices are \((0,6),(3,7),(2,4),(1,5)\). For each ordered pair of endpoints of one lip include both positive segments, not the inverse of one segment in place of the other.

Use the true orientation reversing reference identification whose endpoint permutation from smaller to larger bank is
\[
                  g=(7,6,5,4,1,0,3,2)
\]
in image-list notation. It matches opposite lip signs and interchanges the continuation and switch edge families, reversing the listed direction of each of the four chords. On the eight positive lip segments it preserves the coherent \(\sigma\)-direction. To get the exact surface gluing extend these labeled graph maps over the two true disk faces with the orientation-reversing choice. This is one of the allowed actual square maps; by the sharp roster and the uniqueness of the integral homology sphere slope it gives the same marked reference type. It is not a claim about arbitrary bank maps.

Push each chord endpoint just before its named crossing in the coherent **cuff** direction, on its same actual lip. This shifts it to the negative side of its corresponding disk, for both true disks. Take the same reference square match to match the shifted corresponding endpoints; the small moves within the actual lips are boundary collar isotopies before the reference gluing. Each whole chord can therefore be pushed to that side of its own disk, missing both disks. The same applies to a real transverse annular span between the two lips at the very same crossing, taken on that crossing's negative side. Since cutting both actual disks leaves a genuine ball, choose paths from the bank basepoint within that cut ball to all eight pushed endpoints. A chord and each indicated same-crossing annular span have trivial based edge word with these accesses. A positive lip segment carries the exact cyclic subword of \(a\) or \(b\) starting at its initial named crossing and stopping **before** its terminal named crossing. It follows by tracking all disk crossings along the real parallel cuff segment; there is no independent conjugation for different ends. A reverse traversal uses the inverse word.

The genuine positively transverse annular circuit \(\tau\) starts at smaller endpoint 0. It traverses that bank's \(a_0\) span \(0\to3\), hence arrives at larger \(4=g(3)\); its \(b_1\) span \(4\to1\) returns to smaller \(4=g^{-1}(1)\). The smaller \(b_1\) span \(4\to1\) arrives at larger \(6=g(1)\). There take the positive lip segment \(6\to0\) followed by that bank's \(a_0\) span \(0\to3\). This returns to the smaller \(6=g^{-1}(3)\), from which the positive same-lip segment \(6\to0\) closes the circuit. The cusp paths live on the same actual annular boundary, with the two added lip segments at their genuine seam circles; they may be pushed slightly into the annular collar. The four spans are all minus-to-plus, so \((\sigma,\tau)\) is the positive exterior torus basis used in the constructive comparison. A genuine \(\sigma\) representative is the positive circuit on the smaller \(a^{-}\) lip starting at 0, with exact word \(AB^r\). No distant basing path or affine shear is suppressed.

## 2. The marked presentation and exact reduction

In the true interface graph choose one maximal tree, rooted at 0, in both banks via \(g\). Each non-tree edge gives a common based loop by following the tree to and from it. Use its exact based word in each bank from §1. Gluing the two actual banks along \(S\) identifies these five graph-loop words: they are generators of the actual \(\pi_1(S)\), since attaching its two disk faces only adds relations already realized by both maps. Van Kampen therefore gives exactly this presentation with four bank generators. The frozen replay gives one empty equality and the four following relator words (each equals \(1\)):
\[
\begin{aligned}
 R_1&=AB^rD^{-1}C^{-1}D^{-(R-1)},\\
 R_2&=AB^{r-1}ABA^{-1}D^{R-1}C^{-(K-1)}D^{-1}C^{-1}D^{-(R-1)},\\
 R_3&=A^3BA^{-1}D^{R-1}C^{-K}D^{-R},\\
 R_4&=A^2BC^{-1}D^{-R}.
\end{aligned}
\]
The same tree-based calculation for the actual circuit of §1 gives
\[
                \tau=M\,\sigma,\qquad
                M=ABA^{-1}D^{R-1}C^{-(K-1)}D^{-R} A D,
                \qquad \sigma=AB^r .
\]
These are equalities of the displayed freely reduced words in the chosen access convention. The actual integral meridional degree of \(\tau\) is \(nm+1\), i.e. respectively \(70,86,100\), by summing \(m(r-1),m(k-1),n(R-1),n(K-1)\) on the four generator coordinates. The real \(\sigma\) has degree \(nm\). The unique genuine positive original slope is therefore \(\mu=\tau-\sigma\), represented by the based group element \(M\) since the peripheral classes commute. This identifies the actual surgery attaching circle, not just its homology.

The identity \(R_4=1\) gives \(S=A^2B=D^R C\). The equations \(R_1=R_3=1\) become \(A B^r=D^{-1}S D\) and \(A S A^{-1}=(S D^{-R})^K D\). Also \(R_3\) gives \(D^{R-1}C^{-K}D^{-R}=A B^{-1}A^{-3}\); substitute this into \(M\) using \(D^RC D^{-R}=S D^{-R}\). It reduces exactly to \(B D^{-R} A D\). Killing the genuine \(\mu\) therefore eliminates \(B=D^{-1}A^{-1}D^R\), and \(R_4\) eliminates \(C=D^{-R}A^2 B\). To check the only remaining relation \(R_2\), use the original displayed \(M=1\) to replace \(A B A^{-1}D^{R-1}C^{-(K-1)}\) by \(D^{-1}A^{-1}D^R=B\). Then \(R_2\) becomes \(AB^rD^{-1}C^{-1}D^{-(R-1)}\), exactly \(R_1\). Thus the eliminations are genuine Tietze equivalences, not a quotient guessed from two surviving words. They give the asserted balanced actual presentation.

## 3. Standalone integer marked-graph replay

Integers \(1,2,3,4\) are \(A,B,C,D\), and their negatives inverses. Each record uses the same exact true chord and annular routes just proved. The checks compare the exact ordered relators and the marked transverse word, not just homology ranks.

```javascript
const pairs=[[3,23,2,2,4,6],[5,17,2,3,3,6],[9,11,2,5,3,4]], g=[7,6,5,4,1,0,3,2],gi=g.map((_,i)=>g.indexOf(i));
const inv=w=>w.slice().reverse().map(x=>-x), f=w=>{let z=[];for(let x of w){if(z.at(-1)===-x)z.pop();else z.push(x);}return z;}, mul=(...w)=>f(w.flat());
function bank(k,r,U,V){
 const a=[U,...Array(r).fill(V)],b=[V,...Array(k).fill(U)];
 const endpoints=[[a,0],[b,1],[b,k],[a,0],[b,1],[b,2],[a,1],[a,2]];
 const chord=[[0,1],[2,3],[4,5],[6,7]], lips=[[0,6],[3,7],[2,4],[1,5]];
 const edges=[],W=new Map;
 const put=(i,j,z)=>{edges.push([i,j,z]);W.set(i+">"+j,z)};
 for(let [i,j] of chord){put(i,j,[]);W.set(j+">"+i,[]);}
 for(let [i,j] of lips)for(let [v,w] of [[i,j],[j,i]]){
  const [c,start]=endpoints[v], [d,end]=endpoints[w];
  if(c!==d||start===end)throw Error("mark");
  let z=[];for(let x=start;x!==end;x=(x+1)%c.length)z.push(c[x]);put(v,w,z);
 }
 return {edges,W,a,b};
}
function calc([n,m,k,r,K,R]){
 const BR=bank(k,r,1,2),BH=bank(K,R,3,4),E=BR.edges;
 const vis=new Set([0]),tree=new Set, tR=[[]],tH=[[]];
 function adj(i,j,s){tree.add(s);vis.add(j);const e=E[s],w=i===e[0]?e[2]:inv(e[2]);const h=BH.W.get(g[e[0]]+">"+g[e[1]]);if(!h)throw Error("missing H");const v=i===e[0]?h:inv(h);
  tR[j]=mul(tR[i],w);tH[j]=mul(tH[i],v);
 }
 while(vis.size<8){let changed=false;for(let i=0;i<E.length;i++)if(!tree.has(i)){const [o,t]=E[i];if(vis.has(o)&&!vis.has(t)){adj(o,t,i);changed=true;}else if(vis.has(t)&&!vis.has(o)){adj(t,o,i);changed=true;}}if(!changed)throw Error("not connected");}
 const br=(i,j,w)=>mul(tR[i],w,inv(tR[j])),bh=(i,j,w)=>mul(tH[i],w,inv(tH[j]));
 const rel=E.flatMap(([o,t,w],i)=>tree.has(i)?[]:[mul(br(o,t,w),inv(bh(o,t,BH.W.get(g[o]+">"+g[t]))))]);
 // R a span 0->3, H b span 4->1, R b span 4->1, H a closure+span 6->0->3, R closure 6->0.
 const tau=mul(br(0,3,[]),bh(3,4,[]),br(4,1,[]),bh(1,6,BH.W.get("6>0")),br(6,0,BR.W.get("6>0")));
 const sig=BR.a;
 const h=[m*(r-1),m*(k-1),n*(R-1),n*(K-1)]; const deg=w=>w.reduce((a,x)=>a+Math.sign(x)*h[Math.abs(x)-1],0);
 if(rel.some(w=>deg(w)!==0)||deg(sig)!==n*m||(deg(tau)-1)%(n*m))throw Error("degree "+JSON.stringify({n,m,h,tau,dtau:deg(tau),rel,d:rel.map(deg)}));
 const e=(1-deg(tau))/(n*m),mu=mul(tau,...Array(Math.abs(e)).fill(e<0?inv(sig):sig));
 return {n,m,tree:Array.from(tree),rel,mu,tau,sig,e,dtau:deg(tau),h};
}

const report=[];
for (const v of pairs){
 const [n,m,k,r,K,R]=v,o=calc(v), rep=(a,j)=>Array(j).fill(a);
 const e1=[1,...rep(2,r),-4,-3,...rep(-4,R-1)],
       e2=[1,...rep(2,r-1),1,2,-1,...rep(4,R-1),...rep(-3,K-1),-4,-3,...rep(-4,R-1)],
       e3=[1,1,1,2,-1,...rep(4,R-1),...rep(-3,K),...rep(-4,R)],
       e4=[1,1,2,-3,...rep(-4,R)],
       M=[1,2,-1,...rep(4,R-1),...rep(-3,K-1),...rep(-4,R),1,4];
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 if(!eq(o.rel,[[],e1,e2,e3,e4])||!eq(o.mu,M)||
    !eq(o.tau,mul(M,o.sig))||o.e!==-1||o.dtau!==n*m+1)throw Error("wrong exact marked presentation");
 report.push({n,m,tree:o.tree,relatorLengths:o.rel.map(x=>x.length),tauDegree:o.dtau,sigmaDegree:n*m,muDegree:1});
}
return report;
```
