# An actual all-even-prong hyperbolic lens surgery has an exact Alexander periodic-orbit zeta and coefficient register

**R596 — broad dynamical constraints on the actual integral residual, not a sufficiency test for existence.** Use the actual hyperbolic lens-surgery diagram of [the weighted-prong theorem](poincare-r03-an-actual-strict-integral-hyperbolic-lens-surgery-has-a-single-marked-boundary-prong-orbit-and-an-exact-interior-singularity-register.md): the actual closed oriented simply connected source \(Q\), true fibred genus-\(g\) knot exterior, and actual preferred positive integral lens slope \(p\ge2g\), \(g\ge2\). The lower endpoint is indeed strict by [the characteristic-two integral endpoint theorem](poincare-r03-an-actual-positive-genus-knot-in-an-integrally-rank-one-homology-sphere-has-two-torsion-in-its-unit-surgeries-and-a-strict-torsion-free-integral-l-space-threshold.md). Suppose all its actual singular prong orders, including the boundary order \(n\), are even (as is automatic in the true critical row \(p=4g-2\), and in the no-interior-singularity row of \(p=4g-3\)). Let \(A\) be the actual integral action on \(H_1(F;\mathbb Z)\) of the actual capped pseudo-Anosov monodromy, and \(\mathcal P(t)=\det(I-tA)\) its reciprocal Alexander polynomial with constant coefficient one. Index the actual singular orbits on the capped fibre by \(j=0,1,\ldots,s\), with \(j=0\) the true collapsed boundary point. Let their actual lengths and prong orders be \(m_j,r_j\), and let \(\ell_j\) be the true order of the cyclic permutation of the \(r_j\) stable prongs under the return map at a point of that orbit. In particular
\[
 (m_0,r_0,\ell_0)=(1,n,n),\quad
 m_j\ge2\ (j>0),\quad \ell_j\mid r_j,\quad m_j\ell_j\ \text{even}.
\]
Write \(b_k\) for the number of actual regular periodic points fixed by the \(k\)-th iterate, and \(N_k\) for the number of actual regular periodic *orbits* of least period \(k\). Then the exact full-period register is
\[
\begin{split}
 b_k&=(-1)^{k+1}\left(2-\operatorname{Tr}(A^k)
              -\sum_{j:m_j\mid k}m_j
              +\sum_{j:m_j\ell_j\mid k}m_jr_j\right),\\
 N_k&=\frac1k\sum_{d\mid k}\mu(k/d)b_d\in\mathbb Z_{\ge0},\\
 \prod_{k\ge1}(1-t^k)^{-N_k}
 &=\frac{(1+t)^2}{\mathcal P(-t)}
       \prod_{j=0}^{s}
              \frac{(1-t^{m_j\ell_j})^{r_j/\ell_j}}{1-(-t)^{m_j}} .
\end{split}                                                       \tag{1}
\]
Here \(\mu\) in the middle row is the ordinary number-theoretic Möbius function, not a peripheral curve. In particular the right hand rational function in the last line has nonnegative integral power-series coefficients and a nonnegative integral Euler-product orbit expansion. Its entire formal identity is necessary, and failure at even one genuine iterate excludes the supplied singularity/permutation roster for the actual Alexander polynomial. These restrictions are in the *actual* selected monodromy, not arbitrary polynomial dynamics or a claim that a compatible roster is realized.

In the no-interior-singularity row \(n=4g-2\) the register specializes to
\[
 b_k=(-1)^{k+1}(1-\operatorname{Tr}(A^k))-n\,\mathbf 1_{n\mid k},
 \qquad
 \prod_{k\ge1}(1-t^k)^{-N_k}
       =\frac{(1+t)(1-t^n)}{\mathcal P(-t)}.                       \tag{2}
\]
There is also an explicit coefficient restriction on this row. Write \(\mathcal P(t)=1-t+c_2t^2+\cdots+c_{2g}t^{2g}\). The first nonzero coefficient \(c_j\) after the linear term occurs at an **odd** \(j\) with \(3\le j\le g-1\), is \(+1\), and is immediately followed by \(c_{j+1}=-1\). The actual regular monodromy has no points of periods less than \(j\), exactly one orbit of least period \(j\), and no point of period dividing \(j+1\). In particular \(c_2=0\) and \((c_3,c_4)\in\{(0,0),(1,-1)\}\). These are necessary all-order dynamical and coefficient obstructions, not a proof that the surviving hyperbolic integral lens-surgery residual is standard.

## 1. The genuine oriented singular return map and its index

As in the weighted-prong theorem, the real freely boundary-isotopic representative of the actual monodromy is pseudo-Anosov, has no interior fixed points, and has a single genuine orbit of all \(n\) stable boundary prongs with signed total degeneration vector \(n\mu_C+\lambda_C\). After collapsing its one boundary to a point it gives a genuine pseudo-Anosov homeomorphism \(\phi\) of the actual closed capped fibre of genus \(g\). The monodromy orientation of this genuinely oriented surface is positive. The actual coupled Euler prong formula and the no-fixed-point result give
\[
               n+\sum_{j>0}m_j(r_j-2)=4g-2.
\]
In the present **all-even** case, the actual integral homology of the original knot exterior makes \(I-A\) invertible over \(\mathbb Z\), hence over \(\mathbb F_2\); the orientation obstruction of the stable line field descends to the actual capped fibre and is a fixed mod-two class, so vanishes exactly as proved in §3 of the weighted theorem. Both invariant foliations are coherently orientable since the actual surface is oriented. The genuine boundary shift by one stable prong reverses their coherent orientations. Thus \(\phi\) reverses the orientations of its stable and unstable foliations. It has a negative stretch-factor eigenvalue in homology, and that is the leading eigenvalue: use [Lanneau–Thiffeault, *On the minimum dilatation of pseudo-Anosov homeomorphisms on surfaces of small genus*, Theorem 2.2 and Remark 2.3, printed p.112 / physical p.9](https://www.numdam.org/article/AIF_2011__61_1_105_0.pdf#page=9), the usual oriented-foliation leading-eigenvalue theorem. Thus the leading sign on the actual \(k\)-th iterate is negative for odd \(k\) and positive for even \(k\). Equivalently these signs are already read locally from the actual coherent tangent orientation, which changes by \((-1)^k\).

The return map of a singular orbit has a genuine cyclic shift of its stable prongs, since \(\phi\) is surface-orientation-preserving and maps the stable foliation to itself. If the shift at a representative is \(u_j\bmod r_j\), the actual order is \(\ell_j=r_j/\gcd(r_j,u_j)\), with \(\ell_j=1\) when the shift is zero. The other points on that actual orbit give conjugate cyclic permutations, hence the same order. Adjacent stable rays have opposite coherent incoming/outgoing orientations as the singularity has even order. Therefore the parity of \(u_j\) is that of \(m_j\), since the return \(\phi^{m_j}\) reverses tangent orientation precisely when \(m_j\) is odd. For an odd \(m_j\) the shift is odd and the even \(r_j\) implies \(\ell_j\) even; thus \(m_j\ell_j\) is even in every case. For the actual capped boundary point its true adjacent-prong rotation from the marked weighted theorem gives \(m_0=1,r_0=n,\ell_0=n\) (either sign of adjacent shift has the same order).

The exact local index is supplied by primary [Lanneau–Thiffeault, Proposition 2.7 and Corollary 2.8, printed pp.114–116 / physical pp.11–13](https://www.numdam.org/article/AIF_2011__61_1_105_0.pdf#page=11). For an actual fixed even-prong singularity with \(r\) stable rays, the index is \(+1\) when its prongs are cyclically permuted nontrivially or when the foliations' orientation is reversed, and \(1-r\) if all its prongs are fixed and their orientation is preserved. For a regular fixed point (two-prong ordinary product chart), the index is \(+1\) when the foliations' orientation is reversed and \(-1\) when it is preserved. The ordinary local model gives the same regular sign from the positive or negative expansion and contraction on its two real axes. In our actual \(\phi^k\), every fixed point is isolated by the genuine pseudo-Anosov local expansion/contraction charts (also at singularities); its fixed-point set is closed in the compact fibre, hence finite. The singular orbit \(j\) has no fixed points under \(\phi^k\) if \(m_j\nmid k\), has all \(m_j\) points fixed otherwise, and each of their stable ray permutations becomes trivial precisely when \(m_j\ell_j\mid k\). In this last case \(k\) is even as just established, so the \(1-r_j\) index applies. Thus its actual sum of indices for the \(k\)-th iterate is exactly
\[
             m_j\mathbf 1_{m_j\mid k}
                          -m_jr_j\mathbf 1_{m_j\ell_j\mid k}.
\]
All the regular fixed points contribute the same sign \((-1)^{k+1}\).

The Lefschetz number of the genuine closed orientation-preserving genus-\(g\) map \(\phi^k\) is \(2-\operatorname{Tr}(A^k)\), using the actual capped surface's \(H_0,H_2\) and the true homology action. The local index sum gives the first equation of (1), including the artificial capped boundary singularity exactly once. In particular no uncounted boundary contribution or arbitrary replacement boundary twist enters this calculation. The actual Alexander polynomial remains \(\mathcal P\) since the real capped homology action is the original one on the genus-\(g\) page and the genuine ordinary cyclic cover has that page as its homotopy type.

## 2. Ordinary orbit inversion and the genuine zeta identity

A real regular periodic orbit of least period \(d\) contains exactly \(d\) genuine points of the capped fibre. It contributes these \(d\) points to the fixed point set of the \(k\)-th iterate if and only if \(d\mid k\). Every regular fixed point belongs to one such actual orbit, and singular and regular points cannot mix because \(\phi\) preserves the singularities. Hence
\[
                           b_k=\sum_{d\mid k}d N_d .
\]
The ordinary Möbius inversion is the second row of (1), with actual nonnegative finite integer counts. This imposes nonnegativity, as well as divisibility of these explicit expressions by \(k\), without an unjustified realization assertion from abstract trace data.

Take ordinary formal series over \(\mathbb Q\), in a variable \(t\) independent of time-period indices. The preceding identity gives \(\exp(\sum_{k\ge1} b_k t^k/k)=\prod_{k\ge1}(1-t^k)^{-N_k}\) coefficientwise; each coefficient involves only finitely many factors. For the trace term, the true finite-dimensional characteristic determinant gives
\[
 \sum_{k\ge1}(-1)^{k+1}\frac{(2-\operatorname{Tr}(A^k))t^k}{k}
                         =2\log(1+t)-\log\mathcal P(-t).
\]
For each true singular term, ordinary substitution in the logarithmic power series gives
\[
 \sum_{k\ge1}\frac{(-1)^{k+1}m_j\mathbf 1_{m_j\mid k}t^k}{k}
                         =\log(1-(-t)^{m_j}),
\quad
 \sum_{k\ge1}\frac{(-1)^{k+1}m_jr_j\mathbf 1_{m_j\ell_j\mid k}t^k}{k}
                         =\frac{r_j}{\ell_j}\log(1-t^{m_j\ell_j}).
\]
The latter uses the actual verified even period \(m_j\ell_j\). Subtract the first singular series and add the second as in the first line of (1); exponentiating proves its third line. This exact all-period algebra requires no formal analytic convergence, geodesic-orbit approximation or numerical root tolerance. Since every \(N_k\) is a genuine nonnegative integer, each formal factor and thus each coefficient is nonnegative integral.

For the special actual no-interior-singularity row, the unique singularity has the data \((1,n,n)\) with \(n=4g-2\) even. Inserting it gives exactly (2), including the correction \(-n\mathbf 1_{n\mid k}\) in the fixed regular point count (the index of the fully returned singularity is \(1-n\), not \(1-2n\)). The same exact register holds whether this singularity row arose at \(p=4g-2\) or at \(p=4g-3,n=p+1\).

## 3. An exact initial Alexander gap and the first regular orbit

In the no-interior-singularity row, the original monodromy has no actual regular fixed points and its capped point has index one under the first iteration. Thus the \(k=1\) case gives \(\operatorname{Tr} A=1\) and the linear coefficient of \(\mathcal P\) is \(-1\). Its actual Alexander coefficients alternate in sign after zeros are omitted, and their magnitudes are one by [the genuine integer instanton L-space rank and Alexander theorem, §1](poincare-r03-an-actual-integral-instanton-l-space-surgery-over-rank-one-forces-the-alternating-alexander-bound-and-the-sharp-degree-threshold.md). The action on the actual \(H_1(F;\mathbb Z)\) is symplectic, so \(\mathcal P\) is reciprocal of degree \(2g\), with constant and leading coefficients one. In particular \(c_{2g-1}=-1\). These facts force at least one nonzero coefficient between index one and index \(2g-1\): without an intervening nonzero coefficient the two successive negative coefficients would violate the actual alternation. By reciprocity the first intervening nonzero coefficient \(c_j\) has \(2\le j\le g\), and by alternation \(c_j=1\).

Denote \(T_k=\operatorname{Tr}(A^k)\). Newton's actual identities for the true determinant give \(T_k=1\) for \(1\le k<j\), since the only nonzero coefficient through that precision is the linear \(-1\). At \(k=j\) they give \(T_j=1-j\). All these indices are \(<n=4g-2\), including \(j+1\). In this range equation (2) simplifies to \(b_k=(-1)^{k+1}(1-T_k)\). For \(k=j\), nonnegativity therefore forces \(j\) odd, hence \(j\ge3\), and \(b_j=j\). There are no regular points of any smaller period, so precisely one true regular orbit has least period \(j\).

At \(k=j+1\), Newton's identity is
\[
 T_{j+1}=T_j-c_jT_1-(j+1)c_{j+1}
                  =1-(j+1)(1+c_{j+1}).
\]
As \(j+1\) is even, \(b_{j+1}=T_{j+1}-1\ge0\) forces \(c_{j+1}\le-1\), hence exactly \(c_{j+1}=-1\) by the actual coefficient bound. Consequently \(b_{j+1}=0\). If \(j=g\), reciprocity would give \(c_{j+1}=c_{g-1}=0\) by the preceding initial gap, a contradiction; thus \(j\le g-1\). This proves the claimed explicit gap, immediate companion coefficient, and first regular period. In particular there is no such actual no-interior-singularity row in genus two or three, and the displayed pair of early coefficients follows directly in all higher genera. For arbitrary actual coefficients the full tests (1)–(2) continue through every integer period, but we assert neither their sufficiency for a pseudo-Anosov realization nor recognition of a simply connected source when they all hold. \(\square\)