# The genuine orientation-cover deck-twisted Lefschetz number is an exact reversing-orbit register

## 1. The actual lifted dynamics and the true fixed-point signs (R562)

Let \(h:F\to F\) be a genuine orientation-preserving pseudo-Anosov of an actual closed oriented surface with nonorientable invariant foliations and nonempty actual odd-pronged set \(B\). Let \(\pi:\widetilde F\to F\) be its actual orientation double cover, simply branched at \(B\), with actual deck involution \(\tau\), as in [the true anti-invariant characteristic-factor theorem](poincare-r03-an-actual-branched-orientation-double-cover-has-an-exact-mod-two-anti-invariant-characteristic-factor.md). Choose the canonical lift \(H\) which preserves the lifted orientation of the stable foliation. Explicitly on the regular unbranched locus the cover consists of pairs consisting of a true point and a choice of orientation of its stable leaf; \(H\) transports this choice by the real foliation-preserving map. The pullback stable foliation is canonically oriented. Since the surface map preserves orientation and the two transverse foliations are invariant separately, \(H\) preserves the lifted unstable orientation too. This lift extends across the lifted even-pronged and doubled odd-pronged points. The actual deck \(\tau\) reverses both chosen line orientations, preserves the surface orientation, and commutes with \(H\). Thus for every \(k\ge1\), the genuine \(\tau H^k\) is orientation-preserving on the actual closed surface, pseudo-Anosov with oriented invariant foliations, but reverses both foliation orientations.

Every actual fixed point of \(\tau H^k\) has index **+1**. At an ordinary point its true affine local expanding/contracting directions are both reversed; the two eigenvalues are \(-\lambda^k,-\lambda^{-k}\), and the fixed-point index is the sign of \(\det(I-D(\tau H^k))\), which is positive. At a genuine lifted singularity its even number of unstable prongs alternates between incoming and outgoing in the oriented foliation, so the reversal exchanges these sets. The induced rotation cannot fix a prong. Its local fixed-point index is \(+1\), as in the actual index calculation of [Lanneau–Thiffeault, *On the minimum dilatation of pseudo-Anosov homeomorphisms on surfaces of small genus*, Proposition 2.6 and its proof, physical pp.7–8](https://arxiv.org/pdf/0905.1302#page=7). That calculation applies precisely because the lifted invariant foliations are genuinely orientable, and the map reverses each orientation. The same calculation in their Corollary 2.7 (physical p.9) includes regular points. All these fixed points are isolated, hence finite in number on the compact surface.

Let
\[
  U_k=\operatorname{tr}(h_*^k|H_1(F;\mathbb Q)),\qquad
  V_k=\operatorname{tr}(H_*^k|H_1(\widetilde F;\mathbb Q)^-).
\]
The genuine invariant rational eigenspace of the deck corresponds to the base homology by the preceding actual transfer theorem. On the actual anti-invariant space \(\tau_*\) is minus the identity. Lefschetz therefore gives the exact **count**, not merely a signed index sum,
\[
                \#\operatorname{Fix}(\tau H^k)
                  =2-U_k+V_k.                          \tag{1}
\]

## 2. A complete odd-divisor inversion of the real reversing-orbit counts

Let \(b_k=\#\operatorname{Fix}(h^k|B)=\sum_{j:\,n_j\mid k}n_j\), where \(n_j\) are the true odd-prong permutation cycle lengths. Each actual fixed branch point has exactly one lift, fixed by both \(H^k\) and \(\tau H^k\).

For a genuine least-period \(d\) orbit of \(h\) outside \(B\), its actual first return \(H^d\) permutes the two distinct sheets over any of its points. The sheet permutation is the same at all points of the orbit by commutation. Let \(R_d\) count the actual such orbits for which this permutation is the transposition (the orientation-reversing return). This includes both regular and even-pronged singular orbits; the latter are unbranched, and their two orientation sheets are defined by the actual local extension of the orientation cover across the even-pronged point. If \(d\mid k\), the permutation made by \(H^k\) over each point is the \(k/d\)-th power of its actual return permutation. Thus \(\tau H^k\) fixes both lifts of each point of this orbit exactly when the permutation is reversing and \(k/d\) is odd; otherwise it fixes neither. Consequently (1) gives
\[
 \boxed{\quad C_k:=2-U_k+V_k-b_k
     =2\sum_{\substack{d\mid k\\k/d\ {\rm odd}}} dR_d.\quad}       \tag{2}
\]
Möbius inversion on the genuine odd-divisor convolution now gives
\[
 \boxed{\quad
 R_k=\frac1{2k}\sum_{\substack{e\mid k\\e\ {\rm odd}}}
                     \mu(e)C_{k/e}\in\mathbb Z_{\ge0}
 \quad (k\ge1).\quad}                                      \tag{3}
\]
Indeed the indicator of odd integers on divisor convolution has inverse \(\mu(e)\) on odd integers and zero otherwise. Here \(\mu\) in (3) is the arithmetic Möbius function and is unrelated to a knot meridian. This is a necessary genuine periodic-orbit register for the anti-invariant integral polynomial, since \(U_k,V_k\) are Newton power sums of its exact two factor polynomials. In particular every \(C_k\) is a nonnegative even integer. This conclusion controls actual orientation-reversing periodic orbits, not just reduction modulo two of the polynomials; it does not certify an arbitrary polynomial or arbitrary orbit count as realizable.

There is also an exact companion register if the actual marked singularity returns are supplied. Write
\[
 E_k=\sum_{x\in\operatorname{Fix}(H^k)\ {\rm singular}}
                 \big(1+\operatorname{ind}(H^k,x)\big).
\]
At each actual fixed lifted singularity with \(n_x\) unstable prongs, its index is \(1-n_x\) if all prongs are individually fixed, and \(+1\) otherwise; at regular fixed points the orientation-preserving linear model gives \(-1\). These are the other sign cases of the same genuine Lanneau–Thiffeault Proposition 2.6. Thus \(E_k\) is explicitly an integer sum of \(2-n_x\) or \(2\) from the actual singularity orbit and prong rotation data, and
\[
       \#\operatorname{Fix}(H^k)=E_k-2+U_k+V_k.
\]
Let \(P_d\) count the genuine least-period \(d\) base orbits outside \(B\) whose first lifted return preserves sheets. An actual preserving orbit contributes both lifts of all its \(d\) points whenever \(d\mid k\); reversing ones do so exactly when \(k/d\) is even. Hence define
\[
  F_k:=\frac{E_k-2+U_k+V_k-b_k}{2}
       -\sum_{\substack{d\mid k\\ k/d\ {\rm even}}}dR_d .
\]
Then \(F_k=\sum_{d\mid k}dP_d\), so
\[
                    P_k=\frac1k\sum_{e\mid k}\mu(e)F_{k/e}
                                \in\mathbb Z_{\ge0}.     \tag{4}
\]
The actual \(E_k\) data are additional geometric requirements; (4) is not inferred from the anti-invariant polynomial alone if the singularity returns have not been supplied. Together (3)–(4) distinguish the actual two sorts of periodic orbits by the true orientation lift.

## 3. The actual fixed-point-free capped residual fixes the first anti-trace

In any of the [genuine eight half-integer T/I rows](poincare-r03-a-genuine-half-integer-tetrahedral-or-icosahedral-filling-over-su-two-cyclic-has-only-eight-hyperbolic-slope-rows-without-finite-old-group.md), the genuine capped pseudo-Anosov \(h\) fixes only the actual capped point \(P\). Its single true boundary-prong orbit has \(N=(p\pm1)/2\) prongs with primitive cyclic rotation of them. The actual normalized Alexander polynomial is reciprocal, and its genuine adjacent top coefficients are \(+1,-1\), so \(U_1=1\). There is no other point of any fixed orbit at \(k=1\).

If \(N\) is odd, the actual capped point is branched, so \(b_1=1\) and no unbranched base point is fixed. Thus (2) gives \(V_1=0\). If \(N\) is even, this capped point is unbranched and \(b_1=0\). The primitive rotation shifts its \(N\) actual prongs by an integer coprime to \(N\), hence odd. In the local even-prong orientation cover the two sheets correspond to the two coherent choices of alternating incoming/outgoing orientation on these actual prongs. Shifting an odd number of prongs swaps those choices, so the canonical transport lift \(H\) exchanges the two sheets. Hence this is one reversing orbit, \(R_1=1\), and (2) gives \(V_1=1\). Equivalently the actual deck-twisted map fixes both lifts. Therefore
\[
 \chi_-(t)=t^D-\eta t^{D-1}+\cdots,\qquad
    D=2g+|B|-2,\qquad
    \eta=\begin{cases}0&N\ {\rm odd},\\1&N\ {\rm even}.\end{cases}
\]
This is an exact **integral** leading coefficient of the anti-invariant polynomial, sharper than its reduction modulo two. No bound on the dilatation or claim of nonexistence for these actual residual strata is implied. ∎
