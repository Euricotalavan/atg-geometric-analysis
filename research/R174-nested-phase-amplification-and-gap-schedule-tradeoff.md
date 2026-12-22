# Quantitative nested phase amplification for the collapsing optical ladder

This note concerns the actual anisotropic \(a=\zeta^3,\ b\sim(4a)^{1/3}\) local owner construction of R173. It uses its already calculated true owner-phase equation, not a recopying of terminal profiles. Every limit first fixes a finite radius list and then sends \(a\to0\); statements about the dependence on the number of foci concern these limiting coefficients and the resulting fixed-list implicit-function theorem. No uniform lower bound on the allowable \(a\) as the list grows is asserted.

## 1. Exact arithmetic check

Use the leading sequences \(A_1=0,A_2=1< A_3<\dots\), \(h_i=A_i-A_{i-1}\) and \(M_i=(A_i+A_{i-1})/2\). Write \(c_i\) for the signed \(C_i/b^2\) limit supplied by the actual physical owner calculations, and define \(k_i=4A_i c_i/h_i^2\). Then
\[
 P_j(x)=x^3/3-\sum_{i=2}^{j-1}k_i(x-M_i)^2,\qquad
 P_j(A_j)=A_jc_j.
\]
In particular \(P_j(A_{j-1})=0\), since the preceding subtraction is exactly \(k_{j-1}h_{j-1}^2/4=A_{j-1}c_{j-1}\) (also at the formal initial zero \(A_1\)). If \(D=P_j'(A_{j-1})\), \(E=P_j''(A_{j-1})\) and \(h=h_j\), expand \(P_j\) around its zero and subtract the next centered quadratic. This yields the exact update
\[
 k=4(D/h+E/2+h/3),\qquad
 (D_+,E_+)=(-3D-Eh-h^2/3,\ -3E-8D/h-2h/3).
 \tag{1}
\]
Initially \(h_2=1\) gives \(k_2=4/3\), state \(D=-1/3,E=-2/3\). Setting \(h_3=4\) gives \(k_3=11/3\) and the outgoing state \((-5/3,0)\). With \(h=\sqrt{20}\), this is an exact fixed point of (1); thereafter \(k_i=h\), \(c_i=h^3/(4A_i)\) and \(A_i=5+(i-3)h\) for \(i\ge3\). Consequently the actual-branch tests are strictly positive for every fixed \(N\). This independently checks the explicit arithmetic ladder. Its leading \(c_i\) and own phase speed \(V_i=h/(2A_i)\) are of order \(1/i\), whereas the leading physical graph curvature per \(b\) has constant magnitude \(2A_i c_i/h^2=h/2\). There are \(N\) terminal owner graphs plus the first source graph, and \(N(N-1)/2\) indexed families of visits to earlier terminal owners before counting recursive birth calls. These counts are not bounds on the complexity of a spectral price compilation.

## 2. True nested visit amplification

When a later \(j\)-route has dimensionless phase \(s=t/a\), its actual visit to older terminal owner \(i\ge2\) has dimensionless phase \(z=u/a\) tending to \(T_{ij}s\). In the proved horizontal-incidence division \(V_i z=(1-M_i/A_j)s\), so
\[
 T_{ij}=\frac{A_i}{A_j}\left(1+\frac{2(A_j-A_i)}{h_i}\right),\qquad i\ge2,\ j>i.
 \tag{2}
\]
For the true \(a\)-owner, the factor is \(T_{1j}=10/3\) for every \(j\ge2\). These are actual chart **phase** transfers, not ratios of ray lengths or the physical abscissa coordinates.

Computing that terminal owner graph at its visited phase in turn requires actual earlier relays to give its birth geometry. Consequently the leading phase required at an ancestor along a nested chain is the product of the corresponding factors in (2). The maximum ancestor load runs through **every** intermediate owner. In fact the \(A_i/A_j\) terms telescope, and with \(i<j<k\) both at least 2 the factors satisfy \(T_{ij}T_{jk}>T_{ik}\): after cancellation of the telescoping prefactor their difference is
\[
 \frac{2(A_k-A_j)}{h_i h_j}
       \bigl(h_i-h_j+2(A_j-A_i)\bigr)>0
\]
since \(A_j-A_i\ge h_j\). When \(i=1\), inserting an intermediate \(j\) also strictly increases the factor because \(T_{1k}=T_{1j}\) and \(T_{jk}>1\) (use \(h_j\le A_j\)). The maximal load down to owner 1 therefore is
\[
 L_1=1,\quad L_2=10/3,\qquad
 L_N=\frac{10}{3A_N}\prod_{i=2}^{N-1}\left(1+2h_{i+1}/h_i\right).
 \tag{3}
\]
For the arithmetic ladder and \(N\ge4\) this is exactly
\[
 L_N=\frac{30(1+h/2)}{A_N}\,3^{N-4},\qquad h=\sqrt{20}.
 \tag{4}
\]
Individual visit factors alone are only of order \(N\). Formula (4) counts their true nested dependence and is exponentially larger.

### How this controls the actual short band

Choose \(S_*>0\) strictly inside the original normalized \(a\)-owner's true two-sided local analytic window, small enough that its geometric signs hold on its nonnegative part. For every fixed finite list and \(0<\eta<1\), put \(\rho=(1-\eta)^{1/(N-1)}\) when \(N>1\), and allocate
\[
 S_i=S_*\rho^{i-1}/L_i .
\]
Every older visit of a target traced on \(|s|\le S_j\) then lies in its earlier chart with an explicit positive leading right margin:
\[
 T_{ij} S_j\le \rho^{j-i}S_i<S_i.
\]
This follows from maximality of the fully nested chain. At fixed \(N\), the exact divided incidence equations of the actual IFT can now be used on the whole closed phase intervals: their limiting roots are linear as in (2), their limiting phase derivatives \(V_i\) are strictly positive on the entire compact boxes, and the positive margins keep the roots inside their true previously constructed owner ranges. Compactness gives one sufficiently small bound on \(a\) for all the finitely many local neighborhoods at that stage. The local branches agree wherever they meet by uniqueness of the inward root, and the exact arm and oriented curvature signs remain strict. At \(s=0\) the root is the old axial contact identically, and its positive derivative keeps positive phases on the physical side. A finite induction over the owners therefore gives actual phase width
\[
 0\le t\le (1-\eta)S_*\,a/L_N
 \tag{5}
\]
for all sufficiently small \(a\) *depending on the finite list and margin*. In particular the arithmetic schedule gives an order \(aN3^{-N}\) width with this explicitly allocated-horizon method. This is not a lower bound for a prescribed common \(a\) at all \(N\).

Conversely, if the construction uses only those same genuine nested owner routes and the first \(a\)-owner must remain in a fixed scaled cap \(u/a\le S_*\), the sharp limiting upper in this phase architecture is \(t/a\le S_*/L_N\). At a fixed finite \(N\) the phase maps converge on the normalized local domains, so the fully nested branch requires \(L_N(t/a)+o(1)\) at owner 1. If desired, fix a small margin above \(S_*/L_N\) and compare with the actual untruncated branch constructed by (5) using a slightly larger analytic first horizon. Its demanded ancestor lies beyond \(S_*\); the true first inward support/uniqueness prevents an alternative root in the truncated graph. This does not assert that the real graph cannot be extended beyond \(S_*\), or exclude a different route, shape, or compatible spectral realization.

## 3. Two contrasting gap schedules and a mesh obstruction

**Shrinking-gap exact variant.** For any fixed \(r\in(0,1)\) the scaled state
\[
 D/h^2=-1/[3(1+r)^2],\qquad E/h=2(1-r)/[3(1+r)^2]
\]
updates by (1) to the same scaled state with next gap \(rh\), and
\(k/h=4(r^2+r+1)/[3(1+r)^2]>0\). All identities follow by substitution. For a completely rational choice, set \(h_3=7/2\) after \(h_2=1\). Equation (1) gives \((D,E)=(-3/4,3/7)\) and \(k_3>0\). Use \(h_4=21/10\) and \(r=2/5\). The exact state is the displayed scaled fixed state, then \(k_i/h_i=52/49\) and \(h_i=(21/10)(2/5)^{i-4}\) for \(i\ge4\). The radii increase to \(A_\infty=8\), with
\[
 L_N=\frac{176}{3A_N}(9/5)^{N-4}\qquad(N\ge4).
\]
The positive finite-list IFT applies equally, and phase loss has smaller base than the arithmetic example. But the radii accumulate at the right endpoint, not as an increasingly fine mesh across the interval. The normalized physical arms and visit speeds vanish geometrically at late stages, and \(c_i=k_i h_i^2/(4A_i)\) decays cubically in \(h_i\). No uniform small-\(a\) admissibility is inferred. More generally, varying \(h_3\in(3,4)\) realizes any fixed \(r\in(0,1)\) by the intermediate value theorem: the ratio \(E/\sqrt{-D}\) falls continuously from \(+\infty\) to zero along the initial states and matches \(2(1-r)/(\sqrt3(1+r))\); then choose \(h_4=\sqrt{-D}\sqrt3(1+r)\). One could make the phase base \(1+2r\) closer to one only by crowding the later radii faster.

**Any fine normalized mesh loses exponentially in its mesh.** Let \(\mu=\max_{2\le i\le N}h_i/A_N\), and assume \(\mu\le1/2\). Choose the first \(j\) with \(A_j\ge\mu A_N\); then \(\mu\le A_j/A_N\le2\mu\) and \(L_j\ge10/3\). Each factor after that index satisfies
\[
 \log(1+2h_{i+1}/h_i)\ge
 \frac{h_{i+1}}{\mu A_N}\log3 .
\]
Indeed replace \(h_i\) by \(\mu A_N\), then use the concavity chord of \(\log(1+2x)\) on \(0\le x\le1\). Multiply and telescope the radii ratio from \(j\) to \(N\). Equation (3) gives the universal leading bound
\[
 L_N\ge \frac{10}{3}\,\mu\,3^{\,1/\mu-2}.
 \tag{6}
\]
No curvature sign assumptions beyond the phase-transfer architecture are needed for (6). With bounded first-owner scaled horizon it limits the outer verified dimensionless phase to order at most \(\mu^{-1}3^{-1/\mu}\) along the normalized limiting geometry. The arithmetic ladder \(\mu=h/A_N\) has precisely this exponential-in-mesh order up to constant factors. The shrinking-gap variant reduces phase amplification only by giving up the fine mesh.

Even if the finite-size geometry could be controlled for \(b\) of order \(1/N\) in the arithmetic case, (5) within this same bounded first-owner scaled-horizon method only gives a shrinking physical Y band; a phase-coupling change, larger true owner range, or another architecture would be needed for a cofinal exact construction on fixed X and Y windows. The results above do not settle such changes.

### Uniform scaled phase width is possible for cardinality alone

One can deliberately trade the normalized mesh for a dimensionless width independent of cardinality. For each \(N\ge4\), set the shrinking-gap ratio \(r_N=1/N\) in the scaled fixed state of (1), with the unique \(h_3(r_N)\in(3,4)\) just described. Uniqueness follows because the logarithmic derivative of \((4-h)\sqrt{h+1}/(h\sqrt{h-3})\) is negative there. For \(0<r\le1/4\), the selected \(h_3(r)\) and \(h_4(r)\) lie in fixed compact positive intervals, since the defining ratio stays in a compact subinterval of \((0,\infty)\). The total \(A_N\) remains bounded above and below, and the subsequent phase factors are at most \((1+2/N)^N\le e^2\). Formula (3) therefore yields a uniform upper bound on \(L_N\). By (5) there is consequently one \(s_0>0\) independent of \(N\) such that each finite cardinality admits the actual local band \(0\le t\le s_0a\) for all sufficiently small \(a\) depending on \(N\). Here the normalized last gap is \(h_4(r_N)N^{-(N-4)}\); these lists are far from a fine normalized mesh, and their lower curvature/arm guards and their allowable \(a\) need not be uniform. This removes growth in phase loss from cardinality *alone*, without contradicting the stronger quantitative limitation (6) for dense choices.
