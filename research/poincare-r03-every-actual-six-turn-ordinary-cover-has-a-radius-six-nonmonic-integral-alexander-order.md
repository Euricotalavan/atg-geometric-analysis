# Every actual six-turn ordinary cover has a radius-six nonmonic integral Alexander order

Keep the genuine six-turn native exterior \(E_j\), \(j\ne0\), and its true connected ordinary degree-\(m\) cyclic cover \(E_{j,m}\), \(m\ge1\), with actual primitive degree \(\phi_m=\phi/m\) on the covered group and genuine lift \((\mu_m,\lambda_m)\mapsto(m\mu,\lambda)\). The integral Alexander module of that degree has a two-block square presentation with the same determinant in both blocks. Writing \(s=t^m\) for its true deck generator and \(f_j(t)=1+6j(t^3+t^{-3}-t^2-t^{-2})\), put
\[
      F_{j,m}(s)=\prod_{\zeta^m=1}f_j(\zeta t)\quad (s=t^m).
\]
This is an integral symmetric Laurent polynomial of radius three. The genuine order of the covered module, with the displayed symmetric sign choice, is \(F_{j,m}(s)^2\), of radius six and both extreme coefficients \((6j)^{2m}\). The actual degree \(\phi_m\) does not fibre. The genuine branch core in the actual meridional cap is integrally nullhomologous and its preferred Seifert genus is at least six in every degree. We do not use a normalized integral-homology-sphere Alexander convention for the covers whose branched caps are only rational homology spheres.

## 1. Exact integral restriction, not a fibre assumption

The true infinite cyclic covering space of the real \(E_{j,m}\) is the same actual space as for \(E_j\): the kernel of the rescaled covered degree is exactly the old kernel. The generator now acts by the true \(m\)-step deck map \(s=t^m\). The [genuine doubled integral module](poincare-r03-the-actual-six-turn-native-branch-covers-have-an-exact-doubled-integral-homology-register.md) identifies its integral first homology as two copies of \(\Lambda_t/(f_j)\) before restriction, where \(\Lambda_t=\mathbb Z[t,t^{-1}]\). Work over \(\Lambda_s=\mathbb Z[s,s^{-1}]\). The old Laurent ring is free of rank \(m\) over this new ring with actual algebraic basis \(1,t,\ldots,t^{m-1}\). Multiplication by \(f_j(t)\) is injective in it, with actual integral cokernel each restricted summand. Its \(m\times m\) determinant is the exact displayed norm: over the splitting field of \(x^m-s\) in characteristic zero the multiplication operator diagonalizes with the \(m\) values \(f_j(\zeta t)\). Since that same determinant was taken integrally, the displayed product belongs to \(\Lambda_s\), no choice of a fractional unit being made. The full square presentation is the direct sum of those two multiplication matrices. This is the determinant order of an actual integral torsion Laurent module.

Inversion of \(t\) permutes the conjugates after using \(f_j(t^{-1})=f_j(t)\), so \(F_{j,m}(s^{-1})=F_{j,m}(s)\). The largest \(t\)-exponent in the product is \(3m\), from the uniquely available leading term of each factor, and its coefficient is
\[
                (6j)^m\left(\prod_{\zeta^m=1}\zeta\right)^3
                =(-1)^{3(m-1)}(6j)^m.
\]
The smallest exponent is its inverse-mate. Thus the two nonzero extreme coefficients persist at \(s^{\pm3}\), and the square has extreme coefficient \((6j)^{2m}>1\) at \(s^{\pm6}\). Multiplication by a Laurent unit over the **integral** base ring cannot make this monic. If the genuine primitive \(\phi_m\) came from a fibration, its true fibre would be connected and orientable, and the actual infinite cyclic cover would be the fibre times \(\mathbb R\). Its integral \(H_1\) would then be the integral homology of that compact orientable surface, free abelian with integral automorphism induced by the real monodromy. Its Laurent module has presentation \(sI-M\) for that integral automorphism \(M\), and the determinant is monic up to Laurent units. This contradicts our exact integral order. There is no claim of any fibred direction unrelated to the marked primitive degree.

## 2. The true preferred genus lower bound also in the rational homology caps

The actual meridional branched cap is a rational homology sphere for every \(m\): the true marked [doubled homology register](poincare-r03-the-actual-six-turn-native-branch-covers-have-an-exact-doubled-integral-homology-register.md) has finite first homology by the old absence of roots of unity of \(f_j\). A genuine Seifert surface of the old knot lifts into the actual ordinary cover, since pushing its loops into a thin product collar gives zero old meridian degree. Its actual single boundary is the true \(\lambda_m\); attach the genuine annulus from that longitude to the core of the actual capped solid torus. This exhibits integral nullhomology of that core in its very recipient.

For any genuine oriented connected spanning surface \(S\) of genus \(g\) for this actual core, cut the marked exterior along \(S\) (trim its old boundary collar). The resulting compact piece \(Y\) is, after rounding the meridional collars, the complement of the actual thickening \(S\times[-1,1]\) in the rational homology sphere: the two real faces are the genuine two copies \(S_{\pm}\) and their boundary collars join in the intervening annulus. It is connected since this thickening has connected boundary. Rational Mayer–Vietoris in the filled manifold gives
\[
     H_1(\partial(S\times[-1,1]);\mathbb Q)
        \cong H_1(S\times[-1,1];\mathbb Q)\oplus H_1(Y;\mathbb Q)
\]
because the actual filled manifold has rational homology of a sphere. The thickening is a handlebody of genus \(2g\), and its boundary a closed genus-\(2g\) surface. Thus each of \(H_1(S;\mathbb Q),H_1(Y;\mathbb Q)\) has dimension \(2g\).

The true cover cut along these surface faces is the \(\phi_m\) infinite cyclic cover: signed intersection with the actual spanning surface equals one on the genuine \(\mu_m\), and it is the same character because the rational first homology of the exterior has rank one (the actual meridional cap kills its meridian and leaves rational \(H_1=0\)). In that true cut-and-stack space the ordinary rational Mayer–Vietoris module sequence reads
\[
 \mathbb Q[s^{\pm1}]^{2g}\xrightarrow{\,s i_+-i_-\,}
 \mathbb Q[s^{\pm1}]^{2g}\longrightarrow H_1(\widetilde E_{j,m};\mathbb Q)
 \longrightarrow\mathbb Q[s^{\pm1}]\xrightarrow{\,s-1\,}\mathbb Q[s^{\pm1}].
\]
The last map is injective; the two inclusion matrices of the true boundary faces are constant in \(s\). The rational Laurent order of the middle module is therefore the determinant of the first map up to a rational Laurent unit, and has span at most \(2g\). Its exact span is twelve from §1, since rationalization preserves the displayed nonzero extremes. Hence \(g\ge6\) for every actual such surface. This last argument does not assume that integral first homology of the covered exterior is cyclic, or that its rational-homology-sphere core has an integral-homology-sphere normalization. ∎
