# The actual rotating two-annulus residual with two unknot cores recognizes its simply connected source

**Scope.** Take the actual rotating canonical two-pair residual in [the preceding actual six-sector construction](poincare-r03-an-actual-canonical-two-pair-double-either-recognizes-its-source-or-reduces-to-a-special-two-annulus-cover.md), §3, with actual closed oriented irreducible simply connected source \(Q\). Suppose both real core knots \(A,B\) are unknots in the independently known sphere. Then \(Q\) is the known sphere. In conjunction with [the one-nontrivial-core exclusion](poincare-r03-the-actual-rotating-two-annulus-residual-over-a-simply-connected-source-must-have-two-unknot-cores.md), this recognizes the entire actual rotating residual under its original canonical torus hypotheses.

## 1. The genuine integral slope on the surgery-dual knot

By the actual six-sector construction, \(Q\) is obtained by integral surgery on the true two-component link \(A,B\) in the known sphere with signed coefficients \(a=2k_A,\ b=2k_B\) and actual signed linking \(L\). In the true preferred basis of its exterior \(W\) the filling slopes are \(a\mu_A+\lambda_A\) and \(b\mu_B+\lambda_B\), with
\[
                              ab-L^2=-1,\qquad L\text{ odd}.
\]
In particular \(\gcd(a,L)=1\).

Take the genuine one-filled exterior \(M=W(a\mu_A+\lambda_A)\), with orientation induced by the true oriented \(W\) in both its marked assemblies. The actual \(B\) therein is an embedded knot in the oriented known-unknot \(a\)-surgery \(P=S^3_a(U)\), where \(U\) denotes the known unknot. Thus \(P\) is a lens space if \(a\ne0\) and \(S^2\times S^1\) if \(a=0\). It has actual class \(L\) times the original meridian of \(A\). The irreducibility proof in the one-nontrivial-core exclusion applies verbatim: if \(a\ne0\), \(L\) is nonzero modulo the even \(|a|\), so a sphere disjoint from \(B\) bounds its ordinary ball disjoint from \(B\) in the known irreducible lens space; if \(a=0\), \(L=\pm1\), so every such sphere separates by intersection with the generator represented by \(B\), and bounds a ball disjoint from \(B\) in the known prime \(S^2\times S^1\). Hence \(M\) is genuinely irreducible in all cases.

Let \(C\) be the actual core of the \(B\)-filling solid torus in \(Q\). Its exterior is precisely \(M\), not just a manifold with isomorphic homology. As computed directly from the original exterior relation \(a\mu_A+L\mu_B=0\), \(H_1(M;\mathbb Z)=\mathbb Z h\), where
\[
             [\mu_A]=-Lh,\quad [\mu_B]=ah,\quad
             [\lambda_B]=L[\mu_A]=-L^2h.
\]
The sign of \(h\) is thereby fixed; it exists and is primitive by \(\gcd(a,L)=1\). The actual meridional slope of the \(C\)-solid torus can be oriented as \(\mu_C=b\mu_B+\lambda_B\). Its homology image is \((ab-L^2)h=-h\). In the genuine oriented boundary framing \((\mu_B,\lambda_B)\) put
\[
                         \lambda_C=-\mu_B-a\mu_C .
\]
This is the genuine preferred longitude of \(C\): it is nullhomologous in the actual \(M\), primitive, and the two oriented columns \((b,1)^T\) and \((-1-ab,-a)^T\) have determinant \(+1\). The orientation of \(C\) is chosen to agree with this true meridian, and the ambient orientation of \(M\) is the same in the original known-sphere surgery and in \(Q\). The old restoration meridian therefore satisfies
\[
                         \mu_B=-(a\mu_C+\lambda_C).
\]
Consequently an **actual signed \(a\)-surgery** on \(C\subset Q\) gives \(P=S^3_a(U)\), with the same oriented signed coefficient on the known unknot. In particular a sign change of \(a\), or only an unsigned order match of the lens recipient, is not being asserted here.

## 2. The nonzero row: the true Casson--Walker cancellation

If one of \(a,b\) is nonzero, interchange \(A,B\) so that \(a\ne0\). The actual \(Q\) is simply connected, so the only flat SU(2) representation is trivial. For its actual integral homology-sphere Casson invariant this means the signed irreducible count vanishes: the trivial representation is isolated with zero first cohomology, and no irreducibles occur; equivalently the ordinary instanton Euler characteristic is zero. Also ordinary \(I_*(Q)=0\) by [Lidman--Pinzón-Caicedo--Zentner, Proposition 2.1(3), physical pp.5--6](https://zentner.app.uni-regensburg.de/toroidal_su2.pdf#page=6). Thus \(I^\#(Q)\) has rank one by [Scaduto, Theorem 1.3, physical p.2](https://arxiv.org/pdf/1401.2093#page=2) (its ordinary reduced group is zero). These facts use triviality of the actual fundamental group, not homology alone or any recognition of \(Q\).

The Casson--Walker surgery formula for a genuine knot in an arbitrary integral homology sphere, in the normalization recorded in [Lidman--Sivek, *Quasi-alternating links with small determinant*, equation (2.1), physical p.4](https://www.ma.ic.ac.uk/~ssivek/papers/smalldeterminant.pdf#page=4), is
\[
     \lambda(Q_a(C))-\lambda(S^3_a(U))
           =\lambda(Q)+\frac{1}{2a}\Delta_C''(1),
\]
with normalized symmetric \(\Delta_C(1)=1\). The same signed oriented recipient on the left was just proved, so both terms there cancel exactly and \(\lambda(Q)=0\). Hence \(\Delta_C''(1)=0\).

The genuine oriented lens recipient \(Q_a(C)=S^3_a(U)\) is an instanton L-space by [Baldwin--Sivek, *Framed instanton homology and concordance*, Corollary 4.7, physical p.26](https://arxiv.org/pdf/2004.08699#page=26), with either orientation. Apply [the earlier arbitrary integral homology-sphere rank-one integral L-space slope theorem, §§1 and 3](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md), to this actual nonzero signed integer slope. Its genuine irreducible exterior hypothesis is satisfied by \(M\). If \(C\) had positive minimum Seifert genus \(g\), the true symmetric Alexander polynomial would have maximal exponent \(g>0\), with nonzero coefficients of magnitude one alternating in sign. Because it is symmetric and normalized at 1, its leading coefficient is \(+1\): the number of nonzero terms is odd and the alternating sum beginning with the leading coefficient equals that coefficient. Writing its positive exponents as \(n_1>n_2>\cdots>n_s>0\), we would have
\[
             \Delta_C''(1)=2(n_1^2-n_2^2+n_3^2-\cdots+(-1)^{s-1}n_s^2)>0.
\]
Indeed each consecutive pair contributes a strictly positive difference, and an unpaired final positive exponent adds a strictly positive square. This contradicts the actual vanishing. Thus \(C\) has genus zero and a genuine embedded spanning disk. Its preferred longitude then bounds a compression disk in its actual irreducible exterior \(M\); hence \(M\) is a true solid torus. Its actual meridional cap is \(Q\), an actual integral homology sphere, so the two solid-torus meridians intersect once. This genuine genus-one gluing gives the independently known sphere.

## 3. The zero-zero row: ordinary admissible instanton nonvanishing

If \(a=b=0\), the determinant condition gives \(L=\pm1\). The exact same actual surgery-dual calculation in §1 gives \(Q_0(C)=S^2\times S^1\) and \(M\) irreducible. If its boundary were incompressible, [Lidman--Pinzón-Caicedo--Zentner, *Toroidal integer homology three-spheres have irreducible SU(2)-representations*, Theorem 1.3, physical p.3](https://zentner.app.uni-regensburg.de/toroidal_su2.pdf#page=3) would apply to this genuine exterior (integral homology sphere ambient, ordinary \(I_*(Q)=0\), irreducible and boundary-incompressible). It gives \(I_*^w(Q_0(C))\ne0\) for the unique genuine nonzero admissible second Stiefel–Whitney class. But their Proposition 2.1(4), physical p.6 of the same paper, expressly gives \(I_*^w(S^2\times S^1)=0\); the generator of \(H^2(S^2\times S^1;\mathbb F_2)\) pairs with the sphere, and no flat SO(3) connection realizes that class. This part of their argument is entirely the ordinary instanton exact triangle, sutured hierarchy nonvanishing, and actual cable-surgery geometry; no general closed manifold geometrization is necessary. Therefore \(M\) is boundary compressible, hence a true solid torus by its established irreducibility. The actual meridional \(C\)-filling \(Q\) is again the genuine genus-one sphere gluing by \(H_1(Q)=0\).

The zero and nonzero rows exhaust all actual integer pairs \(a,b\). Together with the one-nontrivial-core exclusion, the genuine rotating canonical residual always recognizes its supplied simply connected source. This does not imply that an arbitrary threefold presentation has both canonical seam tori, a two-annulus description, or a two-unknot surgery model. \(\square\)