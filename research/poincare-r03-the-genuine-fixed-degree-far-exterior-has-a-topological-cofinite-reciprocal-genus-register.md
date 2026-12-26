# The genuine fixed-degree far exterior has a topological cofinite reciprocal genus register

**R571 — purely topological finite exceptional sets, not an explicit geometric length bound.** Supply the actual far separating level of genus \(g\), both capped-face genera at least two, and fix one actual ordinary cyclic degree \(m\ge1\) with \(D=\min(d_-,d_+)>2mg+2\). The [actual fixed-degree theorem](poincare-r03-a-genuine-sufficiently-far-two-face-level-has-exact-heegaard-genus-in-every-fixed-ordinary-cyclic-degree.md) gives \(G=g_H(X_m)=mg+1\) and the same actual preferred-zero genus. The true \(X_m\) is an orientable hyperbolic knot-manifold, with its single actually marked torus and primitive basis \(\mu_m,\lambda_m\).

There are a finite set \(\mathcal N\) of actual slopes and a finite set \(\mathcal H\) of actual slope-line centers with:
\[
 \begin{array}{ll}
 s\notin\mathcal N &:g_H(X_m(s))\ge G-1,\\
 s\notin\mathcal N\ \cup\displaystyle\bigcup_{b\in\mathcal H}L_b
                 &:g_H(X_m(s))=G ,
 \end{array}
 \qquad L_b=\{s:\Delta(s,b)=1\}.
\]
The entire actual reciprocal line \(L_{\lambda_m}\) degenerates from \(G\), so any such finite line-and-slope cover of the degeneration set must contain its actual center \(\lambda_m\). Moreover
\[
              g_H\bigl(X_m(\mu_m+q\lambda_m)\bigr)=mg
\]
for all but finitely many integers \(q\). This cofinite assertion is for each actual fixed exterior. No numerical cusp-length bound, uniform exceptional set over a moving family, or uniqueness of degeneration-line center is asserted.

## Proof

Use [Rieck--Sedgwick, *Finiteness results for Heegaard surfaces in surgered manifolds*, Comm. Anal. Geom. 9 (2001), 351--367, Theorem 6.2 and Corollary 6.6, physical pp.13 and 15--16](https://archive.intlpress.com/site/pub/files/_fulltext/journals/cag/2001/0009/0002/CAG-2001-0009-0002-a005.pdf#page=13). Their normal/almost-normal surface argument gives a finite set of bad slopes outside which the actual filling core is isotopic into every Heegaard surface. Their own introduction on printed p.353 (physical p.3) explicitly records the consequence of this corollary combined with their earlier persistence work: outside these finitely many bad slopes and finitely many slope-lines, every filled Heegaard surface is a Heegaard surface of the original. Their paper [*Persistence of Heegaard structures under Dehn filling*, Topology Appl. 109 (2001), 41--53](https://doi.org/10.1016/S0166-8641(99)00147-9) uses the topological essential-boundary-slope criterion for these lines. For the exact combined genus formulation and its hypotheses, see the author's own exposition, [Moriah--Sedgwick, *The Heegaard structure of Dehn filled manifolds*, Theorems 5.4, 5.7, 5.8, physical pp.20--21](https://arxiv.org/pdf/0706.1927#page=20): for an actual knot-manifold there are finite bad slopes and finite lines giving precisely the two genus inequalities above, with the sole finite set of bad slopes independent of a genus cutoff. The true \(X_m\) meets the knot-manifold hypotheses; in particular its actual one-cusped hyperbolic topology gives irreducibility and incompressible torus boundary. This invokes their topological persistence theorem, not the conditional explicit minimal-surface estimates of Futer--Purcell.

The [actual covered level-core framing theorem](poincare-r03-every-actual-full-branch-of-a-separating-level-knot-has-a-marked-level-core-and-all-reciprocal-genus-bounds.md) gives genus at most \(mg\) for every primitive slope \(\mu_m+q\lambda_m\) (and for \(m=1\) the same actual original level twist). Thus each of these infinitely many distinct slopes lies in the degeneration set. For an actual primitive slope \(b=u\mu_m+v\lambda_m\) with \(u\ne0\), membership of such a reciprocal in \(L_b\) is the equation \(|v-qu|=1\), with at most two integer solutions \(q\). The only primitive center having \(u=0\) is the true \(\pm\lambda_m\). Consequently any finite collection of the other lines and finitely many isolated slopes cannot contain this entire reciprocal line; the actual longitude center is forced. Finally outside \(\mathcal N\) the lower genus bound is \(G-1\), exactly the upper bound \(mg\) already constructed on the reciprocal line. Its intersections with the finite \(\mathcal N\) are finite, proving the cofinite equality. No explicit length-based or uniform moving-family conclusion follows from this argument. \(\square\)
