# The actual K-wall of the unpushed opposite seed has Alexander coefficient minus two

In the exact **unpushed** standard opposite reference \(A_0\cup B\) of the [repaired marked raw chart](poincare-r03-the-actual-raw-standard-opposite-one-cusp-has-five-explicit-relators-and-marked-slope-words.md), take the true long-return wall \(K=w d^{-1}\) of its moving-scar annulus. Its actual knot exterior has normalized Alexander polynomial
\[
                    \Delta_K(T)=5-2(T+T^{-1}),\qquad a_2(K)=-2.
\]
This is a genuine drill of the \(K\)-wall before either the scar push or the distance-three correction, not a statement about the old first-middle drilled knot, the other wall, or any surgery framing. The cap recognition of the unpushed original is not needed for this calculation.

## 1. Cut the actual long wall and then restore the old cuff collar

Use the actual overlap \(S\) obtained by cutting on the old \(c_1\) annulus, as in the repaired raw computation. The genuine moving-scar strip is a pair of pants \(P\) in \(S\); its two other boundaries are the actual short and long walls \(u,K\), and its original cuff lip is \(d\). The real negative proper return cuts \(F_2\) into a pair of pants: in the marked negative handle square the short wall has the \(u\) closure, and the long wall has \(w c^{-1}\) with \(c\) the true second cuff. When the positive access slit is opened, the true once-holed \(G_1\) handle region stays outside the strip. In the long return the physical replacement is \(w c^{-1}=K E_1\), where \(E_1=X_1^{-1}H_1^{-1}X_1H_1\) is that real handle boundary. Thus the actual outside \(Y\) is the negative cut pair of pants boundary-joined to this \(G_1\) along the long-return edge: the two handle generators are \(H_1,X_1\), and the two independent pants generators can be taken to be \(u,K\). In detail the old long-return generator \(w c^{-1}\) in that pants free basis is changed to \(K=(w c^{-1})E_1^{-1}\), a Nielsen change after adjoining the handle pair. The third boundary of \(Y\) is the known true stationary lip
\[
                           d_2=u^{-1}K E_1 .
\]
This is the actual cut-and-sew of the marked handle square and positive slit in the raw chart, not a surface inferred from a relator.

There are two attachments from \(P\) to \(Y\), along \(K\) and \(u\). Before cutting \(K\) take the \(K\)-attachment as tree access to \(P\), exactly the actual entering \(K\)-side in the raw scar proof. The real \(X_2\) crosses the negative diagonal once: on the stationary cut handle square its transverse vertical handle arc has one diagonal crossing and its joint access misses the rest of the strip. It gives the oriented stable traverse from the \(K\)-access to the \(u\)-exit. This is also the source of the two rooted words \(w=X_2uX_2^{-1}\) and \(w=K d\) in that chart. When cutting the actual \(K\) seam, the new tree access to \(P\) instead goes through \(u\). In this access the two genuine old \(P\)-boundary words are \(K'=X_2^{-1}KX_2\) and \(d'=X_2^{-1}dX_2\), with the literal pants relation \(u=K'd'\). This reads the new cut lip \(K'\) separately from the retained \(Y\)-lip \(K\).

Now reattach the *real old* \(c_1\) collar. Write \(\kappa=\sigma_+\alpha_\Sigma^{-1}\sigma_-^{-1}\) in the uncut level, with its true radial level path from the negative lip to the positive lip. The actual radial point is off both bank disk traces, so the radial level path can replace the corresponding near or far semicircle in their bank words. Thus \(i_{A_0}(\kappa)=t\), \(i_B(\kappa)=bSBabAA\); these are the separate unchanged actual lip accesses, not a declaration about powers of the longitude. The old oriented gluing is \(\kappa d\kappa^{-1}=d_2^{-1}\), since the two genuine directed lip boundaries are opposite. In the new tree the extra stable letter is \(z=X_2^{-1}\kappa^{-1}\) (equivalently traverse the restored collar and return at the \(u\)-exit, then invert). Accordingly
\[
                 d'=z d_2^{-1}z^{-1},\qquad K'=u(d')^{-1}.
\]
These equations eliminate the two extra pants words without changing any of the true marks. Therefore the actual surface cut at \(K\) has free basis \((H_1,X_1,u,K,z)\). In particular \(z\) is a genuine reattached-collar loop after the \(K\) cut, not simply an algebraic generator that might cross the removed wall.

## 2. Evaluate the two true banks and the Laurent minor

Use the actual reference \(A_0\) words \(H_1=yx,\ X_1=yxyXY,\ H_2=txyxT,\ X_2=tYXT,\ d=[x,y]^{-1}\), and the true raw \(B\) tuple, with capitals denoting inverses. Substituting \(u=H_2 X_2,\ K=X_2H_2d^{-1},\ z=X_2^{-1}\kappa^{-1}\) gives the genuine five overlap rows:
\[
\begin{array}{c|l|l}
 &i_{A_0}&i_B\\\hline
H_1&yx&aaBAbabABaBA\\
X_1&yxyXY&aaBAbSBabAA\\
u&txyxYXT&babABaaBAbsB\\
K&txTxyXY&basabABaaBAsabABaBaBAbSBabAA\\
z&txyTT&bSABaaBAbsB .
\end{array}
\]
Removing the neighbourhood of the true level wall is a collar indentation in each bank, so their actual free groups are retained. Van Kampen over the now connected cut overlap gives the presentation on \(x,y,t,a,b,s\) identifying these five rows. Its ordinary exponent matrix has rank five and deleting the \(x\)-column gives a unit determinant; its exact primitive homology map is \(\chi=(1,-1,0,0,0,1)\) in the given order. This is the knot-exterior homology in the genuine integral homology-sphere reference; the sign choice of \(\chi\) does not affect the normalized symmetric polynomial.

For completeness, evaluate the ordinary Fox row for each \(i_{A_0}(v)i_B(v)^{-1}\) explicitly in \(\mathbb Z[T,T^{-1}]\) under \(\chi\). In a positive occurrence of a generator with preceding exponent \(p\) insert \(T^p\) in its column, and in a negative occurrence insert \(-T^{p-\chi(g)}\). The five rows are
\[
\begin{pmatrix}
T^{-1}&1&0&-1&1&0\\
T^{-1}-T^{-2}&2-T^{-1}&0&T^{-1}-1&0&T^{-1}\\
2-T&T-T^2&1-T&-1&T-1&-1\\
T&T^2-T&1-T&-T^2-1&T^2+T-1&-1\\
1&T&-1&0&T^{-1}&0
\end{pmatrix}.
\]
The column for \(x\) in the infinite-cyclic cover's \(\partial_1\) is \(T-1\); all other columns are multiples of it. Projection deleting the \(x\)-coordinate therefore identifies \(\ker \partial_1\) with a free rank-five Laurent module (one can recover that coordinate uniquely by the exact Laurent ratios). The resulting \(5\times5\) Fox minor presents the actual first homology of that cover, and its determinant is \((T-2)(2T-1)/T\). Negating to normalize at \(T=1\) gives exactly \(5-2(T+T^{-1})\). Both the finite presentation and this cover calculation are on the true \(K\)-wall drill; a later framing choice or change of original has not been assumed.