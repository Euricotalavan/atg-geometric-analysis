# R169: shift-invariant interior microscopic shell for the normalized leading equations

The centered-shell exclusion transfers to an arbitrary compactly interior drifting center, still in the normalized leading \(b^2\)-coefficient model. Suppose \(a\to\infty\), \(s=a^{-1/2}\), \(x_i=x_*+sX_i\), \(Y_i=1+s^2y_i\) with \(X_i,y_i\) bounded and \(\xi=x_*/a\) lying in a compact subinterval of \((-1,1)\). The incidence is balanced, anchors avoid the possible omission, and the exterior signs agree after subselection by the interior-collapse theorem. Then the shifted microscopic shell likewise cannot contain a normalized-leading 27 sequence. No extension to arbitrary relative width, endpoint ratios, or literal positive \(b\) is implied.

Put \(\kappa=(1-\xi^2)^{-1}\), \(L=a(\ell+\nu x_*-1)\), \(\lambda=a\nu\), \(H_i=a h_i\), and \(G=\sqrt\kappa(X_i-X_j)\), \(\tau=\lambda/\sqrt\kappa\), \(c_\xi=\xi\sqrt\kappa\). For a pair,
\[
 D=H_i-H_j,\quad y_i-y_j=D+s\tau G,\quad
 S=|D|\ \text{within},\qquad S=H_i+H_j\ \text{across}.
\]
The exact squared height row in normalized \(s^{-4}\) units is \(S^2+2s\tau GD+s^2\tau^2G^2\).

The basic Fermi coefficient formulas give
\[
 \frac{R_{ij}}{s^4}
 =G^2-2s c_\xi G(y_i-y_j)
 +s^2\left[\kappa(y_i-y_j)^2+
    (y_i+y_j-(1+\xi^2)\kappa)G^2-\frac{G^4}{12\kappa}\right]
 +O(s^3)\bigl(G^2+(y_i-y_j)^2\bigr).
\tag{1}
\]
The relative remainder denotes a smooth combination of products of coordinate differences of degree two; its coefficient functions have uniform fixed-order derivatives on compact interior boxes. To verify (1), use \(\xi_i=\xi+s^3X_i\) and \(\alpha_i^2=s^2/(1-\xi_i^2)\) up to exponentially small relative errors (with all fixed-order derivatives bounded). Then
\[
 u_i=-\tfrac12s^2\xi\kappa-s^4\xi\kappa y_i
     -\tfrac12s^5(1+\xi^2)\kappa^2X_i+O(s^6),\qquad
 w_i=\sigma s\sqrt\kappa(1+s^2y_i)+\sigma s^4\xi\kappa^{3/2}X_i+O(s^6).
\]
Insert their **differences** into \(2g\Delta u+X(g)(\Delta w)^2+2w_iw_jg\tanh(g/2)\), \(g=sG/\sqrt\kappa\), rather than dividing separate unreduced scalar errors by a gap. Smooth secants give the stated relative bound and its regularity, including along a vanishing gap.

Let \(m=\tau+c_\xi\). Add the **same** expression \(2s c_\xi GD+s^2(m^2-\tau^2)G^2\) to both exact sides of a wired equality. This is a formal equation-preserving normalization, not a new metric. It changes the exact book right side to
\[
 S^2+2s m GD+s^2m^2G^2,
\]
and gives the transformed profile
\[
 R^\#=G^2+s^2\left[\kappa D^2+(y_i+y_j-\kappa)G^2-\frac{G^4}{12\kappa}\right]
       +O(s^3)(G^2+D^2).
\tag{2}
\]
Here the absorbing identities are \((1+\xi^2)\kappa-c_\xi^2=1+c_\xi^2=\kappa\).

Now divide all lengths/height coordinates \(G,H,D,S,y,L\) by the positive \(\kappa\) and divide both squared equations by \(\kappa^2\). Use small parameter \(\widehat s=s\sqrt\kappa\) and tilt \(\widehat\lambda=m/\sqrt\kappa=\xi+(1-\xi^2)\lambda\). The exact book equation becomes
\[
 \overline S^2+2\widehat s\,\widehat\lambda\,\overline G\,\overline D
                  +\widehat s^2\widehat\lambda^2\,\overline G^2 .
\]
The profile in (2) becomes exactly the **centered normal form through order \(\widehat s^2\)**:
\[
 \overline G^2+\widehat s^2\left[
 \overline D^2+(\overline y_i+\overline y_j-1)\overline G^2-\overline G^4/12
 \right]+O(\widehat s^3)(\overline G^2+\overline D^2).
\tag{3}
\]
For using the centered notation inside the correction one can replace \(\overline y\) by \(\overline H+\overline L+\widehat s\,\widehat\lambda\,\overline X\), where \(\overline X=X/\sqrt\kappa\), and replace \(\overline D^2\) by the square of its \(y\)-difference. Both changes are absorbed in the indicated relative order-three remainder.

All ingredients of the centered proof are stable under precisely this replacement: the zeroth real-line roster comes from the relative degree-two term; the two-level and cubic gates use only (3)'s quadratic-in-\(\widehat s\) correction and **exact** book-side cancellations; and each zero-cross graph uses a relative implicit equation on a nonzero source gap or, at vanishing source gap, smoothly divided by \(S^2\). The member of the root family at \(S=0\) remains its **exact** local quadratic with constant-sign second direction derivative. The centered proof uses that exact member and an \(O(\widehat s^3 S^2)\) smooth gap remainder, not a truncated root substituted on a tiny gap. Equation (3) with the relative factorizations in (1) supplies precisely that remainder by subtracting the common \(S=0\) term. The scaled source derivatives of the exact discriminant retain their \(O(\widehat s^3)\) bound because the order-\(\widehat s^2\) diagonal coefficient is absolute-source independent. Thus all the centered proofs, including the smaller-depth closure, apply to this transformed equation. The bookkeeping transformation also preserves positivity, coordinate coincidences, and the omitted mask.

This is a transfer of the independently stated centered equation obstruction to compactly interior shifted shells; it is not a different finite construction.
