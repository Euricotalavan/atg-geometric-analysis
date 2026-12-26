# The actual short meridian of a simply connected residual gives a coupled Heegaard projection budget

**R567 — genuine individual level/cusp constraint, with no large-projection threshold assumption.** Let \(M=H_-\cup_\Sigma H_+\) be a supplied closed oriented nonstandard integral homology sphere having finite fundamental group and only cyclic \(SU(2)\) images (in particular a hypothetical nonstandard simply connected original). Use an actual genus-\(g\) Heegaard splitting, \(g\ge3\), and an actual essential level curve \(\gamma\) such that both \((H_-,\gamma)\) and \((H_+,\gamma)\) are pared acylindrical. There are positive constants \(c_7,c_9\), depending only on \(g\), with the following simultaneous restriction on the actual Feller–Sisto–Viaggi coefficients of \(\gamma\):
\[
 S_\gamma+\frac{d_\gamma^2}{S_\gamma}
 <\frac{900}{131}\left(
          \frac{1}{c_7}+\max\left\{\frac1{c_9},\,\frac{c_9^2}{c_7}\right\}
      \right).
\]
More precisely, \(S_\gamma<900/(131c_7)\), and for the same \(S_\gamma\) one has the disjunction
\[
 d_\gamma<c_9 S_\gamma
 \quad\text{or}\quad
 d_\gamma^2<\frac{900}{131c_9}\,S_\gamma.
\]
No numerical values of the genus-dependent constants are asserted.

## 1. Genuine coefficients and the actual meridian length

Take the actual disk sets \(\mathcal D_-,\mathcal D_+\) of \(\Sigma\), and exactly the projections in [Feller–Sisto–Viaggi, *Effective hyperbolization and length bounds for Heegaard splittings*, main definitions and Theorem 2, physical p. 3](https://arxiv.org/pdf/2408.06998#page=3). Thus \(d_\gamma=d_\gamma(\mathcal D_-,\mathcal D_+)\) is their annular disk-set coefficient, with the genuine annular-cover projection of [Definition 7.2, physical p. 44](https://arxiv.org/pdf/2408.06998#page=44), and
\[
 S_\gamma=1+\sum_{W\in\mathcal Y_\gamma}
                 [[d_W(\mathcal D_-,\mathcal D_+)]]_{K_g}.
\]
Here \(\mathcal Y_\gamma\) consists of their essential nonannular subsurfaces whose boundary contains \(\gamma\), and \([[x]]_{K_g}=x\) for \(x>K_g\), zero otherwise, using their threshold. In particular \(S_\gamma\ge1\), including if every summand is zero. The proof uses neither the annular projection of a substituted pair of rim words nor a zero-denominator convention.

The two real pared-acylindricity hypotheses give the complete finite-volume hyperbolic metric on the actual one-cusp exterior \(X=M\setminus\operatorname{int}N(\gamma)\) by [FSV Theorem 2.6, physical p. 6](https://arxiv.org/pdf/2408.06998#page=6). Its actual old meridian \(\mu\) is the standard meridian used in their length estimates: both are the boundary of an actual transverse normal disk in the removed tube and restore the supplied \(M\). Normalized length \(\widehat L(\mu)=\ell(\mu)/\sqrt{\operatorname{area}(T)}\) is independent of the horotorus section. The [actual one-cusp meridian bound](poincare-r03-every-genuine-hyperbolic-knot-in-a-nonstandard-simply-connected-source-has-a-uniformly-short-normalized-meridian.md) therefore gives \(\widehat L(\mu)^2<900/131\) for this very FSV length: the genuine old cap has finite group, and the genuine maximal cusp area is strictly greater than \(131/25\).

## 2. The coupled register and its genuine central applications

Use the \(c_7>0\) of [FSV Theorem 2.7, physical p. 7](https://arxiv.org/pdf/2408.06998#page=7), which requires the actual pared pair but no lower cutoff on either coefficient and gives \(\widehat L(\mu)^2\ge c_7 S_\gamma\). Use the \(c_9>0\) of [FSV Theorem 2.9, physical p. 8](https://arxiv.org/pdf/2408.06998#page=8), with its actual additional hypothesis \(S_\gamma\le d_\gamma/c_9\). In this second regime it gives
\[
 \frac{d_\gamma^2}{S_\gamma}\le \frac{\widehat L(\mu)^2}{c_9}.
\]
The equality \(d_\gamma=c_9 S_\gamma\) is included here. In the other regime,
\[
 \frac{d_\gamma^2}{S_\gamma}
    <c_9^2 S_\gamma\le \frac{c_9^2}{c_7}\widehat L(\mu)^2.
\]
Adding the bound \(S_\gamma\le\widehat L(\mu)^2/c_7\) and substituting the same strict meridian ceiling proves both claims. If any active nonannular term exists, each such term is individually smaller than \(900/(131c_7)-1\), and the number \(N_\gamma\) of terms above any given \(K_g>0\) satisfies \(N_\gamma K_g<900/(131c_7)-1\) whenever \(N_\gamma>0\). This counts only active subsurfaces incident to the supplied \(\gamma\), not all candidate curves on the level.

In the [actual minimal simply connected residual](poincare-r03-a-genuine-minimal-simply-connected-heegaard-residual-has-bounded-distance-and-forced-one-bank-projection-routing.md), these bounds apply to every actual central curve at distance at least three from each true disk set, since precisely that guard gives the two real pared-acylindricity hypotheses. They apply in particular to the [forced genuine separating genus-one knot when actual Hempel distance is at least seven](poincare-r03-an-actual-heegaard-distance-of-at-least-seven-forces-a-separating-hyperbolic-genus-one-nonfibred-level-knot.md). They do not force any such curve at small Hempel distance, give an explicit numerical cutoff for the projections independently of \(c_7,c_9\), or classify the many possible bounded-coefficient levels. \(\square\)