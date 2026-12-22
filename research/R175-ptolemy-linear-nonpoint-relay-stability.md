# R175. Linear Ptolemy stability across true nonpoint relays

This is a quantitative companion to the exact separated-controller mechanism, **conditional on one actual simultaneous realization** of the typed finite relay labels and their adjacent-row estimates. It does not construct a spectral character by combining separate character choices.

## A four-point inequality

Let \(x,r,p,y\) be actual marks in one Ptolemaic metric (in particular one CAT(0) priced host). Write
\[
 a=d(r,p)>0,\quad b=d(p,y),\quad L=d(x,p),\qquad
 \eta=d(x,r)+a-L,\quad \varepsilon=a+b-d(r,y).
\]
Both defects are nonnegative by the triangle inequality. Then
\[
 0\le L+b-d(x,y)\le \frac{L\varepsilon+b\eta}{a}. \tag{1}
\]
Indeed the Ptolemy order \(x,r,p,y\) gives \(L\,d(r,y)\le d(x,r)b+d(x,y)a\); substitute the defect definitions, expand, and divide by \(a\). The lower bound is the triangle inequality. This uses neither an angle approximation nor a projection to a nearby geodesic, and avoids recycling a square-root loss at every splice. The four-point relation can be an equality for concyclic Euclidean configurations. The CAT(0) implication is the elementary forward part of Foertsch–Lytchak–Schroeder, [Non-positive curvature and the Ptolemy inequality, §2 and Theorem 1.3](https://arxiv.org/pdf/0705.1042#page=3); the converse is not used.

## One loss bound with physical route lengths

Fix a genuine upper route in the intrinsic controller chain. Its last seam point is \(p\), its last arm \(p\to y\) has length \(b\), and its prefix to \(p\) has length \(\Lambda\). On the **preceding pure chart arm** choose an actual intermediate label \(r\), so the final part \(r\to p\) is a pure geodesic arm of length \(a>0\). The earlier piece to \(r\) has intrinsic upper length \(\Lambda-a\). Use all four labels in the same priced host. Suppose
\[
 d(r,p)=a,\quad d(p,y)=b,\quad d(x,r)\le\Lambda-a,\quad
 d(x,p)\ge\Lambda-E,\quad d(r,y)\ge a+b-\epsilon,\quad
 E\ge0,\quad 0\le\epsilon\le a+b.
\]
Then
\[
 0\le\Lambda+b-d(x,y)\le
 \frac{\Lambda}{a}\epsilon+\left(1+\frac{b-\epsilon}{a}\right)E
 \le \frac{\Lambda}{a}\epsilon+\left(1+\frac ba\right)E. \tag{2}
\]
For the first upper-vs-lower sign also use the actual upper path via \(r,p\). For the error bound, the product on the left of Ptolemy is at least \((\Lambda-E)(a+b-\epsilon)\): multiply nonnegative lower bounds if \(\Lambda-E\ge0\); if not, the assertion is automatic. Substitute \(d(x,r)b\le(\Lambda-a)b\), expand and rearrange. If only a very loose \(\epsilon>a+b\) is known, replace it by \(a+b\) using \(d(r,y)\ge0\). A whole last-arm approximation may require separate upper route terms; this formulation deliberately keeps the two displayed pure arm lengths exact.

## Finite routing and cofinal use

For a finite menu of desired wires, choose actual intrinsic minima in the physical compact controller chain. Recursively include the prefix-to-\(p\) target, the intermediate pure relay \(r\), and each actual adjacent \(r,y\) pair as finite witness data. Minimum-path subroutes may be used; otherwise the upper paths are sufficient with the separately certified prefix lower bounds in (2). The recursion strictly decreases the number of seam crossings, so all labels and requested pair constraints are fixed before any selection. In the certified relative construction, admissible pure/relay constraints for an earlier chart retain their prices under later selections. This does not assert that external labels are adjacent-selector inputs, nor that arbitrary tables, unsupported controller minima, or different full prices can be amalgamated.

If each chosen physical prefix and final arm is at most \(B\), all successive physical last-arm lengths \(a\) are at least \(\alpha>0\), and all adjacent losses are at most \(\epsilon\), the loss after \(k\) steps is at most
\[
 \left(1+\frac{B}{\alpha}\right)^k E_0
  +\left[\left(1+\frac{B}{\alpha}\right)^k-1\right]\epsilon.
\]
More finely, keep the factors \(1+b_i/a_i\) and individual errors \((\Lambda_i/a_i)\epsilon_i\). A positive separation between consecutive seams in their common pure chart lets one choose \(r\) as the midpoint of the previous arm with \(\alpha\) at least half that separation. There is no uniform claim if arms can collapse or the number of responding controllers grows without a corresponding local error rate.

One possible source of small \(\epsilon_i\) after a genuine adjacent convex selector is the preceding R174 estimate: if the detected route contact has inward residual at most \(\xi_i\) and the two-leg norm sum has Hessian at least \(\mu_i>0\) on the actual convex controller, the loss from its true minimum is at most \(\xi_i^2/(2\mu_i)\). Thus approximate support errors need not incur iterated square roots when the relevant predeclared adjacent wires and pure arms are real in one host. The geometry, side, and guard requirements for that selector remain separate hypotheses.

For a sequence of actual jointly priced finite cofinal menus on a fixed physical scale and one fixed field, if the resulting propagated mixed loss and the independently checked axial and signed placement errors all tend to zero on each compact target window, the existing finite-to-continuous spectral compactness result applies. This is an explicit allowable local-error budget, not a new origin/axis-copy mechanism or a construction of cofinal menus. If there is no one-price finite selection, (1) cannot even be invoked on mixed-stage distances. No Lean verification is claimed.
