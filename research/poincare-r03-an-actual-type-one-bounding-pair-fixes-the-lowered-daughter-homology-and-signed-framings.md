# An actual Type-I bounding pair fixes the lowered daughter's homology and signed framings

Keep the genuine lowered surgery chart of [the Type-I surface-probe and core-drill theorem](poincare-r03-the-actual-type-one-surface-probe-and-core-drill-give-a-lowered-genus-level-knot.md), with \(g\ge3\) and the same true \(B\)-dual to \(c_2\). Require in addition that the old \(M\) is an integral homology sphere and that the actual old \(c_1,c_2\) are a **genuine bounding pair** (disjoint distinct nonseparating curves that together separate the old level). Let \(K_t\) be the actual old \(V_A\)-core, \(K_2\) the actual old level knot \(c_2\), and \(\mu_i,\lambda_i\) their genuine preferred coordinates in \(M\). The actual transported \(A\)-probe, which is the lowered level framing \(f\) on the \(t\)-torus, has primitive coordinates
\[
                      f=r\mu_t+n\lambda_t,\qquad n\ge2
\]
with the orientation chosen so that the second coordinate is positive. Orient \(K_2\) by the actual oriented subsurface between the two old probes, as below. Then the exact signed old link and old \(c_2\) surface framing are
\[
             \operatorname{lk}(K_t,K_2)=r,\qquad
             \lambda_{2,\mathrm{level}}=\lambda_2+nr\,\mu_2 .
\]
In particular \(r\ne0\). In the genuine partial fixed exterior \(Q\), leaving the \(t\)-torus unfilled after that exact \(c_2\)-surface probe, one has
\[
                         H_1(Q;\mathbb Z)\cong
                         \mathbb Z\oplus\mathbb Z/|r|.
\]
Every actual unit filling at distance one from \(f\) has \(H_1=\mathbb Z/|r|\); its genuine lowered level knot is null-homologous and \(f\) is the preferred longitude. These marked genus-\((g-1)\) daughters are integral homology spheres exactly when \(|r|=1\). Returning the old \(t\)-meridian instead gives the old \(c_2\) surface-framed surgery with \(H_1=\mathbb Z/(n|r|)\). None of these computations proves simple connectivity of a daughter.

## 1. The same oriented physical subsurface reads both slopes

The joint old cut along \(c_1,c_2\) has two true components with these two rim labels. Choose the component incident to the \(c_1\)-bank whose old annular collar reaches the \(t\)-torus. (Either old \(c_1\)-bank can be extended through its indicated side collar to the same signed probe slope.) On the marked two-cusp exterior \(\mathcal P=M\setminus\operatorname{int}(N(K_t)\cup N(K_2))\), extend that component down the true \(c_1\) annulus from the old positive level and through the old \(V_A\)-core collar to its torus. The \(c_2\)-rim is now on the genuine old level slit of \(N(K_2)\), so it is exactly a representative of the old \(c_2\) surface framing, with no integral longitude adjustment. The extensions lie in the true near collar away from the other old rim, and preserve the actual pair of boundary components.

Orient that subsurface so its \(t\)-end is \(f\) with the indicated positive \(n\), and orient \(K_2\) so its level longitude is the negative of the induced second boundary orientation. Then the two oriented slopes agree in \(H_1(\mathcal P;\mathbb Z)\), by the actual boundary chain. Orient both old meridians by positive linking with their oriented cores; use the preferred longitudes oriented with those cores. The two meridians freely generate the old two-component exterior homology, and in that actual basis
\[
    [\lambda_t]=\ell[\mu_2],\qquad
    [\lambda_2]=\ell[\mu_t],\qquad
    \ell=\operatorname{lk}(K_t,K_2).
\]
These are the standard linking coordinates from genuine oriented meridian disks and the preferred zero self-linking longitudes in the old integral homology sphere (see also [the actual same-bank homology computation, §1](poincare-r03-the-actual-same-bank-type-one-theta-probes-have-a-signed-coprimality-gate.md), which uses the same exterior calculation for a different genuine link). By definition of the old surface framing write \(\lambda_{2,\mathrm{level}}=\lambda_2+\sigma\mu_2\). Equality of the two oriented chain boundaries is therefore
\[
                      (r,n\ell)=(\ell,\sigma)
\]
in the genuine basis \(([\mu_t],[\mu_2])\), and gives \(\ell=r,\ \sigma=nr\). Since \((r,n)\) is a primitive genuine boundary slope with \(n\ge2\), \(r\) cannot be zero.

## 2. Unit restores, the actual longitude, and the old nonunit restore

The old \(c_2\) surface probe kills its just-computed actual slope, so the sole relation on first homology of \(Q\) is \(r(\mu_t+n\mu_2)=0\). Here and below the symbols in the presentations denote the indicated images of the old meridians. Put \(v=\mu_t+n\mu_2\). Then \(v,\mu_2\) form an integral basis before this one relation. The remaining torus class \(f\) maps to \(rv=0\). An unoriented remaining unit slope can be written \(p\mu_t+q\lambda_t\) and satisfies
\[
                 |np-rq|=1,\qquad
                 [p\mu_t+q\lambda_t]=p v+(qr-np)\mu_2
\]
before passing to the quotient by \(rv\). Its coefficient of \(\mu_2\) is a unit, so it eliminates exactly that generator without adding a relation on \(v\). This proves the asserted cyclic homology of **every** actual unit daughter. It also verifies that the kernel from the actual remaining torus \(H_1\) to \(H_1(Q)\) is exactly the primitive cyclic line of \(f\): in the torus basis of this unit slope and \(f\), the unit generator has infinite order and \(f\) maps to zero.

In every lowered actual level the knot of the previous theorem is the specified capped \(\gamma\). Its old pants relation and the actual bounding pair give \([\gamma]=\pm([c_2]-[c_1])=0\) on the original level. It is therefore separating, and remains separating on the capped \(e\)-level (the actual \(e\) is on one side, and that compression cannot join the sides; essentiality after capping was already proved). The same real curve on the common lowered level thus bounds an actual subsurface there. Consequently it is null-homologous in the genuine unit daughter, and its level slope \(f\) is the preferred longitude, agreeing also with the just-computed primitive kernel. Finally the original torus filling kills \(\mu_t=v-n\mu_2\), so, together with \(rv=0\), it gives the cyclic group of order \(n|r|\) on first homology. All the slope equalities and reductions use the same two original knot-torus marks.
