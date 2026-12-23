# Three marked six-arc relations force two arc labels to agree in the rank-two free target

Let \(a,b,c,d,e,f\) be six labels in a free group of rank two. Assume their differences \(x_i x_j^{-1}\), \(x_i,x_j\in\{a,b,c,d,e,f\}\) by **label**, generate the actual target. Suppose the following three alternating words are identities:
\[
  ab^{-1}cd^{-1}ef^{-1},\qquad
  ad^{-1}cf^{-1}eb^{-1},\qquad
  a^{-1}de^{-1}bc^{-1}f .
\]
Then two **different named labels** have equal images in that free group. The statement is about each single genuine rank-two target and uses no bounded search on possible target words.

## 1. The exact signed relator symmetry reduces the rank-two mark

Color the original six label positions by parity in \(a,b,c,d,e,f\). The three words admit the following finite symmetry: for every ordered triple of distinct positions \((i,j,k)\) with \(i,k\) of one parity and \(j\) of the other, there is a simultaneous permutation of all six labels, optionally inverting **all** variables, that preserves the three free relators up to cyclic conjugacy, inversion and permutation, taking new positions \((b,e,f)\) to the old \((i,j,k)\). Here is an exact replay. Uppercase denotes inverse; the final two numbers are both 36, precisely all such triples.

~~~js
const L = "abcdef", W = ["aBcDeF","aDcFeB","AdEbCf"];
const swap = x => x===x.toLowerCase() ? x.toUpperCase() : x.toLowerCase();
const inv = w => [...w].reverse().map(swap).join("");
const cyclic = w => [w,inv(w)].flatMap(z =>
  [...z].map((_,i)=>z.slice(i)+z.slice(0,i))).sort()[0];
const norm = words => words.map(cyclic).sort().join("|");
const perms = a => a.length ? a.flatMap((x,i)=>
  perms(a.filter((_,j)=>i!==j)).map(v=>[x,...v])) : [[]];
const triples = new Set(); let count = 0;
for (const p of perms([...L])) for (const flip of [0,1]) {
  const image = W.map(w=>[...w].map(c=>{
    const d = p[L.indexOf(c.toLowerCase())];
    return flip !== +(c!==c.toLowerCase()) ? swap(d) : d;
  }).join(""));
  if (norm(image) !== norm(W)) continue;
  count++; triples.add(p[1]+p[4]+p[5]);
}
const desired = new Set();
for (let i=0;i<6;i++) for (let j=0;j<6;j++) for (let k=0;k<6;k++)
  if (i!==k && i%2===k%2 && i%2!==j%2) desired.add(L[i]+L[j]+L[k]);
if (triples.size!==desired.size || [...desired].some(t=>!triples.has(t)))
  throw Error("missing signed relator symmetry");
console.log(count,triples.size);
~~~

The six target abelianization vectors have affine span of dimension two by the generating hypothesis on differences. Some mixed-parity triple is noncollinear. Indeed at least one parity has two distinct vectors, say \(P_0,P_1\). If all mixed triples were collinear, all vectors of the other parity would be on the line through these two. If a further vector of the first parity were outside that line, use it and whichever of \(P_0,P_1\) differs from one chosen vector of the other parity: this is a noncollinear mixed triple. The remaining case has all six on the same line, a contradiction. Order the triple with its two same-parity entries first and last. Apply the exact signed relator symmetry to that triple. Then right-multiply **every** new label by the inverse of the new \(f\). Alternation means this changes each positive-start relation by no factor and each negative-start relation by at most a common conjugation. The new \(f\) is now 1, the new \(b,e\) have independent abelianization vectors, and any equality of new labels implies an equality of the corresponding old labels. Uniform inversion, if used, negates all the original abelianization vectors before translating them, so it preserves the stated independence.

Put \(P=b,\ Q=e^{-1},\ R=c^{-1},\ S=d\) in this new marking. Eliminating \(a\) with the three literal relations gives exactly
\[
                   P Q R S=Q S R P=S Q P R,\qquad a=P Q R S.
\]
The two independent abelianization vectors are now those of \(P,Q\). No other independence or geometric permutation of scars has been assumed.

## 2. Exact degree-three chart

Use the [rational exponential expansion and prefix update of the pentagon algebra theorem](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §1. Set \(P_1=(1,0),Q_1=(0,1),R_1=(x,y),S_1=(z,w)\) by an invertible rational basis change in degree one. Formal conjugation makes the degree-two coefficients of \(P,Q\) zero; write \(\mu,\nu\) for twice the degree-two coefficients of \(R,S\). Use the same scaled third-degree row \(T\) as in that theorem. The balanced relators are the exact words
\[
 W_2=PQRS\,P^{-1} R^{-1} S^{-1} Q^{-1},\qquad
 W_3=PQRS\,R^{-1} P^{-1} Q^{-1} S^{-1}.
\]
Individual degree-three terms cancel by exponent balance. The two scaled degree-two rows divided by two are \(1+w+y+xw-yz\) and \(1+w-z+xw-yz\), so
\[
            z=-y,\qquad (1+x)w=-1-y-y^2.
\]
Under these identities the same prefix update gives:
\[
\begin{array}{c|cc}
 & X\text{ coordinate} &Y\text{ coordinate}\\ \hline
 T(W_3)/6 & (1+x)\nu-z\mu-(1+x)(1+w+y)
     & (1+y)\nu-w\mu-(1+y)(1+w+y) \\
 (T(W_2)-T(W_3))/6 & \mu+y(1+x-y) &-\nu+y(1+w+y).
\end{array}
\]
For a direct check before simplification put \(D=xw-yz\). The first-row constant coordinates are
\(1+w+z(w+D)+(2+x)D-z^2\) and
\(1+2w+w^2+(2+w+y)D-z(1+w)\).
The raw differences are
\(\mu+y+xy+z^2+2yz\) and \(-\nu+2y+2yw+y^2+z+zw\).
These give the displayed table using \(z=-y,D=-1-w-y\). All four coordinates vanish.

Hence \(\mu=y(y-1-x)\), \(\nu=y(1+w+y)\). The first coordinate of \(T(W_3)/6\) now equals \(-x\), using
\((1+x)(1+w+y)=x(1+y)-y^2\).
It follows that \(x=0\). The second coordinate then equals
\((y-1)((1+y)^2+w)=(y-1)y\).
Thus the exact two possible degree-one phases are
\[
 \begin{array}{ll}
 \text{I.}& R_1=0,\quad S_1=-Q_1,\\
 \text{II.}& R_1=Q_1,\quad S_1=-P_1-3Q_1 .
 \end{array}
\]

## 3. Both phases give a real equality, not only a homology equality

In either phase let \(A=P_1,B=Q_1\) be the independent degree-one forms. For two auxiliary words \(u,v\) with zero degree-one term, if either is nontrivial, let \(U,V\) be their first common possibly nonzero homogeneous terms of degree \(k\ge2\) in the exponential expansion (one may be zero). The injection, primitivity, and homogeneous centralizer arguments in [the pentagon algebra theorem](poincare-r03-five-cyclic-word-relations-force-a-zero-generator-in-the-actual-rank-two-free-target.md), §2, apply literally. In particular a primitive homogeneous term of degree \(k\ge2\) commuting with a nonzero linear form must vanish. We will use this over the characteristic-zero extension adjoining the roots of \(t^2+t+1\).

In phase I put \(u=R,\ v=QS\), so \(S=Q^{-1}v\). The actual product equality becomes
\[
      P Q u Q^{-1}v=v u P=Q^{-1}v Q P u .
\]
Comparing the first product with the second, conjugate the left inner product by \(P\) and compare with \(vu\). Its next degree gives
\([A+B,U]+[A,V]=0\).
For comparison with the third product, conjugate \(Q u Q^{-1}v u^{-1}\) by \(P\) and compare with \(Q^{-1}vQ\). This gives
\([B,U]+[A+B,V]=0\).
All unshown terms at degree \(k+1\) cancel because the same two auxiliary words occur in equal numbers and directions; products of lower corrections of degree \(k\) have degree at least \(k+2\). Combine the first equation with \(t\) times the second for either root of \(t^2+t+1\):
\[
            [A+(1+t)B,\, U+(1+t)V]=0,
\]
using \((1+t)^2=t\). Both nonzero independent-linear-form tests force \(U+(1+t)V=0\). The roots are distinct, so \(U=V=0\), a contradiction. Thus \(R=1,\ S=Q^{-1}\) in the actual free group. In the original notation of the normalized chart, \(c=f=1\) is a genuine label equality.

In phase II put \(u=Q^{-1}R,\ v=QPQ^2S\), so \(R=Qu,\ S=Q^{-2}P^{-1}Q^{-1}v\). Left-multiply the product equality by \(Q\) and simplify its three actual words:
\[
  \mathrm{Ad}_{QPQ^2}(u)\,v
     =\mathrm{Ad}_{P^{-1}Q^{-1}}(v)\,\mathrm{Ad}_{P^{-1}}(u)
     =\mathrm{Ad}_{Q^{-1}P^{-1}Q^{-1}}(v)\,u .
\]
Here \(\mathrm{Ad}_g\) is conjugation by the written word \(g\). These yield the exact two next-degree equations
\[
       [2A+3B,U]+[A+B,V]=0,\qquad
       [A+3B,U]+[A+2B,V]=0 .
\]
Add \(t\) times the second to the first. The coefficient linear forms of \(U,V\) have determinant \(-1-t-t^2\) in the \(A,B\) basis. At either root \(t\), the \(U\)-form is the nonzero \(Z_t=(2+t)A+(3+3t)B\), and the \(V\)-form is its multiple \(\lambda_t=(1+t)/(2+t)\). The equation is then \([Z_t,U+\lambda_t V]=0\). The two \(\lambda_t\) are distinct (the fractional-linear map is injective with nonzero denominator at both roots). Primitivity forces \(U+\lambda_tV=0\) at each root, again a contradiction. Therefore \(R=Q,\ S=Q^{-2}P^{-1}Q^{-1}\) as actual words, giving the genuine equality \(c=e\) in this normalized chart.

The inverse of the initial common relabeling, possible uniform inversion, and common right normalization takes either equality back to equality of two different named initial labels. No claim is made that these relator symmetries come from self-homeomorphisms of the original surface; for a geometric consequence the final labels must be tracked by its actual marked arcs.