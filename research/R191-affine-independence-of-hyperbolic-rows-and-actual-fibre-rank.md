# Affine independence of hyperbolic anchor rows and the exact fibre rank limit

**Metric lemma.** In curvature \(-1\) \(\mathbb H^d\) with \(d\ge2\), let \(A_1,\ldots,A_n\) be distinct actual anchors, with any finite \(n\). The functions \(X\mapsto d(X,A_i)^2\) are affinely independent on every nonempty ambient open set: no nontrivial linear combination of them is constant there.

**Relative-source corollary.** In one actual product-of-point-wedge attachment \((B\vee B')\times_2 E\), retain \(n\) fixed old anchors at arbitrary genuine coordinates \(A_i^{\mathrm{old}}=(x_i,u_i)\) in \(B\times E\). Let \(q\) be the affine dimension of their actual factor coordinates \(u_i\) in the shared Hilbert factor \(E\). If \(n>q+2\), their exact target hyperbolic anchor rows cannot all be realized for an ambient open set of new target sites through that one actual fresh page, even if each proposed target site may be placed independently. If the old anchors have the same transverse distance to the seam, the stronger necessary bound is \(n\le q+1\). These are restrictions on the declared metric source, not on general compatible prices or on particular finite rosters. They generalize the [four collinear-anchor fibre obstruction](R191-four-fixed-collinear-anchors-no-open-ambient-fibre-roster.md).

## 1. Isolating a branch point for each actual anchor

The Lorentz cosine of hyperbolic distance is jointly real analytic, and \(F(z)=(\operatorname{arcosh}z)^2\) is real analytic for \(z\ge1\) including 1 (locally invert \(\cosh\sqrt u\) at \(u=0\)). Thus any affine relation among the squared distances on a nonempty open set holds on all \(\mathbb H^d\) by the real-analytic identity theorem.

Choose an origin o distinct from the anchors and write their future unit hyperboloid coordinates \(A_i=(c_i,x_i)\) in this frame, with \(x_i\in\mathbb R^d\). Choose a unit direction \(v\) so its complete geodesic through o contains none of the anchors and \(v\cdot(x_i-x_j)\ne0\) whenever \(c_i=c_j\) for distinct i,j. This is possible by avoiding finitely many directions and proper great subspheres; \(d\ge2\) and each \(x_i\ne0\). Along the actual line \(X(t)=(\cosh t,\sinh t\,v)\), put
\[
 a_i=c_i-v\cdot x_i,\qquad b_i=c_i+v\cdot x_i,\qquad T=e^t.
\]
Then \(a_i,b_i>0\), the ordered pairs \((a_i,b_i)\) are pairwise distinct, and \(a_i b_i=1+\|x_i-(v\cdot x_i)v\|^2>1\). The actual cosines are the rational functions
\[
             z_i(T)=\frac{a_i T+b_i/T}{2}\qquad(T>0).
\]
In the complex \(T\)-plane, the two preimages of \(-1\) are the simple nonreal conjugate roots of \(a_i T^2+2T+b_i=0\), with negative real part. If \(i\ne j\) had a common one, they would share both conjugate roots, and the two quadratics would be proportional; their common linear coefficient 2 then forces the same pair \((a_i,b_i)\), impossible. The preimages of \(+1\) solve \(a_j T^2-2T+b_j=0\), with positive real part, so none is a \(-1\) preimage of any list member.

Suppose \(\sum_i c_i' F(z_i(T))=K\) for all real \(T>0\). Fix any index i and a root \(T_0\) of its \(-1\) equation. Choose a path from a positive real point into a punctured neighborhood of \(T_0\) that avoids \(T=0\) and all finitely many \(\pm1\) preimages. All inverse cosh branches continue along that path: take the continued square root of \(z_j^2-1\) and then a continued logarithm of \(z_j+\sqrt{z_j^2-1}\), which is nonzero since its product with \(z_j-\sqrt{z_j^2-1}\) is 1. The relation continues as an identity of the continued germs. For every \(j\ne i\), the continued germ is holomorphic in a neighborhood of \(T_0\) because \(z_j(T_0)\notin\{-1,1\}\).

For i, any continued inverse cosh branch that approaches the preimage of \(-1\) has finite limiting value \(w_0=(2k+1)\pi i\), by the logarithm expression. Writing \(w=w_0+\eta\) gives \(\cosh w=-1-\eta^2/2+O(\eta^4)\). Since \(z_i(T)+1\) has a simple zero at \(T_0\), the inverse acquires a nonzero term proportional to \((T-T_0)^{1/2}\) in a slit neighborhood. Its square still has a nonzero such term, because \(w_0\ne0\). This cannot be canceled by the other holomorphic germs or a constant. Hence \(c_i'=0\). Every index has its own such root, so all coefficients vanish. This proves the claimed affine independence without choosing any special arrangement of the original hyperbolic anchors.

## 2. The actual one-fibre row rank

Put \(b_i=d_B(x_i,b_0)\), where the common fibre is \(\{b_0\}\times E\) in the actual old chart. A fresh point has transverse distance \(h\) to its actual attachment point and factor coordinate \(u\). Write \(u_i=u_1+w_i\) where all \(w_i\) lie in a q-dimensional linear subspace \(S\subset E\). Its exact squared mixed row to old anchor i is
\[
 \begin{split}
 (b_i+h)^2+\|u-u_i\|^2
 &= b_i^2+\|w_i\|^2
   +(h^2+\|u-u_1\|^2)
   +2b_i h-2\langle w_i,\operatorname{pr}_S(u-u_1)\rangle .
 \end{split}
\]
Thus the row vector in \(\mathbb R^n\) always belongs to a fixed affine space with directions the constant vector, the vector \((b_i)\), and the image of the q-dimensional linear map \(S\to\mathbb R^n\) given by its pairings with the \(w_i\). Its dimension is at most \(q+2\), or \(q+1\) when the \(b_i\) are all equal. If the proposed target tips range over an ambient open set, the n true squared anchor functions cannot have any such nontrivial relation by §1. This proves the corollary.

In particular three old anchors lying in the native base slice (same factor coordinate) cannot support an open set through this source, even if not collinear. Four old anchors representing collinear target sites must themselves lie on an actual old geodesic by CAT(0) equality, so their E-coordinates have affine rank at most one and are also obstructed. The [relative open constructions with two or three actual tilted anchors](R191-relative-open-h3-rosters-with-fixed-tilted-old-anchors.md) and the [relative H⁴ construction with many affinely independent old factor coordinates](R191-relative-arbitrary-finite-perpendicular-circle-rosters-in-h4.md) meet these bounds in their respective cases. This theorem does not ask a continuous choice of fresh representatives, does not assume anything about the spectrum beyond the stated exact source metric, and implies no global limitation on arbitrary relative pricing architectures.

**Review status.** Independent analytic proof passed for generic axis choice, branch isolation, nonzero square-root term after squaring, and the actual affine rank bound. Not Lean-formalized.
