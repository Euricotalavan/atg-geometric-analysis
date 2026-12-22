# Cubic shallow-page constraints in exact small hyperbolic books

This note concerns curvature \(-1\) H² tables with diameter \(D\to0\). It refines the [quadratic small-diameter parity theorem](R191-small-diameter-four-double-two-shallow-pages.md). All assertions are conditional: they do not exclude small-diameter eight-point configurations with additional longitudinal/height degeneracies.

## 1. One high mark and two regular shallow double pages

Fix \(\kappa,K>0\). Suppose an exact table has two double pages \(A,B\) whose four book heights are at most \(KD^2\), and each of those pages has longitude separation at least \(\kappa D\). Suppose one mark in a third page has height at least \(\kappa D\). There is \(C=C(\kappa,K)\) such that at least one of \(A,B\) has **both** heights at most \(CD^3\), for sufficiently small \(D\). This supplements the no-width cubic result when two pages carry genuinely high marks.

Anchor on the two marks of \(A\), orient the anchor line toward increasing spine longitude, and denote by \(\ell_A(x)\) the actual affine height on its supporting line in the unfolded positive page. Its slope \(s_A=O_{\kappa,K}(D)\), and \(\ell_A(x)=O_{\kappa,K}(D^2)\) throughout the longitude range of the table, which has length at most \(D\). In particular, for any exterior point \(R\) its signed raw transverse coordinate relative to the anchor line is
\[
 y_R=-\frac{h_R+\ell_A(x_R)}{\sqrt{1+s_A^2}} .
 \tag{1}
\]
Let \(P\) be the high point and \(Q\) either mark of \(B\). The anchored parity proof gives Euclidean log-tangent error \(O(D^3)\) per point relative to the raw coordinates with the chosen sign. The polar metric comparison gives H² distance equal to tangent Euclidean distance plus \(O(D^3)\), so both squared errors are \(O(D^4)\). If \(P,Q\) have the same reflection sign, the raw folded length matches their squared H² distance up to \(O(D^4)\), hence \(4h_Ph_Q=O(D^4)\) and \(h_Q=O_\kappa(D^3)\). If opposite, the raw squared distance increases by \(4y_Py_Q\) when flipping one sign, and
\[
 4h_Ph_Q=4 y_Py_Q+O(D^4)
        =4h_Ph_Q+4h_P\ell_A(x_Q)+O_{\kappa,K}(D^4),
\]
using (1), \(h_Q,\ell_A=O(D^2)\), and \(s_A=O(D)\). Thus \(\ell_A(x_Q)=O_{\kappa,K}(D^3)\). In summary each \(Q\) satisfies
\[
 h_Q=O_{\kappa,K}(D^3)\quad\text{or}\quad |\ell_A(x_Q)|=O_{\kappa,K}(D^3).
 \tag{2}
\]
The same is true with \(A,B\) interchanged. The estimates do not assume a particular raw sign, and a zero raw transverse coordinate is compatible with either convention.

If the conclusion failed, take a sequence for which both pages' individual maximum heights divided by \(D^3\) tend to infinity. If both marks of \(B\) exceeded the uniform threshold in the first alternative (2), then \(\ell_A\) would be \(O(D^3)\) at their two stations at distance at least \(\kappa D\). Affine interpolation or extrapolation over the bounded longitude range would give both anchor heights \(O_{\kappa,K}(D^3)\), contradiction. Similarly for the other page. Thus each page has a low mark of height \(O(D^3)\) and a high-of-this-page mark of height \(\gg D^3\).

The longitude of the latter mark in \(B\) differs by \(o(D)\) from the longitude of the low mark in \(A\): at both these longitudes \(\ell_A\) has value \(O(D^3)\), while its slope in absolute value is \(\gg D^2\), by the actual anchor height difference and span at most \(D\). Likewise interchange pages. In the true unfolding with \(A\) positive, the larger-depth \(B\) mark lies strictly below the support of \(A\) because its reflected height is \(-h_Q\ll-D^3\) while \(\ell_A(x_Q)=O(D^3)\). The lower-depth \(B\) mark lies near the larger-depth \(A\) station, where \(\ell_A\) is \(h_{A,\max}(1+o(1))>0\), and is also strictly below that support. By symmetry both \(A\) marks lie strictly above the reflected support of \(B\). Each page segment is thus on a supporting line with both other points strictly on one side, forcing a strict convex unfolded quartet. This is impossible by hyperbolic diagonal comparison. This contradiction proves the uniform cubic bound.


The separately proved terminal two-high constraint is recorded in [the two-high collision theorem](R191-two-high-small-book-cross-page-collision.md).


**Review status.** Independent analytic review passed on the explicit proof and its restricted scope; not Lean-formalized.
