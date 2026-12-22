# R169 bridge to literal shrinking transverse scale

The shifted-shell equation obstruction also applies to genuinely finite balanced book configurations along a sequence with \(a\to\infty\), \(b\to0\), six folded marks \(x_i=x_*+sX_i,\ s=a^{-1/2}\), interior \(x_*/a\) in a compact set, \(X_i,y_i\) bounded with \(Y_i=1+s^2 y_i\), and at least 27 asserted exact wires. This is a scoped asymptotic exclusion, not a general finite no-go. The established literal bounded-\(p=b^2/a\) micro-collapse theorem gives a common Fermi sign along the putative sequence. All anchors, occupancies and omitted-edge hypotheses are those of the shifted normalized-leading proof.

Write \(q=b^2\). The comparison needed is a **relative** Taylor statement:
\[
 \frac{d_H(i,j)^2-g^2}{q}
    = R_{ij}+O(qs^6)\bigl((\Delta X)^2+(\Delta y)^2\bigr),
 \qquad g=x_i-x_j.
\tag{1}
\]
The remainder is a smooth quadratic combination of coordinate differences with the indicated order in its coefficient functions and any fixed finite number of their coordinate derivatives on the compact shifted shell. In particular it does not require a lower bound on \(q\) or on the individual gaps.

## Exact anchor feeds give the relative expansion

Use coarse coordinates \((\xi_i,Y_i)=(x_i/a,Y_i)\). On compact interior positive-height patches the exact log-cosh feeds
\[
 F_\pm=\log\cosh\sqrt{(a\mp x_i)^2+qY_i^2}
            -\log\cosh(a\mp x_i)
\]
satisfy \(F_\pm/q=(\partial_qF_\pm)_{q=0}+O(qs^6)\), with uniform fixed-order coarse-coordinate derivatives. Indeed differentiating the integrand twice in \(q\) costs \(O(a^{-3})=O(s^6)\) (hyperbolic-function derivatives beyond the leading constant have exponentially small tails). The exact Fermi log-feed inverse of the earlier actual macro note then gives
\[
 (t_i-x_i)/q=u_i+O(qs^6),\qquad J_i/q=w_i^2/2+O(qs^6),
 \qquad J_i=\log\cosh v_i ,
\]
in the same coarse derivatives. To justify the precision, write the \(t\)-equation with the integrated derivative of \(H_a\); that derivative is bounded below and differs from 2 only exponentially on the interior patch. Subtract its zero-\(q\) equation before estimating the remainder, so the \(O(qs^6)\) retains its factor \(q\) even when \(q\) is super-exponentially small. The single log-feed formula for \(J\) gives the second estimate in exactly the same way. Here \(u_i,w_i\) are the exact normalized leading coefficients from the preceding notes, not their large-\(a\) approximations.

By inversion of \(\log\cosh\sqrt{z}\) at zero, with derivative \(1/2\), \(v_i/b=w_i+O(qs^3)\), still with fixed-order coarse-coordinate derivatives on the common sign branch: \(w_i^2\asymp s^2\), and the square error is \(O(qs^4)\) after division by \(q\), so rescaling the square root by \(s\) is uniformly smooth. In the shifted shell \(\Delta \xi=s^3\Delta X,\Delta Y=s^2\Delta y\), so taking coordinate differences of the two error functions yields
\[
 T-g=q\Delta u+O(q^2s^8)|\Delta|,\qquad
 \Delta v/b=\Delta w+O(qs^5)|\Delta|,
 \quad |\Delta|=|\Delta X|+|\Delta y|.
\]
Also \(\Delta u=O(s^4)|\Delta|\), \(\Delta w=O(s^3)|\Delta|\). These bounds hold as smooth factorizations by the coordinate differences using integrated derivatives, not merely as scalar pointwise errors.

The exact cosine identity splits as
\[
 \cosh D_H-\cosh g
 =\cosh(\Delta v)-1+\cosh T-\cosh g
   +(e^{J_i+J_j}-1)(\cosh T-1).
\]
After division by \(q\), the first two terms differ from \((\Delta w)^2/2\) and \(\sinh g\,\Delta u\) by \(O(qs^8)|\Delta|^2\): use the factored difference bounds above, \(|g|=O(s)|\Delta|\), and the smooth even cosine remainder. For the last,
\[
 (e^{J_i+J_j}-1)/q=(w_i^2+w_j^2)/2+O(qs^4),
\]
and \(\cosh T-1=O(s^2)|\Delta|^2\), so its error relative to the leading term \((w_i^2+w_j^2)(\cosh g-1)/2\) is \(O(qs^6)|\Delta|^2\). These are again smooth factorizations by coordinate differences, including for derivatives. Finally invert \(z\mapsto\cosh\sqrt z\) with its bounded smooth inverse derivative on the small squared-distance interval. The leading derivative at \(g^2\) is \(S(g)/2\), \(S=\operatorname{sinhc}\). The leading sum just obtained divided by it is
\[
 2g\Delta u+\bigl(g\coth g\bigr)(w_i^2+w_j^2)-2w_iw_j/S(g)=R_{ij}.
\]
The inverse Taylor error is \(O(qs^8)|\Delta|^4\) after division by \(q\), and is smaller than the remainder in (1). This proves (1).

## Exact book-side bookkeeping and transfer

In the shifted chart \(G=\sqrt\kappa\,\Delta X\), \(\tau=\lambda/\sqrt\kappa\), \(\kappa=(1-(x_*/a)^2)^{-1}\), \(H_i=a h_i\). The book-side squared height part after dividing by \(q s^4\) is
\[
 (D+s\tau G)^2+
 \mathbf1_{\rm cross}\,\frac{4H_iH_j}{1+q\nu^2},
 \qquad D=H_i-H_j .
\]
Let \(\chi=\sqrt{1+q\nu^2}\), replace \(H_i'=H_i/\chi\), \(D'=D/\chi\), and subtract the common small expression
\[
 (\chi D'+s\tau G)^2-(D'+s\tau G)^2
\]
from both sides. The right side is now **exactly** the normalized within/cross book grammar with \(H'\) in place of \(H\). The subtraction on the left is a smooth relative \(O(qs^4)\) correction since \(\nu=O(s^2)\). It neither changes positivity nor the exact retained mask.

By (1), the actual profile divided by \(q s^4\) differs from the normalized leading shifted profile by \(O(qs^2)\) times a smooth quadratic difference form. Since \(q\to0\), this is \(o(s^2)\) in its coefficients and fixed-order derivatives. Perform the exact book reparameterization and shifted-shell transformation from the preceding note. The resulting abstract centered profile has the same through-order-\(s^2\) terms and a uniform relative \(o(s^2)\) remainder. The centered proofs tolerate this remainder: the divided-gap implicit coefficients converge with derivatives; subtracting the exact \(S=0\) diagonal root still leaves \(o(s^2)S^2\) in the gap with bounded rescaled derivatives; and the diagonal discriminant's source derivative is \(o(s^2)\), the only relative requirement in the smaller-child comparisons. All absolute within/cross right sides remain exact after the bookkeeping. Hence the shifted centered-shell exclusion applies to the actual finite sequence, proving the stated literal shrinking-\(b\) obstruction.

This proof does not automatically extend to fixed positive \(b\): the additional order-\(s^2\) term in (1) could then contribute to the limiting graph corrections and must be analyzed separately.


## Fixed or varying bounded transverse scale

The literal shell exclusion in fact holds for \(b=O(1)\), not only \(b\to0\). For \(q=b^2=O(1)\), retain the first nonlinear term in the exponential of the preceding cosine calculation. Uniformly in coefficient derivatives on the shifted shell,
\[
 \frac{e^{J_i+J_j}-1}{q}
 =\frac{w_i^2+w_j^2}{2}+\frac{q(w_i^2+w_j^2)^2}{8}+O(qs^6+q^2s^6)
 =\frac{w_i^2+w_j^2}{2}+\frac{q\kappa^2s^4}{2}+O(s^6).
\]
All estimates are continuous at \(q=0\), and no lower bound on \(q\) is used. Since \(\cosh T-1=g^2/2+O(s^4+qs^5)|\Delta|^2\), this sole additional order-\(s^6\) term survives the inverse cosine derivative \(2/S(g)=2+O(g^2)\). The other relative errors discussed above are \(O(s^7)|\Delta|^2\) or smaller. Thus the sharper comparison is
\[
 \frac{D_H^2-g^2}{q}
 = R_{ij}+\frac{q\kappa^2s^6}{2}(\Delta X)^2
       +O(s^7)\bigl((\Delta X)^2+(\Delta y)^2\bigr),
\]
with smooth relative coefficients and uniform fixed-order derivatives for bounded \(q\).

Use the same exact \(\chi\)-book bookkeeping, then the same shifted normalization \(G=\sqrt\kappa\,\Delta X\), \(\bar G=G/\kappa\), \(\widehat s=s\sqrt\kappa\). The new contribution to the transformed profile is precisely \(\widehat s^2(q/2)\bar G^2\). It is absorbed in the centered equation by replacing the bounded common height offset \(\bar L\) by \(\bar L+q/4\), leaving the depth coordinates and every exact book-side equality unchanged. The centered obstruction uses precisely this common offset as a free bounded parameter. All remaining errors are relative \(O(\widehat s^3)\), giving the same shell exclusion for bounded \(b\).

The earlier restriction to \(b\to0\) was only for the unabsorbed comparison (1); this explicit common offset is its bounded-\(b\) replacement. Transverse scales growing without bound are not covered by this calculation.
