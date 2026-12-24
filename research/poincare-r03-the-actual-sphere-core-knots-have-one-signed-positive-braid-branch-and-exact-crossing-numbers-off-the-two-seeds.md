# The actual sphere-core knots have positive and negative braid branches and exact crossing numbers off the two seeds

Use the actual sphere-core family \(K_k\) and the [exact marked Artin word](poincare-r03-the-actual-flat-order-five-parent-has-an-explicit-marked-ten-strand-artin-monodromy.md) \(W\Delta^{2k}\) on ten strands. In that fixed braid-sign convention, \(K_k\) admits a positive braid for every \(k\ge0\) and a negative braid for every \(k\le-1\), with the two sign branches exchanged under a single common mirror convention. Moreover, for every \(k\notin\{0,-1\}\),
\[
                  b(K_k)=10,\qquad c(K_k)=|37+90k|.
\]
The two seed knots have the explicit signed diagrams below, but this result makes no claim that those two diagrams minimize crossings or strands.

## 1. Two literal positive word certificates for the actual two seed markings

Write \(W=AB\) with \(A\) its first eighteen signed letters, and let \(\overline W\) mean switching all braid letters' signs without reversing the order. In the same ten-strand group, the following identities hold:
\[
   H_2^{-1}BAH_2=P,\qquad
   H_7^{-1}\,\overline W\,\Delta^2 H_7=Q,
\]
where both \(P,Q\) are all-positive, of respective lengths \(37,53\). The replay below supplies the explicit letters and certifies the equalities by the faithful Artin action, not just by their induced permutations. In particular the witnesses only use braid conjugacy at the two seed positions; no Markov stabilization changes the actual ten-strand annular mark.

~~~js
const W=[1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,9,8,
         1,2,3,4,5,6,7,9,8,7,4,5,-4,9,-3];
const P=[1,2,1,3,2,1,4,3,2,1,5,4,3,2,6,5,4,3,2,7,6,5,4,3,8,7,6,5,
         9,8,7,6,5,5,7,9,8];
const Q=[4,3,2,1,5,4,3,2,1,6,5,4,3,2,1,7,6,5,4,3,2,1,8,7,6,5,4,3,2,1,
         9,8,7,6,5,4,3,2,1,1,2,1,4,3,2,1,5,4,3,2,1,4,3];
const Delta=Array.from({length:9},(_,i)=>i+1).flatMap(i=>
  Array.from({length:i},(_,j)=>i-j));
const inv=w=>[...w].reverse().map(i=>-i);
const cat=(...L)=>{let w=[];for(const l of L)for(const i of l)
  if(w.length&&w.at(-1)===-i)w.pop();else w.push(i);return w;};
function act(w){
 const A=Array.from({length:10},(_,i)=>[i+1]);
 for(const k of w){
  const i=Math.abs(k)-1,a=A[i],b=A[i+1];
  if(k>0){A[i]=cat(a,b,inv(a));A[i+1]=a;}
  else{A[i]=b;A[i+1]=cat(inv(b),a,b);}
 }
 return JSON.stringify(A);
}
if(act([-2,...W.slice(18),...W.slice(0,18),2])!==act(P))throw Error("P");
if(act([-7,...W.map(i=>-i),...Delta,...Delta,7])!==act(Q))throw Error("Q");
if(P.length!==37||Q.length!==53||[...P,...Q].some(i=>i<=0))throw Error("sign");
~~~

The first identity gives the positive marked braid \(P\Delta^{2k}\) for \(k\ge0\), since a full twist is central. For \(k\le-1\), the mirror of the actual braid is \(\overline W\Delta^{-2k}\), which is conjugate to the positive marked braid \(Q\Delta^{2(-k-1)}\). Mirroring back gives a negative braid for the original branch. With the opposite return-action convention the simultaneous inversion of all the words reverses the branches' named signs, and preserves the absolute counts. In either convention the stranded diagram crossing counts are \(37+90k\) and \(53+90(-k-1)\), respectively.

## 2. Exact crossing count whenever there is one further full twist

For \(k\ge1\) or \(k\le-2\), the positive representative of the knot or its mirror in §1 contains an actual whole-strand positive full twist followed by a positive braid. The positive-full-twist braid-index theorem of [Franks–Williams, Corollary 2.4](https://doi.org/10.1090/S0002-9947-1987-0896009-2) applies; alternatively use its independent proof in [Feller–Krcatovich, Theorem 1.1 and Corollary 1.2, physical PDF p. 2](https://arxiv.org/pdf/1602.02637#page=2) with their two knots equal. Thus the actual braid index in the original sphere is ten, not an upper bound. Mirroring does not change this index.

For any regular diagram of a knot with \(C\) crossings and \(S\) Seifert circles, its canonical spanning surface has \(2g_D=1+C-S\); in particular \(2g(K)\le1+C-S\). By [Yamada, Theorem 2](https://doi.org/10.1007/BF01389082), \(S\ge b(K)\). Here the [exact true fibre genus](poincare-r03-every-actual-sphere-filling-core-knot-is-fibered-and-has-its-exact-linear-genus.md) and \(b(K_k)=10\) give \(C\ge2g(K_k)+9=|37+90k|\) for every diagram. The actual same-sign diagrams in §1 attain this bound, giving the asserted crossing numbers. No fibration, positivity, or minimality for an arbitrary twisting circle is inferred from these retained marked identities.
