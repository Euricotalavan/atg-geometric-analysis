# An actual integral homology sphere with full PSL-two deck quotient has a precise defining-prime invariant module

## 1. The actual IHS cover and its degree-one edge map (R566)

Let \(V\to M\) be any genuine connected finite regular cover of closed connected oriented three-manifolds with full deck group \(Q\). In this theorem the actual base \(M\) is an integral homology sphere. Then for any prime \(p\) there is a genuine transgression isomorphism
\[
                      H^1(V;\mathbb F_p)^Q\simeq H^2(Q;\mathbb F_p).
\]
This is a statement for the full actual group of the supplied covering; it need not hold when \(Q\) is merely a subgroup of a larger deck group or the base is just a rational homology sphere.

Indeed the cohomological Cartan–Leray sequence for the genuine free covering, constructed from the actual fibration \(V\to EQ\times_QV\to BQ\) as in the [actual prime-field module theorem](poincare-r03-an-actual-prime-field-psl-two-deck-group-must-act-nontrivially-on-mod-prime-first-homology.md), has its standard low-degree exact segment
\[
 0\to H^1(Q;\mathbb F_p)\to H^1(M;\mathbb F_p)
   \to H^1(V;\mathbb F_p)^Q
   \xrightarrow{d_2} H^2(Q;\mathbb F_p)
   \to H^2(M;\mathbb F_p).
\]
For clarity, the invariant term has no incoming differential and only its \(d_2\) to the displayed degree-two group can leave it. In total degree one the two surviving filtration groups are that kernel and the base degree-one term. In total degree two the bottom-row surviving term is the cokernel of this same differential, with no further possible incoming differentials. This proves the exact segment directly from the first-quadrant sequence. Actual integral homology of the base makes both \(H^1(M;\mathbb F_p)\) and \(H^2(M;\mathbb F_p)\) zero, proving the stated isomorphism. It also forces \(Q\) perfect since it is a quotient of the genuine perfect \(\pi_1(M)\).

## 2. Exact defining-characteristic invariants for the full projective group

Suppose now the actual full deck group is \(Q=\operatorname{PSL}_2(\mathbb F_q)\), for \(q=p^f\ge4\). The genuine subgroup \(U\) of upper unipotents has order \(q\), is Sylow \(p\), and its genuine normalizer \(L\) is exactly the projective upper triangular subgroup. For the latter assertions, the actual order of \(\operatorname{SL}_2(\mathbb F_q)\) is \(q(q^2-1)\), from the \(q^2-1\) choices of its first nonzero column and \(q\) second columns of determinant one; division by the centre \(\gcd(2,q-1)\) leaves the indicated \(p\)-part. The sole common fixed point of \(U\) on the actual projective line is \(\infty\); every nonidentity upper unipotent fixes exactly that point, as follows from its Jordan matrix. Any element normalizing \(U\) must preserve \(\infty\), so belongs to \(L\). Conversely the actual upper triangular group normalizes \(U\). Distinct conjugates of \(U\) intersect trivially: if they shared a nontrivial element, its unique fixed point would force equality of the associated projective points, which means the conjugating element lies in \(L\).

Consequently in every positive degree the genuine restriction identifies
\[
    H^k(Q;\mathbb F_p)\cong H^k(U;\mathbb F_p)^L
                         \cong H^k(L;\mathbb F_p).
\]
In fact the [Brown stable-element theorem, Theorem 6.1, physical p.35](https://pi.math.cornell.edu/~kbrown/papers/cohomology_hangzhou.pdf#page=35) identifies the \(p\)-primary group cohomology with classes of the genuine Sylow invariant under all conjugation comparisons on \(U\cap gUg^{-1}\). Here for \(g\notin L\) the comparison is vacuous in positive degrees because that intersection is trivial, whereas \(g\in L\) is exactly the normalizer invariance condition. Cohomology over \(\mathbb F_p\) is already \(p\)-primary. The second isomorphism is by averaging over \(L/U\) of order prime to \(p\), as in the [exact finite-field Borel degree theorem](poincare-r03-the-actual-finite-field-psl-two-deck-action-has-an-exact-nontriviality-threshold-and-homology-rank-bound.md). There is also a direct two-double-coset verification of the first isomorphism in positive degrees. The coset set \(Q/L\) is the actual projective line; \(L\) fixes \(\infty\) and acts transitively on its complement by its upper translations. Hence the two double cosets \(L\backslash Q/L\) are represented by \(1\) and the Weyl element \(w\) sending \(\infty\) to zero. The actual intersection \(L\cap w L w^{-1}\) fixes both zero and infinity, so is the projective diagonal subgroup of order \(m=(q-1)/\gcd(2,p-1)\), prime to \(p\). In the restriction-after-corestriction double-coset formula on \(H^k(L;\mathbb F_p)\) the identity coset term is the identity map and the \(w\)-term factors through this prime-to-\(p\) intersection, whose positive cohomology vanishes by averaging. Thus restriction after transfer is the identity for \(k>0\), while transfer after restriction is multiplication by \([Q:L]=q+1\equiv1\pmod p\). This gives the same isomorphism explicitly. In particular, restriction \(H^2(Q;\mathbb F_p)\to H^2(L;\mathbb F_p)\) is injective since transfer followed after restriction is multiplication by the index \(q+1\), which is a unit modulo \(p\) (Brown, physical p.22).

The cited actual Borel calculation gives the first positive degree \(h=f\) for \(p=2\), \(h=f(p-2)\) otherwise. Thus \(H^2(Q;\mathbb F_p)=0\) if \(h\ge3\). For \(q\ge4\) the only remaining possibilities \(h\le2\) are \(q=4\) with \(p=2,f=2\) and \(q=9\) with \(p=3,f=2\). In these cases \(h=2\) and the invariant space in degree two is one-dimensional. For \(q=4\) the two degree-one eigenweights are \(r^{-1},r^{-2}\) where \(r\) has order three; among the three degree-two monomials only \(x_0x_1\) is invariant. For \(q=9\) the degree-one weights are \(r^{-1},r^{-3}\) where \(r\) has order four, and degree-two Bocksteins have the same weights. The only invariant degree-two exterior/polynomial monomial is again \(x_0x_1\). These calculations can be made over the actual scalar extension \(\overline{\mathbb F_p}\); averaging and flatness preserve their invariant dimension over \(\mathbb F_p\).

It follows that the actual invariant module of the genuine regular cover satisfies the exact register
\[
 \dim_{\mathbb F_p}\big(H^1(V;\mathbb F_p)^Q\big)
   =\begin{cases}
       1,&q=4\text{ or }9,\\
       0,&q\ge4,\ q\notin\{4,9\}.
     \end{cases}
\]
The full-projective IHS hypothesis is essential in passing from the abstract finite cohomology to this genuine covering-manifold module.

In particular, except for \(q=4,5,9\), an actual full projective finite-field regular cover of an integral homology sphere has a nonzero \(H^1(V;\mathbb F_p)\) with no invariant vectors: nonzero follows from the [genuine mod-prime free-cover theorem](poincare-r03-an-actual-regular-cover-with-a-large-prime-field-psl-two-deck-subgroup-has-nonzero-mod-prime-first-homology.md), since in this range either \(f\ge2\) or \(p\ge7\). Thus the genuine action is nontrivial, also for \(q=8,16,27,81\) where the earlier Borel argument by itself did not force nontriviality. The dimension argument in the [actual finite-field module theorem, §3](poincare-r03-the-actual-finite-field-psl-two-deck-action-has-an-exact-nontriviality-threshold-and-homology-rank-bound.md#3-true-three-manifold-quotient-and-the-dimension-bound) now gives \(\dim H^1(V;\mathbb F_p)\ge\max(3,f)\) for these genuine full-deck regular covers as well. No lower bound at \(q=5\) is derived from the vanishing invariant space alone, and the two one-dimensional invariant exceptions are not alleged to classify the entire actual homology. ∎