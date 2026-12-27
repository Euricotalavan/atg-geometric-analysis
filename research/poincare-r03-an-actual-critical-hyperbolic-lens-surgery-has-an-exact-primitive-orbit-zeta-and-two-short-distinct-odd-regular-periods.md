# An actual critical hyperbolic lens surgery has an exact primitive-orbit zeta and two short distinct odd regular periods

**R616 — general dynamical endpoint constraints, without an order cutoff.** Let \(Q\) be a closed oriented simply connected three-manifold, and \(K\subset Q\) a genuine genus-\(g\ge2\) knot with hyperbolic exterior and an actual preferred integral lens surgery of order \(p=4g-2\). Normalize the actual orientation so the coefficient is \(+p\). Let \(\phi\) be the freely isotopic pseudo-Anosov representative in the actual lens-surgery prong theorem, \(\widehat\phi\) its actual closed-page map, and \(A=\widehat\phi_*|_{H_1}\). Write
\[
       F(t)=\det(I-tA)=\sum_{j=0}^{2g}a_jt^j .
\]
For \(m\ge1\), let \(O_m\) count the genuine regular periodic **orbits of least period** \(m\) on that capped page, excluding the singular point. Then
\[
 \boxed{\quad
 \prod_{m\ge1}(1-t^m)^{-O_m}
       =\frac{(1+t)(1-t^p)}{\det(I+tA)} .
 \quad}
\]
This is an exact identity of formal power series, including at every iterate divisible by \(p\). In particular there exist two distinct odd numbers \(u<v\) with positive genuine \(O_u,O_v\) and
\[
                            3\le u<v,\qquad u+v\le2g-2 .
\]
Thus \(u\le g-2\) and \(v\le2g-5\). No general source recognition or converse realization from these arithmetic constraints is asserted.

## 1. Exact regular fixed-point indices at every iterate

The [actual strict lens prong theorem, §§1–3](poincare-r03-an-actual-strict-integral-hyperbolic-lens-surgery-has-a-single-marked-boundary-prong-orbit-and-an-exact-interior-singularity-register.md) applies since \(p>2g-1\). At this endpoint the true capped-page suspension has **one** singular point, with \(p\) stable prongs, and no interior singularities. The actual stable invariant foliation on the oriented capped page is orientable. The true return moves the stable prongs by one adjacent position (with the relevant choice of cyclic orientation), hence reverses the actual stable orientation, and also the transverse orientation since \(\widehat\phi\) preserves the page orientation. The unstable foliation is likewise oriented by the page orientation and the stable one; both signs for the \(k\)-th power are \((-1)^k\). This is an actual marked return, not a choice of a branch-sector permutation for a homology matrix.

At a regular fixed point of \(\widehat\phi^k\), measured local product coordinates give a contracting and an expanding direction, with factors of magnitude \(\Lambda^{-k},\Lambda^k\) for the actual stretch \(\Lambda>1\), and both signs \((-1)^k\). Thus its index, the sign of the determinant of identity minus that local linear form, is \(-(-1)^k\). At the singular point the \(k\)-th power rotates all \(p\) stable prongs by \(\pm k\bmod p\); its index is \(1\) when that permutation is nontrivial and \(1-p\) when it fixes the prongs. These are the local fixed-point index cases of [Lanneau–Thiffeault, *On the minimum dilatation of braids on punctured discs*, §2.5, Remark 2.8, physical p.4](https://arxiv.org/pdf/1004.5344#page=4), with their \(2(d+1)=p\) at the orientable singular point. For odd \(k\) the two invariant orientations reverse, and the moving-prong case indeed always occurs since \(p\) is even. These exact index alternatives require only the genuine local prong model, not identifying any point from the Alexander polynomial.

Let \(N_k\) be the number of regular fixed points of \(\widehat\phi^k\). These fixed points are isolated by the local models and finite by compactness and isolation also at the singular point. Since the genuine closed page is oriented and \(\widehat\phi\) is orientation-preserving, Lefschetz gives
\[
  2-\operatorname{tr}(A^k)
   =1-p\,\mathbf 1_{p\mid k}-(-1)^k N_k,
  \qquad
  N_k=\operatorname{tr}((-A)^k)-(-1)^k-p\,\mathbf1_{p\mid k}.
\]
The second equality uses that \(p\mid k\) implies even \(k\). The genuine decomposition of the finite fixed set into full orbits gives \(N_k=\sum_{m\mid k}m O_m\). In particular all the following necessities are exact:
\[
       O_m=\frac1m\sum_{k\mid m}\mu_{\mathrm{Mob}}(m/k)
        \bigl(\operatorname{tr}((-A)^k)-(-1)^k-p\,\mathbf1_{p\mid k}\bigr)
          \ \in\ \mathbb Z_{\ge0},
\]
where \(\mu_{\mathrm{Mob}}\) is the number-theoretic Möbius function. Taking the formal exponential of \(\sum_{k\ge1}N_kt^k/k\), the trace term gives \(1/\det(I+tA)\), the alternating term \(1+t\), and the multiples-of-\(p\) correction \(1-t^p\). This proves the displayed zeta identity without assumptions about convergence or growth.

## 2. Coherence forces two short distinct odd orbits

The [actual coherent-knot-Floer argument in the portable lens theorem, §1](poincare-r03-an-actual-lens-surgery-of-order-at-most-eighteen-or-knot-genus-at-most-five-recognizes-its-simply-connected-source.md) applies at any such \(p>2g-1\), before its finite specialization. It gives \(a_0=1,a_1=-1\), all nonzero coefficients alternating in \(\{1,-1\}\), and \(a_{2g-1}=a_1=-1\) by reciprocity. Indeed the actual Alexander polynomial is the symmetric normalization of \(\det(tI-A)\), and \(A\) is symplectic; the top \(\pm1\) and actual next-to-top term correspond to \(a_0,a_1\). We use coherence along the ordered entire Laurent support, including the coefficient at its midpoint.

Set \(D(t)=F(-t)/(1+t)=\sum D_jt^j\). The zeta identity yields
\[
 D(t)\equiv\prod_{m\ge1}(1-t^m)^{O_m}\pmod{t^p},
 \qquad
 D_j+D_{j-1}=(-1)^j a_j\quad(j\ge1), \qquad D_0=1 .
\]
Here \(D_1=0\), so \(O_1=0\). Assume, toward contradiction, that no distinct odd periods of genuine regular orbits add to at most \(2g-2\). We claim by induction up through degree \(2g-2<p\) that every even \(O_j=0\), every odd \(O_j=a_j\in\{0,1\}\) for \(j\ge3\), and the coefficients at successive odd-even pairs \(j-1,j\) for even \(j\ge4\) satisfy \(a_j=-a_{j-1}\). Also \(a_2=0\). In fact under the previous-degree induction, no product of distinct earlier nonconstant Euler factors enters degree \(j\), by the assumed bound on distinct odd periods; no earlier factor can be used twice since all its exponents are \(0\) or \(1\). Thus \(D_j=-O_j\) in this degree. At \(j=2\) this gives \(-O_2=a_2\), whereas coherence with \(a_1=-1\) gives \(a_2\ge0\); hence both vanish. At odd \(j\ge3\) the previous even \(D_{j-1}=0\), so \(O_j=a_j\in\{0,1\}\). At even \(j\ge4\),
\[
                      -O_j=a_j+a_{j-1}.
\]
If \(a_{j-1}=1\) then \(a_j=-1\) or \(0\); if \(a_{j-1}=0\) then all earlier nonzero terms are finished \((+1,-1)\) pairs, so \(a_j=0\) or \(1\). In both cases the sum is nonnegative, forcing \(O_j=0\) and the necessary paired coefficients. This proves the induction. Then all nonzero terms through \(2g-2\) are finished pairs, beginning with \(a_0,a_1\), so the next nonzero term must be positive. But the very next coefficient is \(a_{2g-1}=-1\). Contradiction. The claimed short distinct odd orbit periods necessarily exist. In particular this argument alone rules out a critical hyperbolic lens row for \(g<5\), because the two smallest admissible odd periods are \(3,5\).

Without assuming the absence of a short odd pair, the same coefficient comparison through degree six (when available) is unconditional: the first potential product of distinct positive odd-period factors has degree at least \(8\); the degree-six self factor has binomial coefficient \(\binom{O_3}{2}=0\) since \(O_3\in\{0,1\}\). Thus \(a_2=0,a_4=-a_3,a_6=-a_5\) and \(O_2=O_4=O_6=0\). When degrees seven and eight are available, it gives \(O_7=a_7\) and \(O_8=a_3a_5-a_7-a_8\ge0\), including the real product contribution at degree eight. Higher-period regular orbits are not assumed absent. In particular the proof extracts genuine all-period necessities, not just an Alexander-root sign test. \(\square\)
