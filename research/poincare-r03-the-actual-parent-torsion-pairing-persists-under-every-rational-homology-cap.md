# The actual parent torsion pairing persists under every rational homology cap

Let \(P\) be any compact connected oriented actual rational homology handlebody with sole genus-\(g\) boundary \(F\). No involution is needed. Use \(G=H_1(P;\mathbb Z)\), \(T=\operatorname{Tor}G\), and \(T_0=T\cap\operatorname{im}(H_1(F;\mathbb Z)\to G)\) as in the [sharp order theorem](poincare-r03-an-actual-rational-ball-parent-has-a-sharp-homology-order-for-each-branch-matching.md#1-the-actual-boundary-lattice-and-its-integral-index). In every actual handlebody cap giving a rational homology sphere \(M\), regard \(T\) as the subgroup of \(D=H_1(M;\mathbb Z)\) injected by the original \(P\).

There is one symmetric pairing on this actual \(T\) that is the restriction of every such oriented closed torsion linking pairing. Its radical is exactly \(T_0\); in particular it gives a fixed nonsingular pairing on \(T/T_0\). In each filled \(D\), orthogonal reduction at \(T_0\) contains that fixed pairing as a genuine summand:
\[
             T_0^\perp/T_0=(T/T_0)\ \perp\ E_M,\qquad
             |E_M|=\frac{|D|}{|T|\,|T_0|}.
\]
At the unrestricted minimum \(|D|=|T|\,|T_0|\), this says \(T=T_0^\perp\) inside the actual filled group. In the supplied ball-quotient setting, a minimum fill for a prescribed matching has \(|E_M|=2^s\) with the same actual \(s\) as the [matching theorem](poincare-r03-an-actual-rational-ball-parent-has-a-sharp-homology-order-for-each-branch-matching.md); this does not assert that its excess pairing is determined by \(s\), or that arbitrary extensions are realizable.

## 1. The exact relative torsion form of the unchanged parent

Write \(j:G\to H_1(P,F;\mathbb Z)\) for the genuine relative map; \(\ker j=\operatorname{im}(H_1(F)\to G)\). The group on the right is finite by the same exact boundary calculation, and Poincaré–Lefschetz duality identifies it with the torsion \(H^2(P;\mathbb Z)\). Define the relative linking pairing of \(x\in T\) and \(y\in H_1(P,F;\mathbb Z)\) as \((C\cdot Y)/n\bmod\mathbb Z\) where \(X\) represents \(x\), \(\partial C=nX\) in \(P\), and \(Y\) is a relative cycle representing \(y\). Take the actual absolute chain and its rim away from \(F\) by an inward collar push; the relative cycle can be transverse to it. Use the convention that the oriented intersection of the 2-chain followed by the 1-cycle determines the ambient sign.

This pairing is perfect. For the exact check, let an integral cochain \(\alpha\) representing \(\operatorname{PD}(y)\) evaluate an absolute 2-chain by its signed intersection with the relative cycle \(Y\) (use transverse dual cells, or the same PL collar). Choose a rational 1-cochain \(\beta\) with \(\delta\beta=\alpha\), since \(\alpha\) is torsion in cohomology. Then
\[
               (C\cdot Y)/n=\alpha(C)/n=\beta(X).
\]
Thus evaluation is that of the \(\mathbb Q/\mathbb Z\)-character \([\beta\bmod\mathbb Z]\) whose Bockstein is \(\operatorname{PD}(y)\). This also proves well-definedness with the stated sign: two preimages differ by a rational cohomology class, which vanishes on torsion modulo \(\mathbb Z\). Explicitly \(H^1(P;\mathbb Q/\mathbb Z)=\operatorname{Hom}(G,\mathbb Q/\mathbb Z)\); restriction to \(T\) is onto, and the only characters vanishing on \(T\) come from \(\operatorname{Hom}(G,\mathbb Q)\) because \(G/T\) is free. The Bockstein exact sequence therefore identifies torsion \(H^2(P;\mathbb Z)\) with the full character group \(T^\vee\), as claimed.

For \(x,z\in T\), the actual cycles and rational bounding chain may all be kept in the interior of \(P\) inside \(M\). Their oriented intersection computes
\[
                    \lambda_M(x,z)= b_P(x,j z),
\]
where \(b_P\) denotes the just-defined relative form. This proves cap-independence in the original marked orientation and identifies the radical on the second entry as \(\ker(j|_T)=T_0\). An ordinary rational homology cap always exists for this \(P\): choose any integral Lagrangian complement to the primitive boundary kernel \(K\), realize it by a genuine handlebody marking using the symplectic action of the surface mapping class group, and apply the determinant calculation in the cited §1. Symmetry of the actual closed linking form gives the same radical on the first entry, so the induced pairing on \(T/T_0\) is nonsingular.

## 2. Read the exact excess in the actual closed form

The closed linking pairing is nonsingular by the same Poincaré-duality and Bockstein argument in the closed \(M\). Hence for any subgroup \(U\subset D\), \(|U^\perp|=|D|/|U|\) and \((U^\perp)^\perp=U\): restrict the perfect pairing to characters on \(U\), which all extend to \(D\) since \(\mathbb Q/\mathbb Z\) is divisible. The actual \(T_0\) is isotropic and orthogonal to \(T\); its reduction \(T_0^\perp/T_0\) thus has nonsingular form and contains the already nonsingular marked \(T/T_0\). A nondegenerate subgroup of a finite nonsingular form splits orthogonally: for a given element subtract the unique element of the subgroup with the same restricted character. This gives the claimed \(E_M\) and its order by the preceding count. If the order is minimal, \(T_0^\perp\) has order \(|T|\), and since it contains \(T\) the two subgroups are equal. The sharper ball-matching order then supplies \(|E_M|=2^s\) for its actual minimal cap, without any claim about the isometry type of this separate excess form.