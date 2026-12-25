# The actual even-step four-track layer has a factorized Alexander determinant and an exact pointed-lens grade register

Supply the [genuine even-step four-track root-amalgam layer](poincare-r03-every-actual-even-step-four-track-double-wrapped-planar-layer-has-a-root-amalgam-and-is-toroidal.md), with \(q\ge4\) even, \(p=q-1,\ d=p-2,\ j=3p+2\), and with the genuine primitive degree character. Its actual Alexander polynomial, normalized monic and with lowest exponent zero, is
\[
                   \Delta_S(T)=
             \frac{1+T^d}{1+T}\ \frac{1+T^{2p}}{1+T^2}.
\]
For the actual \(f\)-filling lens \(S(f)\) and its true filling core \(K_f\), the supported meridional knot-instanton grades, up to overall translation and simultaneous orientation inversion, are exactly
\[
   \{4i:0\le i<p\}\ \cup\
   \{d+4i:0\le i\le p\}\ \cup\
   \{2p+4i:0\le i<p\}\ \cup\ \{j-4\}.
\]
Each carries precisely one complex line. This gives the named register for the actual marked coprime-distance cone recipe without expanding a long cyclic word separately for each diagram. No hypothesis about the other bank, an old restoring core, or an arbitrary contact minimum is introduced.

## 1. An exact integral deck determinant from the actual root marking

Write \(B=\langle b,x\mid b^2=x^p\rangle\) inside the actual group, \(h=b^2=x^p,\ w=bx^{-1}\), and \(\psi=\phi|_B/2\). The true \(\psi(h)=2p\). As in the root calculation, \(B\)'s primitive degree kernel is identified, equivariantly for the degree generator, with the kernel of
\[
                          C_2*C_p\longrightarrow C_{2p}.
\]
Its factors map injectively with degrees \(p,2\). In the Bass--Serre quotient graph of that kernel, the actual edge orbits are the \(2p\) cosets in \(C_{2p}\); each of the two vertex types has respectively \(p,2\) cosets. Degree translation is one cycle on each of these sets, preserving the orientation of the edges from the first vertex type to the other. Thus the determinant of \(T I\) minus the deck action on its actual graph \(H_1\) is
\[
              D_B(T)=\frac{(T^{2p}-1)(T-1)}
                                   {(T^p-1)(T^2-1)}
                     =\frac{1+T^p}{1+T}.
\]
This is the determinant identity from the graph's integral chain exact sequence: the permutation determinants on edges and vertices, and the \(T-1\) from its connected \(H_0\). A lift of a generator of \(\psi(B)\) acts by conjugation on the actual kernel, and under the kernel identification its image acts by this finite coset translation (or the inverse deck convention, which gives the same reciprocal polynomial). The fibre element has no effect on this action, since it was central and the kernel meets it trivially.

For the full true presentation \(B*_{\langle w\rangle=\langle u^2\rangle}\langle u\rangle\), use a based graph of spaces with a connected vertex complex presenting each actual factor, and one cylinder on a circle representing the indicated actual edge words. Its fundamental group, including the degree marking, is precisely \(\pi_1(S)\); first homology of its primitive cyclic cover is consequently that of the genuine \(S\) cover, with the genuine deck action (both are the abelianization of the same marked degree kernel with the same conjugation action). In this graph-of-spaces cover the base degree permutations give two actual lifts of the \(B\)-vertex complex, \(d\) of the cyclic root complex, and \(2d\) of the edge cylinder, by their degree indices \(2,d,2d\). Every root complex may be a circle and each edge space is a circle, so their lifted components are contractible because the respective degrees are nonzero. The connected incidence graph is \(K_{2,d}\) by the coprime reductions modulo \(2,d\). Its vertex and edge permutation cycles have lengths \(2,d,2d\), with edge orientations preserved.

The integral Mayer--Vietoris sequence of this cover gives a deck-equivariant short exact sequence from the direct sum of the two \(B\)-cover first homologies to the true first homology of the whole cover, then onto the incidence graph \(H_1\). The initial map injects because all lifted edges have zero \(H_1\); the exact quotient is the graph kernel of the component incidence map. Both ends are finite-rank free abelian, so the determinant on the middle is the product of their determinants. On the first summand register the true deck action exchanges the two \(B\)-covers, with its square the original primitive \(B\)-deck operation, so the determinant there is \(D_B(T^2)\). On the graph register the same edge-vertex determinant is
\[
                           \frac{(T^{2d}-1)(T-1)}
                                {(T^2-1)(T^d-1)}
                           =\frac{1+T^d}{1+T}.
\]
This applies also at \(d=1\), when the graph register vanishes and its determinant is one. Multiplying proves the displayed polynomial. This computes an actual monodromy determinant through a graph of spaces with the correct degree marking; it does not assert that the abstract cyclic root edge is a torus edge with that cyclic fundamental group.

## 2. Exact positive support on the actual comparator

The [actual two-bridge-disk pointed-lens rank proof, §2](poincare-r03-an-actual-nonprimitive-planar-shared-coherent-cuff-has-exact-twisted-zero-rank-twice-its-spanning-contact.md#2-the-actual-nonprimitive-coherent-planar-dual-has-its-minimum-intersection-pointed-lens-diagram) gives \(\dim KHI(S(f),K_f)=j\) for this exact \(S,f\), from the genuine genus-one doubly-pointed diagram and its \(j\) actual coherent intersections. This comparison requires no assumption about the opposite old bank. Apply the true graded Euler identity [Li--Ye Theorem 1.6, physical p.4](https://arxiv.org/pdf/2101.05169v3#page=4), with the actual meridian degree of magnitude \(j\). Its normalized support polynomial is
\[
  P(T)=\Delta_S(T)(1+T+\cdots+T^{j-1})
      =\frac{(1-T^j)(1+T^d)(1+T^{2p})}{1-T^4}.
\]
Its four positive starting powers \(0,d,2p,j-4\) are pairwise distinct modulo four, since \(p\) is odd and \(d=p-2\). The four negative starts are paired at the same residue: they are \(j+d,\ j+2p,\ 2j-4,\ j\), respectively. Their differences from the four positive starts are \(4p,\ 4(p+1),\ 4p,\ 4\), respectively. Each paired fraction is therefore a genuine finite sum with coefficient one on exactly one of the four listed progressions. All four are disjoint, so there are \(p+(p+1)+p+1=j\) positive coefficients. Because the independent actual comparison group has total rank \(j\), each of these Euler coefficients forces a one-dimensional grade and there is no room for any additional grade or cancelling pair. The [actual coprime-distance rank recipe](poincare-r03-a-genuine-primitive-instanton-floer-simple-core-has-an-exact-cyclic-gap-rank-recipe-at-coprime-distances.md) may use precisely this register. No conclusion is drawn about the rank for any nonsupplied diagram or unmarked outside core.
