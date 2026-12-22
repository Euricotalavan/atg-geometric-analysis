# A marking-independent common-kernel length floor exponential in splitting distance

Let \(S\) be the closed genus-\(g\ge2\) surface of an actual Heegaard splitting of distance \(d\ge3\), with common kernel \(K\). No homology or joint-surjectivity hypothesis is required. Define
\[
 Q=2^{(d-4)/4},\qquad A=\frac{\sqrt{1+8Q^2}-1}{2}.
\]
Then, in **every** marked curvature-\(-1\) metric \(X\) on \(S\), every \(1\ne w\in K\) satisfies
\[
 \ell_X(w)\ \ge\
 \min_{t>0}\max\{At,\;2Q\operatorname{arsinh}(\operatorname{csch}t)\}
 \ \ge\ A .                                                        \tag{1}
\]
The minimum is the unique crossing of the displayed increasing and decreasing functions. In particular the uniform metric lower bound grows on the order of \(2^{d/4}\), with no genus factor.

To prove this, pass first to the oriented primitive root of \(w\) in the surface group. It remains in \(K\) because the two free target groups are torsion-free; its length \(U\) is no larger. Let \(c\) be its actual projected geodesic. The discrete torsion-free Fuchsian axis stabilizer is cyclic, with the primitive root as generator, so different parameter visits never share a tangent line; an orientation-reversing stabilizer of a hyperbolic line in the orientation-preserving plane group would have order two. Thus every true visit pair is transverse, and the visit-pair count \(N\) includes all \(\binom{m}{2}\) pairs of any multiple site.

By the [opposite-disk-pair tower comparator](R247-opposite-disk-pair-from-kernel-crossings-and-homology-only-obstruction.md) there are actual opposite meridians \(a,b\) with \(i(a,b)\le2N\); \(d\ge3\) implies \(i(a,b)>0\). [Hempel Lemma 2.1](https://arxiv.org/pdf/math/9712220#page=8) states \(d_{\mathcal C}(a,b)\le2+2\log_2i(a,b)\). Thus \(N\ge 2^{(d-4)/2}=Q^2\). Let \(t\) be half the length of the absolute surface systole, whose geodesic \(\mu\) is simple (otherwise cutting at a crossing gives a shorter nontrivial loop). The global injectivity radius equals \(t\). [The short-segment count](R238-exact-joint-systole-and-disk-search-in-one-algebraic-metric.md), here with the actual \(t\), gives
\[
 Q^2\ \le\ N\ \le\ \binom{\lfloor U/t\rfloor+1}{2}
          \ \le\ \frac{(U/t)(U/t+1)}2 .
\]
Indeed subdivide into that many arcs, each of length \(<t\), away from crossing parameters. One arc cannot revisit a site and two arcs cannot meet twice: the resulting loop is shorter than \(2t\), so is contractible, which contradicts lifted geodesic uniqueness unless there is open overlap. This counts all pairs at repeated sites exactly as needed. Therefore \(U\ge At\).

Next let \(M\) be the number of actual transverse intersections between \(c\) and the absolute simple systole \(\mu\). If their geodesics coincide, \(c\) itself is a common meridian by Dehn's lemma, incompatible with \(d\ge3\); otherwise all intersections are transverse. Fill \(c\) by a singular disk on each side and apply [Jerdonek Lemma 4.2](https://arxiv.org/pdf/math/0506558#page=20) with the **same** simple mark \(\mu\) to get an A-meridian \(a'\) and a B-meridian \(b'\) with \(i(a',\mu),i(b',\mu)\le M\). If \(M=0\), both curve-graph legs from \(\mu\) are at most one, contradicting \(d\ge3\). For \(M\ge1\) each leg is at most \(2+2\log_2 M\) by Hempel when the geometric intersection is positive, and otherwise at most one. The actual route through \(\mu\) gives \(d\le4+4\log_2 M\), hence \(M\ge Q\). In the embedded collar of half-width \(\operatorname{arsinh}(\operatorname{csch}t)\), every actual traversal of the core uses a separate through passage (the Fermi radial derivative has the same monotonicity as in the [thin–thick count](R243-nullhomologous-filling-thin-thick-crossing-ceiling.md)). Its length is at least twice the half-width, taking the limit from smaller radii if needed. Hence \(U\ge2Q\operatorname{arsinh}(\operatorname{csch}t)\).

The two bounds hold for the same \(t\). The second is strictly decreasing from infinity to zero; the first is strictly increasing from zero to infinity, proving the exact description of their minimum. For a simple explicit floor, if \(t\ge1\) the first bound is at least \(A\). Otherwise use \(\sinh1<6/5\) and \(\sinh(1/\sqrt2)<4/5\) (their power-series tails from the third-order term are bounded by geometric series with ratios \(1/20\) and \(1/40\), respectively). Their product is \(<1\), so \(2\operatorname{arsinh}(\operatorname{csch}1)>\sqrt2\), whereas \(A<\sqrt2Q\). This also gives \(U\ge A\) and proves (1).

The distance-growth examples of [Lubotzky–Maher–Wu, published Theorem 2](https://www.mathnet.ru/links/bbfae53c1b8554f7a025e21a1a80e492/tm3686.pdf#page=2) in the Johnson kernel are actual fixed-genus integral-homology-sphere gluings of arbitrarily high \(d\), as in the [companion](R247-opposite-disk-pair-from-kernel-crossings-and-homology-only-obstruction.md). They therefore have **genuine whole common kernels**, not just proper normal subkernels, with systoles tending to infinity even after taking the infimum over all marked hyperbolic metrics. Joint abelianized injectivity and null homology do not prevent this. The examples are not asserted to have the onto nonabelian product map of the simply connected case; neither this corollary nor (1) rules out a separate upper bound using that stronger hypothesis.