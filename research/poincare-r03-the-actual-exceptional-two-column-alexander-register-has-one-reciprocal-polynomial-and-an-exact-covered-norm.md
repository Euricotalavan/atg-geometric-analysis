# The actual exceptional two-column Alexander register has one reciprocal polynomial and an exact covered norm

Keep the supplied actual odd exceptional \(P(p,p-1)\), \(p\ge3\), with its true charge-one genus-two opposite \(H\), old four-holed interface injected, and integral homology sphere original. Let \(K=R_\rho\) be the actual old restoring knot and let \(\widehat K\) be the lifted inverse core of its genuine alternate \(\pm p\) surgery in the meridian-defined \(p\)-fold cover. The actual upstairs ambient manifold is \(\#_p X_H\), where \(X_H\) is the labelled opposite integral homology sphere, with no L-space or standard-sphere assumption. In the following formulas \(t\) and \(y\) denote the actual downstairs and upstairs meridional deck variables, with \(y=t^p\) under restriction of scalars.

There is one integral Laurent polynomial \(G\), \(G(1)=1\), from the actual cap derivative in the [two-column register](poincare-r03-the-actual-exceptional-unit-restoring-exterior-has-a-two-column-alexander-register.md), multiplied by an explicit Laurent monomial, such that the symmetric normalized Alexander polynomials are exactly
\[
\begin{aligned}
 \Delta_K(t)&=t^{-(p+1)/2}
   \frac{t^2G(t^p)+t^pG(t^{-p})}{1+t},\\
 \Delta_{\widehat K}(y)&=y^{-(p+1)/2}
   \frac{y^2G(y)^p+y^pG(y^{-1})^p}{1+y}.
\end{aligned}
\]
In particular their Alexander genera agree; writing the common value as \(g_A\) and the top coefficients as \(a,\widehat a\), one has
\[
 g_A\equiv (1-p)/2\;\text{or}\;-(p+3)/2\pmod p,\qquad
 \widehat a=a^p,\qquad
 \Delta_{\widehat K}(-1)=G(-1)^{p-1}\Delta_K(-1).
\]
The actual signed linking restriction limits these unit charts to \(p=3,5\), giving residue sets \(\{0,2\}\bmod3\) and \(\{1,3\}\bmod5\), respectively. For fibred knots the Alexander genus is the actual page genus. The calculation does not infer fibredness, recognize \(X_H\), or impose any L-space hypothesis.

## 1. Reciprocity selects the unique common cap-derivative shift

Use the real two-column based presentation with determinant
\[
 D(t)=(t-1)g(t^p)+P_p(t)f(t^p),\qquad
 P_p(t)=\frac{1+t^p}{1+t},\qquad f(1)=g(1)=1 .
\]
In the decomposition of \(\mathbb Z[t^{\pm1}]\) over \(\mathbb Z[y^{\pm1}]\), multiplication by \(1+t\) gives
\[
 K_0(t)=(1+t)D(t)=t^2g(y)+h(y),\qquad h(y)=(1+y)f(y)-g(y).
\]
Both Laurent polynomials \(g,h\) have value one at \(1\), so both indicated residue classes occur. By knot Alexander reciprocity and positive normalization, \(\Delta_K(t)=t^\ell D(t)=\Delta_K(t^{-1})\) for some integer \(\ell\); hence
\[
 K_0(t)=t^{1-2\ell}K_0(t^{-1}).
\]
Reflection of the residue set \(\{0,2\}\bmod p\) must exchange its two elements: fixing them both would give \(1-2\ell\equiv0\equiv4\bmod p\), impossible for odd \(p\ge3\). Consequently \(1-2\ell=2+ps\) for an odd integer \(s\), and comparison in the actual \(0,2\) residue classes gives
\[
 h(y)=y^s g(y^{-1}),\qquad (1+y)f(y)=g(y)+y^s g(y^{-1}).
\]
Multiply both cap polynomials and the determinant by the same \(y^j\) with \(j=(1-s)/2\). This is an allowed Laurent unit on the presentation; it does not alter the real meridional map, basis orientation, or actual slopes. Now \(G(y)=y^j g(y)\) and the shifted \(h\) is \(yG(y^{-1})\), with reciprocal degree \(p+2\) for the shifted \(K_0\). The normalized \(D\) consequently has the unique shift \(-(p+1)/2\) in this frame. This proves the first formula and \(G(1)=1\). The normalization shift \(j\) is unique for the given based determinant and chosen deck variable. No cap word is reconstructed from the derivative.

## 2. Restrict scalars on the genuine meridional cover and read the extremal terms

The actual four-rim surgery with \(\sigma=\pm p\mu+\lambda\) has the genuine decomposition \(L(p,\pm1)\# X_H\). Its full meridional cyclic cover is \(\#_p X_H\): the cover of its lens factor is the known standard sphere with \(p\) balls removed, and the opposite factor lifts to its \(p\) actual punctured copies. The actual connected cover of the filling solid torus has the primitive meridian above \(\sigma\), whose two boundary lattice coordinates are \((\pm1,1)\) in the lifts of \(p\mu,\lambda\). Its core is \(\widehat K\), \(E(\widehat K)\) is the actual connected \(p\)-fold exterior cover, and its true preferred longitude is the lift of \(\lambda\): the latter has zero abelianization degree and meets the lifted filled meridian once. The meridional abelianization on the upstairs exterior is the old \(\phi/p\) on the covering subgroup, up to the sign of the oriented meridian. The original and upstairs infinite cyclic exteriors are therefore the same topological cover with deck actions \(t\) and \(t^p\), respectively. A reversal of the upstairs meridian is harmless after symmetric normalization. No nontrivial group is replaced by its homology in these identifications.

The true integral order matrix for \(H_1(E_\infty)\) over \(\mathbb Z[t^{\pm1}]\) gives a square order matrix over \(\mathbb Z[y^{\pm1}]\) by restriction with basis \(1,t,\ldots,t^{p-1}\), \(t^p=y\). This is still a presentation of the same module with its genuine upstairs deck action. The matrix determinant in the smaller ring is the norm of the original determinant: after extending to \(\mathbb C(t)\) the scalar algebra splits into the \(p\) evaluations \(t\mapsto\zeta^it\), \(\zeta^p=1\), and their block determinants multiply. This identity also holds in the integral Laurent ring since that ring embeds in the field. The common monomial adjustment of §1 corresponds under the norm only to an allowed unit; account for it using the already normalized downstairs polynomial. The norm of its shift \(t^{-(p+1)/2}\) is \(y^{-(p+1)/2}\), since \(p\) is odd. The norm of the denominator is \(1+y\). For its numerator the common \(G(y)\) is fixed by these evaluations and the powers \(\zeta^{2i}\) run over all \(p\) values, so the norm is precisely
\[
   y^2G(y)^p+y^pG(y^{-1})^p.
\]
The resulting quotient in the second displayed formula already has value one at \(y=1\) and is symmetric after the displayed shift (its numerator has reciprocal degree \(p+2\)). This fixes the exact sign and power, not just the order ideal.

Let \(L,U\) be the least and greatest exponents of \(G\). In both numerators the candidate highest exponents are the **same two numbers**, \(2+pU\) and \(p(1-L)\). These are incongruent modulo \(p\), even when intermediate terms of \(G(y)^p\) are present. Thus neither highest coefficient cancels; the same winning term has coefficient raised to the \(p\)-th power upstairs. Dividing by \(1+t\) or \(1+y\) lowers the highest exponent by one, and the same normalizing shift applies. Hence
\[
 g_A=\max\{2+pU,\ p(1-L)\}-(p+3)/2 .
\]
This verifies the congruence and leading coefficient identities. Finally both numerators vanish at \(-1\). The downstairs derivative there is
\((p-2)G(-1)+2pG'(-1)\), and the upstairs derivative is \(G(-1)^{p-1}\) times that expression. Dividing by the linear denominators and using the common normalizing shift proves the last identity. Since \(G(-1)\equiv G(1)=1\pmod2\), its factor is nonzero and odd. Equivalently, the orders of the first homologies of the actual twofold cyclic branched covers along \(K\) and \(\widehat K\) differ by the multiplicative factor \(|G(-1)|^{p-1}\), by the same cellular norm computation evaluated at the two square roots of unity (the \(+1\) factor is one). This is an actual marked covering statement, not an equality asserted for arbitrary alternate fillings.