# The actual six-turn cap volume ordering is uniform over all late regluing powers

For each genuine late positive \(j\), take the actual one-cusp six-turn exterior \(E_j\) with its true oriented native peripheral marking and actual orientation reversal. The threshold on \(P=m|p|\) in [the true fixed-numerator volume ordering](poincare-r03-the-actual-reflected-native-cyclic-caps-have-strict-fixed-numerator-volume-ordering-for-all-denominators.md) and [the true two-coordinate gap theorem](poincare-r03-the-actual-native-cyclic-cap-volumes-are-eventually-coordinatewise-ordered-with-an-exact-leading-gap.md) can be chosen **independent of all sufficiently late \(j\)**. The gap errors are uniform in that range using the true \(b_j\) in their main term. This keeps the actual \(m,p,q\) markings and compares slopes within a fixed \(j,m\), not volumes of caps from two different \(j\)'s. It does not assert an analogous uniform analytic statement for the different high-distance joint family.

## Proof

Use the supplied [actual hyperbolic three-cusp parent \(P_K\) of the six-turn native exteriors](poincare-r03-the-actual-six-turn-native-exteriors-are-long-fillings-of-one-marked-hyperbolic-three-cusp-parent.md), with genuinely marked old \(c,d\) filling slopes \((1,\epsilon j)\), \((1,-\epsilon j)\), and the genuine native torus \(T_0\). Take the actual complete geometric deformation germ in the true peripheral affine logs \((u_c,u_d,u_0)\) and \((v_c,v_d,v_0)\). The multicusped [Neumann–Zagier Lemma 4.1, printed p.321, physical p.15](https://people.mpim-bonn.mpg.de/zagier/files/doi/10.1016/0040-9383%2885%2990004-7/fulltext.pdf#page=15) says
\[
                    v_i=u_i\,\tau_i(u_c,u_d,u_0)
\]
where each \(\tau_i\) is holomorphic, even in each variable, and has nonzero upper-half-plane value at the complete structure. These are the exact logs of the affine derivatives, not half-angles.

Introduce a complex parameter \(\eta\) near zero and impose only the actual two old filling equations in rescaled form,
\[
       \eta u_c+\epsilon v_c=2\pi i\,\eta,\qquad
       \eta u_d-\epsilon v_d=2\pi i\,\eta .
\]
The derivative with respect to \((u_c,u_d)\) at \((\eta,u_c,u_d,u_0)=0\) is diagonal with nonzero entries \(\epsilon\tau_c(0),-\epsilon\tau_d(0)\). The holomorphic implicit function theorem gives uniquely \(u_c(\eta,u_0),u_d(\eta,u_0)\) on a common product of small disks about \((0,0)\), with the entire graph in the actual local deformation neighborhood. At \(\eta=0\) the equations are \(v_c=v_d=0\); on those small disks the respective \(\tau_i\) are nonvanishing, so this is exactly \(u_c=u_d=0\), the two old cusps complete. Thus \(\eta=0\) is the native deformation of the genuine three-cusp parent with its two old cusps left complete, not a presumed smooth limit of filled solid tori.

At \(\eta=1/j\) each equation is the full \(2\pi i\) evaluation of the actual old primitive filling rim, with the sign matching the real old chart. The standard marked generalized Dehn completion ([Thurston, Lemma 5.8.1 and Theorem 5.8.2, physical pp.21–22](https://library.slmath.org/books/gt3m/PDF/5.pdf#page=21)) makes precisely these two smooth old caps and retains \(u_0\) as the genuine independent native deformation mark. In particular \(u_0=0\) gives the actual complete \(E_j\). For small \(u_0\) this is its true geometric holonomy germ on the same fixed small disk via the marked completion, not a family of unrelated representations of the old group. Reversing the sign of \(u_0\) does not change the two rescaled equations, since \(v_c,v_d\) are even in that variable. Uniqueness gives \(u_c,u_d\) even in \(u_0\). Hence the actual native longitude graph
\[
     V(\eta,u_0)=u_0\,\tau_0(u_c(\eta,u_0),u_d(\eta,u_0),u_0)
\]
is odd holomorphic in \(u_0\) on a common disk. Its derivatives of each fixed finite order are bounded uniformly on any strictly smaller common product of disks by Cauchy estimates.

On each actual integer slice \(j\), the same real orientation reversal as in the fixed-parent theorem gives the exact reflection identity \(V(1/j,\bar u_0)=-\overline{V(1/j,u_0)}\). Its linear term is \(ib_j u_0\) with \(b_j>0\), and \(b_j\to b_\infty=\operatorname{Im}\tau_0(0)>0\) by the jointly holomorphic graph. Thus the two inverse charts \(u+xV=i t h\) and \(yu+V=i t k\) can be constructed with common small \(h,k\) neighborhoods for all sufficiently late \(j\): for \(|x|\le1\) their first linear coefficients \(1+ib_jx\) are bounded away from zero, and for \(|y|\le1\) the second coefficients \(y+ib_j\) have the same property. This also follows directly by the implicit function theorem with \(\eta\) as parameter around \(\eta=0\), patching the uniquely small inverse on compact \(x,y,t\) ranges. The genuine angle path lies inside the common marked deformation neighborhood once \(P\) is large, uniformly in \(Q\).

The first- and second-derivative bounds of the analytic remainders in the two-coordinate theorem are therefore uniform over the late \(j\) slices, using the common disks, and the even-parity estimates hold separately on every one of those actual slices by its genuine reflection. The coefficients of the leading derivative lower bounds are also bounded away from zero on both compact charts since \(b_j\) stays in a fixed compact subinterval of \((0,\infty)\). The genuine marked cap construction and its normalized Schläfli function then give the same threshold and error constants for all sufficiently late \(j\), as asserted. ∎
