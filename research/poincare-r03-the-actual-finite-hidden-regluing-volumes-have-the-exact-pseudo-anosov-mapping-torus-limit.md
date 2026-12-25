# The actual finite-hidden regluing volumes have the exact pseudo-Anosov mapping-torus limit

Keep the actual finite-hidden genus-three regluing family \(Q_j=A\cup_{f^j}B\), with its fixed real pseudo-Anosov \(f\) and both projective fixed laminations outside both actual old disk-set closures, as in the [supplied construction](poincare-r03-the-actual-isolated-involution-regluings-can-have-arbitrarily-large-hempel-distance-with-no-small-finite-target.md). Let \(T_f\) be the actual mapping torus of that fixed surface map, with its classical hyperbolic metric. The actual closed hyperbolic metrics on \(Q_j\) for sufficiently large \(j\) satisfy
\[
                    \lim_{j\to\infty}\frac{\operatorname{Vol}(Q_j)}{j}
                                  =\operatorname{Vol}(T_f).
\]
This is a deterministic statement for the constructed family, not an application of a random-manifold theorem, an identification of \(Q_j\) with a bundle, or a volume slope claim for its drilled native exteriors. The closed metrics used here are already obtained by the [direct effective hyperbolic theorem on these actual gluings](poincare-r03-the-actual-finite-hidden-high-distance-regluings-are-hyperbolic-and-have-unbounded-prime-field-quotients.md).

## 1. Verify the deterministic model hypotheses with fixed end data

Use the common old level \(S\) as the \(A\)-coordinate and identify the old \(B\)-boundary in its own standard handlebody coordinate by the fixed true marking \(g_0\). Thus the actual gluing map in separate bank coordinates is \(F_j=f^j g_0\), and the genuine old opposite disk set in the common \(S\)-coordinates is \(g_0\mathcal D_B\). Orientation conventions are those of a Heegaard gluing, and even an orientation-reversing boundary marking acts isometrically on the space of marked hyperbolic surface metrics and on the curve graph.

The actual pseudo-Anosov axis \(l:\mathbb R\to\mathcal T(S)\) is parametrized by arclength, with \(f l(t)=l(t+L_T)\), \(L_T>0\). Its image is uniformly thick because the fundamental interval \(l([0,L_T])\) is compact and the thickness function is invariant under \(f\). Put \(Y=l(0)\), choose a systole \(o\) at \(Y\), and use \(f^r o\) as the systole at \(l(rL_T)\) for integer \(r\), transporting that choice through the same real marking \(g_0^{-1}\) on the other bank. Any bounded systole-choice error could also be absorbed in the constants below.

The actual [bounded projection and additive curve-graph theorem](poincare-r03-the-actual-finite-hidden-family-distance-is-its-curve-graph-stable-translation-length-up-to-a-bounded-error.md) shows the following for \(\mathcal D=\mathcal D_A\) and for \(\mathcal D=g_0\mathcal D_B\):
\[
               d_{\mathcal C}(\mathcal D,f^r o)
                      \ge d_{\mathcal C}(o,f^r o)-C,
                             \qquad r\in\mathbb Z .
\]
Indeed project each old disk vertex and \(f^r o\) to the actual orbit quasi-axis, apply its additive separation, and use the uniform bound on projections of that old disk set. Enlarge \(C\) to cover both sets. Choose \(\delta>0\) small enough that the whole Teichmüller axis is \(\delta\)-thick and \(1/\delta\ge C+d_{\mathcal C}(\mathcal D,o)\) for both named sets. This proves the required relative inequality to the old disk set along either axis direction from \(Y\), with exactly that fixed additive allowance.

Fix a pinching or gluing error \(0<\xi<1/2\). Choose an integer \(k>0\) so that \(h=kL_T\ge h_{\mathrm{gluing}}(\delta,\xi)\) of [Hamenstädt–Viaggi, *Small eigenvalues of random 3-manifolds*, deterministic Theorem 5.12, arXiv v2 PDF page 29](https://arxiv.org/pdf/1903.08031v2#page=29). For \(j>2k\) use
\[
                 X=l(kL_T),\quad X'=f^j l(-kL_T),\quad
                 Y'=f^j Y .
\]
The two end intervals \([Y,X]\) and \([Y',X']\) have height \(h\) and are \(\delta\)-thick, in the proper linear order \(Y<X<X'<Y'\). The left relative inequality holds by the \(r=k\) estimate for \(A\). On the other bank \(F_j^{-1}Y'=g_0^{-1}Y\) and \(F_j^{-1}X'=g_0^{-1}l(-kL_T)\). Thus the right relative inequality is precisely the \(r=-k\) inequality for \(g_0\mathcal D_B\), transported by the true boundary marking. The two end systoles of the whole interval have curve-graph distance \(d_{\mathcal C}(o,f^j o)\to\infty\), so it is at least \(h\) for large \(j\). These are all the inputs to the deterministic model theorem; no probability assumption or random-axis statement is used.

## 2. Exact model volume slope and comparison with the actual hyperbolic metric

For this fixed \(\xi\), Theorem 5.12 produces an actual smooth metric \(\rho_{j,\xi}\) on the supplied topological \(Q_j\) with sectional curvatures in \((-1-\xi,-1+\xi)\). Its central block is the convex core of the actual quasi-Fuchsian manifold with marked ends \((Y,f^jY)\), minus collars of uniformly bounded volume for the fixed \(h\). The two convex-cocompact handlebody end metrics have fixed conformal parameters \(X\) and \(F_j^{-1}X'=g_0^{-1}l(-kL_T)\), respectively, independent of \(j\). Thus the corresponding compact end blocks have uniformly bounded volume. The two replacement gluing regions have uniformly bounded diameter in the model and uniformly bounded volume (use the model's uniform Ricci lower bound and a ball of their bounded diameter). This gives the two-sided estimate
\[
        \operatorname{Vol}(Q_j,\rho_{j,\xi})
              =\operatorname{Vol}(\operatorname{CC}(Q(Y,f^jY)))+O_\xi(1).
\]
The curvature proof here is the actual cut-and-glue model, not a claim that its pinched metric is exactly hyperbolic.

[Viaggi, *Volumes of random 3-manifolds*, deterministic Proposition 3, PDF page 14](https://arxiv.org/pdf/1905.04935#page=14) gives the limit of the central convex-core volume divided by \(j\) as \(\operatorname{Vol}(T_f)\) for this fixed pseudo-Anosov and any \(Y\). The actual bundle metric used there is the classical pseudo-Anosov mapping-torus case of [Thurston's fibre theorem, §5](https://arxiv.org/pdf/math/9801045#page=18), not closed geometrization. The bundle is an auxiliary genuine manifold, not an assumed structure on the homology spheres.

Finally use the [Besson–Courtois–Gallot degree-one volume inequality, stated precisely in Hamenstädt–Viaggi Theorem 7.3](https://arxiv.org/pdf/1903.08031v2#page=43). The model and actual closed hyperbolic metrics are on the same oriented manifold. Rescaling the model metric tensor by \(1+\xi\) gives a source with Ricci at least \(-2\) for the identity map to the actual hyperbolic metric. Rescaling instead by \(1-\xi\) gives a target with sectional curvatures at most \(-1\) and with a finite negative lower bound for the reverse identity map. The two comparisons give
\[
     (1-\xi)^{3/2}\operatorname{Vol}(Q_j,\rho_{j,\xi})
            \le\operatorname{Vol}(Q_j)
            \le(1+\xi)^{3/2}\operatorname{Vol}(Q_j,\rho_{j,\xi}).
\]
For each fixed \(\xi\) first let \(j\to\infty\), using the additive model estimate. Letting \(\xi\to0\) then proves the claimed exact volume slope.