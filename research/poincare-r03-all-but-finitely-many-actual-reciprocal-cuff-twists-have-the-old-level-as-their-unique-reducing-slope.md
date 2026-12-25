# All but finitely many actual reciprocal cuff twists have the old level as their unique reducing slope

## 1. Actual scope and finite exception count

Take the actual hyperbolic two-cusp old-knot/cuff exterior \(L=E_Y(w\cup c)\) of the simply connected same-corner proof. Keep its true labelled \(w\) and \(c\) cusps, true old level slope \(f\) on \(T_w\), and true preferred pair \((\mu_c,\lambda_c)\) on \(T_c\). For each integer \(u\), set \(s_u=\mu_c+u\lambda_c\) and \(X_u=L(s_u)\), filling just the \(c\) cusp. The given actual surgery theorem makes \(X_u(f)\) reducible for all \(u\). For all but finitely many \(u\), \(f\) is the **only** reducing slope on the true remaining \(w\) cusp of \(X_u\). In particular this conclusion holds for all sufficiently long reciprocal twists, which are themselves the genuine hyperbolic exteriors of the [long-twist theorem](poincare-r03-the-actual-long-cuff-twists-give-oriented-distinct-hyperbolic-exteriors-with-the-same-four-hit-reducing-surgery.md). No claim about all small twists, or about toroidal or other nonreducing exceptional fillings, is made.

Choose any one pair of **simultaneously disjoint** embedded horocusps in \(L\). Let \(F_w\) be the finite set of unsigned primitive slopes on \(T_w\) of Euclidean length at most \(6\) on this horotorus. It contains \(f\) by the [actual cusp-length estimate](poincare-r03-the-actual-two-cusp-old-knot-and-cuff-have-an-exact-pair-of-pants-cusp-length-bound.md), or by existence of a reducing \(f\) fill with an arbitrarily long \(s_u\). For parameters with \(\ell_c(s_u)>6\), at most \(2(|F_w|-1)\) integers \(u\) can admit any reducing slope other than \(f\). For the subset of these parameters for which \(X_u\) is hyperbolic, one may sharpen this bound to \(2|F_w^{(1)}|\), where
\[
                         F_w^{(1)}=\{r\in F_w:\Delta(r,f)=1\}.
\]
These are numbers of possible exception parameters, not assertions that the exceptions occur.

## 2. True fixed-coordinate irreducibility and reciprocal distances

If \(\ell_c(s_u)>6\) and \(X_u(r)=L(r,s_u)\) is reducible, then \(\ell_w(r)\le6\). Indeed, if both lengths exceeded \(6\) in the **same** chosen disjoint horocusps, [Lackenby, *Word hyperbolic Dehn surgery*, Theorem 3.1, physical p. 2](https://arxiv.org/pdf/math/9808120#page=2) applied to the complete two-cusp interior and both actual attachments would give irreducibility. Thus there is one fixed finite set \(F_w\) of possibilities for \(r\), independent of \(u\); finite follows from discreteness of the Euclidean cusp lattice. The complementary \(c\) condition excludes only finitely many \(u\). More explicitly, in the actual Euclidean \(c\)-lattice write \(v=\mu_c\), \(z=\lambda_c\) for translation vectors, \(a=\|z\|>0\), \(\beta=\langle v,z\rangle/a^2\), and \(h=\operatorname{area}(T_c)/a>0\). Then
\[
                          \ell_c(s_u)^2=a^2(u+\beta)^2+h^2.
\]
Hence the omitted \(\ell_c(s_u)\le6\) parameters are none if \(h>6\), and otherwise precisely the integers in \(|u+\beta|\le\sqrt{36-h^2}/a\).

Fix any actual \(r\ne f\) in \(F_w\). The other filling order produces the actual compact connected orientable \(L(r)\) with exactly the single remaining torus \(T_c\). It is irreducible, with that torus injected, by the [actual unique partial slope theorem](poincare-r03-the-actual-old-level-slope-is-the-only-reducible-or-cuff-compressing-partial-filling.md). Therefore [Gordon–Luecke, *Reducible manifolds and Dehn surgery*, Theorem 1.2, printed p. 385](https://www.sciencedirect.com/science/article/pii/004093839500016X?via%3Dihub) applies to this genuine coordinate slice. Any two distinct slopes giving reducing closed recipients have distance exactly one. On the supplied true reciprocal line,
\[
                       \Delta(s_u,s_v)
                          =|\det((1,u),(1,v))|=|v-u|.
\]
Thus there are at most two integer parameters giving a reducing filling in this fixed \(r\) slice, and if there are two they are consecutive. Summing this count over the finite set \(F_w\setminus\{f\}\) proves the first bound. If \(X_u\) itself is hyperbolic then the same Gordon–Luecke theorem on its actual \(w\) torus, now using the guaranteed reducing \(f\) slope, forces \(\Delta(r,f)=1\). This gives the sharpened count by restricting to \(F_w^{(1)}\).

Finally the [true unique partial slope and recipient description](poincare-r03-the-actual-old-level-slope-is-the-only-reducible-or-cuff-compressing-partial-filling.md) gives \(L(f)=\mathrm{ST}\#L_j\#N\), with the remaining \(c\)-cusp the actual exterior of its local unknot and its true \(\lambda_c\) bounding a disk in that \(\mathrm{ST}\). Filling it along \(s_u\) has distance one from this disk rim for every \(u\). The two genuine solid tori on this factor therefore give the known standard sphere, by elementary genus-one gluing, and the actual \(L_j\#N\) is retained. Both displayed groups of the latter factors are nontrivial in the supplied chart, so the resulting sphere is genuinely reducing. This confirms that the slope surviving the finite exception screen really remains a reducing slope at every parameter.
