# Exact all-winding reciprocal-dual test by a projected Fox ideal

Let \(F\) be a finite-rank free group, \(x\) a specified primitive element, and \(w\) a specified based element. Decide exactly
\[
\mathcal N=\{N\in\mathbb Z:\ \exists K\leq F,\quad F=\langle x\rangle*K,\quad wx^N\in K\}.
\]
The answer is empty, a computed singleton, or all of \(\mathbb Z\), and the algorithm supplies a basis for a genuine complement in each positive case. This is a test for one fixed pair of based elements. It does not assert there is a useful embedded dual for some choice of starting curves.

## 1. Exact candidate selection

Choose an actual free basis \(x,y_1,\ldots,y_r\), and let \(\rho:F\to G=F(y_1,\ldots,y_r)\) kill \(x\) and fix the remaining letters; put \(\bar w=\rho(w)\). Let \(R=\mathbb Q[G]\). Write \(D_a\) for the **prefix** Fox derivative, so \(D_a(fg)=D_a(f)+fD_a(g)\) for group elements, and set
\[
\nu(f)=\rho(D_x f).
\]
It satisfies \(\nu(fg)=\nu(f)+\rho(f)\nu(g)\), \(\nu(x)=1\), \(\nu(y_i)=0\), and \(\nu(x^N)=N\) for all signed integers \(N\).

Suppose \(wx^N\in K\) for an actual complement \(\langle x\rangle*K\). Killing \(x\) identifies \(K\) isomorphically with \(G\). Let \(k_i\in K\) be the true \(K\)-lift of \(y_i\). Then \(wx^N=\bar w(k_1,\ldots,k_r)\), not just a conjugacy or abelian equality. The cocycle rule on this word gives
\[
 \nu(w)+N\bar w
 =\sum_{i=1}^r D_{y_i}(\bar w)\nu(k_i)
 \ \in I_{\bar w}:=\sum_{i=1}^r D_{y_i}(\bar w)\,R.              \tag{1}
\]
Here the displayed coefficients are prefix derivatives on \(G\); the unknown terms multiply on the **right**. The formula follows by reading the word, including \(k_i^{-1}\) where \(\nu(k_i^{-1})=-y_i^{-1}\nu(k_i)\).

If \(\bar w\ne1\) is not primitive in \(G\), the right ideal \(I_{\bar w}\) is proper. For explicit handedness, let \(E_i(g)\) be the suffix derivatives given by \(g-1=\sum_i(y_i-1)E_i(g)\), and let \(*\) invert group words and fix rational coefficients. Comparison of the two expansions for \(g^{-1}-1\) gives
\[
 D_{y_i}(g)=g E_i(g)^* y_i^{-1}.
\]
If the right ideal of the \(D_{y_i}(g)\)'s contains the identity, left multiplication by \(g^{-1}\), removal of the separate right units \(y_i^{-1}\), and the involution show that the \(E_i(g)\)'s generate the whole **left** ideal. Umirbaev's criterion now says \(g\) is primitive. The original integral criterion is [Umirbaev, the corollary on printed p. 184](https://www.mathnet.ru/links/66fdc8a65f742f835e9dd81c6227bbf5/rm1191_eng.pdf#page=1); its use over a general field is explicit in [Ernst-West–Puder–Seidel, proof of Proposition 3.13, equation (3.3) and footnote 8](https://arxiv.org/pdf/2110.11099#page=19).

Use [Rosenmann's right-ideal algorithm](https://doi.org/10.1006/jsco.1993.1061) to reduce \(\nu(w)\) and the group element \(\bar w\) modulo \(I_{\bar w}\). Its canonical Schreier transversal yields the direct-sum decomposition \(R=I_{\bar w}\oplus\operatorname{span}_{\mathbb Q}(T)\); see the algorithmic remainder discussion and Algorithm 1 in [Ernst-West–Puder–Seidel, Section 6.1](https://arxiv.org/pdf/2502.12885#page=22). Thus its remainder map \(\operatorname{NF}\) is literally \(\mathbb Q\)-linear, not only a vanishing membership test. The value \(B=\operatorname{NF}(\bar w)\) is nonzero because the right ideal is proper and \(\bar w\) is a unit. Equation (1) forces
\[
                      A+NB=0,\qquad A=\operatorname{NF}(\nu(w)).
\]
Read the only possible rational scalar \(N\) from any nonzero coefficient of \(B\). Check all other coefficients and integrality exactly. If either fails, there is no mate. Otherwise check this single \(N\) by [Dicks's based allocating factorization, Proposition 3.2 and Sections 4–5](https://arxiv.org/pdf/1704.05338#page=2), applied to the two literal based elements \(x,wx^N\), not just their independent conjugacy classes. They must occupy different atoms. If so, the atom of \(x\) is just \(\langle x\rangle\) by the subgroup theorem for free products and its primitivity; take the other free factors for the actual complement. If not, there is no mate. The Fox condition is only necessary; Dicks supplies the exact final decision.

The two special branches need no group-algebra reduction. If \(\bar w=1\), a complement witness forces \(wx^N=1\) by the above injectivity; this is possible exactly when \(w=x^m\), with \(N=-m\). If \(\bar w\) is primitive, any one genuine \(v=wx^{N_0}\in K\) is primitive in its complement, since \(\rho|_K\) is an isomorphism. Replacing this actual basis generator \(v\) by \(v x^{N-N_0}\) gives a genuine complement at every \(N\), while fixing \(x\). Thus it suffices to test \(N=0\) by the same based allocation. Equivalently this all-integer branch occurs exactly when the actual subgroup \(\langle x,w\rangle\) is a rank-two free factor. Identity, primitivity, based allocation, and the finite rational operations above are effective on words.

As a check that the final based test cannot be dropped, take \(F=\langle x,y\rangle\), \(w=[x,yxy^{-1}]y^2\), with \([a,b]=aba^{-1}b^{-1}\). The conjugates \(x,yxy^{-1}\) lie in \(\ker\rho\), on which \(\nu\) is additive, so \(\nu(w)=0\); \(\bar w=y^2\), and the proper ideal is \((1+y)\). The only rational candidate is \(0\). But \(w=xyxy^{-1}x^{-1}yx^{-1}y\) is cyclically reduced of length eight and not a square (the two consecutive blocks of length four differ). A complement of \(x\) here is cyclic, and a word projecting to \(y^2\) would have to be the square of its chosen generator lifting \(y\). Thus the actual answer is empty.

## 2. Native application with no Abelian normalization of the A disk

In the [actual targeted reciprocal setup](poincare-targeted-reciprocal-dual-by-based-free-factor-allocation.md), keep a specified original A-meridian \(d\) dual to the contact core \(\lambda\) and completing the retained A system. Write \(\eta\) for its actual exterior arc. In the opposite \(B_0\), the literal replacement frontier-annulus span through the chosen basepoint produces the based word \(w\), with frontier core represented by \(x\). The independent half-span winds give \(x^u w x^v\); simultaneous conjugation fixing \(x\) makes this \(wx^{u+v}\), and every resulting exponent is realized by simple half-annulus spans. This step does not require the signed normalization of \(d\). The actual wedge HEP and relative disk-clearing argument in the targeted setup identify a positive factor allocation with a real \(B_0\)-dual whose sole exterior band misses the chosen \(\eta\). Therefore the previous algorithm decides the existence of that actual band for **any fixed** chosen \(d\), and supplies its actual based basis and span at a positive answer. A positive answer yields the existing genuine reciprocal two-hit construction, whose cap rim sees \(\lambda\) once and hence makes the handlebody knot boundary-parallel. The previously established downstream topological implications apply with their own hypotheses.

There is no finite bound over all initial A-dual disks, no inference that a positive witness is forced, and no assumption that the projected Fox obstruction is sufficient before the final based test.

## 3. A geometric two-hit interpretation, and a uniform obstruction for normalized A duals

Fix any true reciprocal \(B_0\)-dual \(\Delta\), its actual band, \(P=L\cup\text{band}\), and \(c=\partial P\). For an actual A-meridian class \(d\) with \(i(d,\lambda)=1\), the following are equivalent:
- \(i(d,c)=2\);
- \(d\) has a representative with exactly one spanning arc in \(L\) and its single exterior arc off the reciprocal band.

A representative of the second type meets \(c\) twice, and \(c\) is diskbusting in the original strong splitting by the [reciprocal exterior theorem](poincare-native-reciprocal-handlebody-exterior-and-genus-three-symmetry-gate.md), so the geometric intersection is exactly two. Conversely put \(d\) in simultaneous minimal position relative to the disjoint nonparallel curves \(c,\lambda\), for example by a smooth hyperbolic metric in which the two fixed curves are geodesics. The one proper \(P\)-arc meets \(\lambda\) once. Cut \(P\) along \(\lambda\): it is a pair of pants, and this arc gives two disjoint seams from \(c\) to the distinct two copies \(\lambda_\pm\), ending at the same cut copies of a point \(p\). Choose standard seams in the appropriate two half-annuli of \(L\), ending at the same marked point. The two seam systems cut that pair of pants to disks with the same boundary order, so there is an actual boundary-respecting map carrying one system to the other, identity on \(\lambda_\pm\) and preserving \(c\) as a set. By [the pants capping computation, Farb–Margalit Proposition 3.19](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=104), relative to the two fixed \(\lambda\)-rims and with \(c\) allowed to move, the pure pants mapping classes are generated by twists in those two fixed rims (the third boundary twist dies when its boundary can move). Compose with the opposite collar twists if necessary; the modified standard seams still lie in the half-annuli of \(L\). The map is now isotopic to the identity fixing the two \(\lambda\)-rims and allowing movement on \(c\). The isotopy glues across \(\lambda\) and extends across the outside collar of \(c\). It is an isotopy of the actual meridian class. The resulting \(P\)-arc lies entirely in \(L\) and is a spanning arc, and its exterior counterpart misses the band.

In particular, when the original A-dual has the normalization \([w]\in\mathbb Z[x]\) of the targeted setup, it satisfies
\[
                            i(d,c_\Delta)\ge4
\]
for **every** reciprocal dual \(\Delta\) in the same strong two-homology-sphere configuration. Indeed the cut-and-straighten procedure preserves \([w]\in\mathbb Z[x]\) since the fixed annular replacement is a homeomorphism of the entire surface to \(\partial B_0\) and different closing choices change the abelian class only by a multiple of \([x]\). If it gave a band-disjoint exterior arc, close it by a \(D\)-span off the true dual as in the targeted theorem. The resulting based word lies in the complement of \(x\); its homology class is both in the complementary free summand and in \(\mathbb Z[x]\), hence zero. The [direct B-side shadow argument, Section 5](poincare-targeted-reciprocal-dual-by-based-free-factor-allocation.md) makes the real shadow nullhomologous in the actual \(B_1\), so its push-off has zero linking with the reciprocal core, its framing is the true longitude, and the original \(C(\mu)\) contradicts strongness. This last geometric contradiction uses a true A disk, not that its repositioned boundary still avoids all the original retained A cuffs. Zero hits are prohibited by diskbusting of \(c_\Delta\), and odd intersections are prohibited by separation. No signed-zero choice of the B-dual was made, and the argument does not apply to arbitrary unnormalized A-dual classes.