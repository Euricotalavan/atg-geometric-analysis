# R168: interior balanced large-anchor normalized model requires microscopic collapse

Combine the preceding \(\texttt{atg-r168-balanced-large-anchor-all-interior-one-cluster-required.md}\) with the two finer scale arguments below. The model is the exact normalized \(b^2\)-coefficient equations, not arbitrary finite positive \(b\). Take a balanced \(2+2+2+2\) placement, an anchor page avoiding the only possible omitted edge, \(a\to\infty\), and all six normalized folded longitudes with limits in \((-1,1)\). If at least 27 wires are retained, the entire folded longitude spread tends to zero, the six Fermi signs are eventually all identical, and the six exterior depths tend to zero after multiplication by \(\sqrt a\). This is a necessary condition, not an assertion about existence in the remaining microscopic regime.

## Notation and available estimates

Use \(R_{ij}=2g(u_i-u_j)+X(g)(w_i^2+w_j^2)-2w_iw_j/S(g)\), with \(g=x_i-x_j\), \(X(g)=g\coth g\), \(S(g)=\operatorname{sinhc}g\). The retained rows equal \((Y_i-Y_j)^2\) on a page and \((Y_i-Y_j)^2+4h_i h_j\) across pages. Normalize \(\max_iY_i=1\). The previous proof forces a common interior ratio \(x_i/a\to\xi\); connectivity and the equal-ratio cross equations force all \(Y_i\to1\), with zero limiting depths. By the exact \(\alpha\) formula there, for \(\kappa=(1-\xi^2)^{-1}>0\),
\[
 a\alpha_i^2\to\kappa,\quad a w_i^2\to\kappa,\quad
 a u_i\to-\xi\kappa/2,\qquad \nu=O(1/a).
\tag{1}
\]
The functions \(a\alpha^2,a u,\sqrt a\,|w|\) have bounded derivatives in \(x/a,Y\) on closed interior ratio and positive height ranges. This follows directly by differentiating the exact \(a\alpha^2\) exponential expression in the previous proof. An intact within double with opposite Fermi signs satisfies the lower bound \(|Y_i-Y_j|\gtrsim\sqrt{(1+|g|)/a}\) proved there.

The retained exterior cross graph is connected with uniformly bounded diameter; equality on each cross edge makes both its nonnegative terms \((Y_i-Y_j)^2\), \(4h_ih_j\) bounded by \(R_{ij}\). If every \(R_{ij}=O(T)\), then \(1-Y_i=O(\sqrt T)\) by cross connectivity. Whenever also \(\nu(x_i-x_j)=O(\sqrt T)\), one cross depth product and bounded depth differences give \(h_i=O(\sqrt T)\) for all \(i\).

## No diverging mesoscopic folded spread

Suppose \(W=\max_i x_i-\min_i x_i\to\infty\) along a subsequence; we have \(W=o(a)\). Put \(x_i=x_{\min}+W\widehat x_i\) where \(\widehat x_i\to X_i\in[0,1]\) after subselection, with \(\min X=0,\max X=1\). By (1), \(R_{ij}=O(W/a)\). Also \(\nu(x_i-x_j)=O(W/a)\). The general estimates above give scaled depths \(\sqrt{a/W}\,h_i\to\eta_i\ge0\) along a further subsequence. Multiply the rows by \(a/W\). Since \(X(g)=|g|+O(1)\), the longitudinal term vanishes by the common limit of \(a u_i\), and the signed term is \(O(1/W)\). So the limit rows are
\[
 d(i,j)^2=2\kappa |X_i-X_j|
 =(\eta_i-\eta_j)^2\ \text{within},\qquad
 d(i,j)^2=(\eta_i+\eta_j)^2\ \text{across}.
\tag{2}
\]
The square root of usual real-line distance has strict triangle on distinct states \(X\).

An intact collapsed double, meaning \(X_i=X_j\) within one page, cannot have both feeds retained to a third mark \(k\) at a different \(X_k\). To prove this let \(g=x_i-x_j=o(W)\). The within row forces
\[
 |Y_i-Y_j|\gg |g|/\sqrt{aW} .
\tag{3}
\]
For nonzero \(g\), otherwise its squared height difference is \(O(g^2/(aW))\), and \(2g(u_i-u_j)=O(g^2/a^2+g^2/(a\sqrt{aW}))=o(g^2/(aW))\), using (1)'s derivative bounds. The transverse lower bound \(C |g|\tanh(|g|/2)/a\) from the preceding note dominates both by \(g=o(W)\), \(W\to\infty\). If \(g=0\), distinct book marks require a nonzero height difference, which is all (3) needs in that case. Therefore the two scaled depth coordinates \(\widehat\eta_i=\sqrt{a/W}\,h_i\) differ by \(\sqrt{a/W}(Y_i-Y_j)(1+o(1))\), and \(|\widehat x_i-\widehat x_j|=o(|\widehat\eta_i-\widehat\eta_j|)\).

On the separated \(X\) patches for these two feeds, \((a/W)R\) has bounded derivative in \(\widehat x,Y\), holding all scale parameters fixed: differentiate the two longitudinal and diagonal transverse terms using (1), where \(g\) grows proportionally to \(W\) and \(d g/d\widehat x=W\). The signed product term is exponentially small in \(W\), including its derivatives. Under \(Y=\ell+\nu x+\sqrt{W/a}\widehat\eta\), the derivative in \(\widehat\eta\) therefore tends to zero and the \(\widehat x\) derivative stays bounded. If the collapsed double uses opposite signs, the discrepancy between the two feed functions is \(O(e^{-C W})\); after dividing by \(|\widehat\eta_i-\widehat\eta_j|\) it still vanishes by (2) of the previous note, which gives a lower of order \(1/\sqrt W\). For the right contributions of the scaled cross rows, the exact expression is
\[
 \left(\widehat\eta_i-\widehat\eta_k+\nu W(\widehat x_i-\widehat x_k)\sqrt{a/W}\right)^2
 +4\widehat\eta_i\widehat\eta_k.
\]
Its derivative in \(\widehat\eta_i\) tends to \(2(\eta_i+\eta_k)\), using \(\nu W\sqrt{a/W}=O(\sqrt{W/a})\). Subtract the two cross residuals and divide by \(\widehat\eta_i-\widehat\eta_j\). Equation (3) kills the \(\widehat x\) term, so \(\eta_i+\eta_k=0\). Equation (2) makes that impossible at distinct \(X\), proving the assertion.

Now two intact doubles with all four mutual feeds must both have one common collapsed state. If one collapses, the preceding assertion forces every mark of the other at the same state. If neither does, the retained within row and any two cross rows give a triangle equality under (2), so the strict state triangle forces every mark of either double to be one of the other's two states. The two noncollapsed doubles would have the same two states, and their same-state crosses force every \(\eta=0\), inconsistent with a noncollapsed within row. Finally, if the omission is within one double, the other two fully connect and collapse, then feed to both marks of the omitted double. If the omission is cross, the third double is intact and fully connects to each of the two others. These are the same incidence cases as in the preceding note and force all six states equal, contrary to \(\min X=0,\max X=1\). No diverging mesoscopic spread is possible.

## Bounded longitudinal spread also collapses microscopically

Pass to any subsequence with bounded folded spread. Center at \(x_0=x_{\min}\) and extract limits \(x_i-x_0\to X_i\), fixed signs \(\sigma_i\), and \(\sqrt a\,h_i\to\eta_i\) (bounded by (1) and the cross estimate with \(T=1/a\)). The exact scaled rows now tend to
\[
 \kappa\, d_\sigma(i,j)^2,\qquad
 d_\sigma(i,j)^2=2r\coth r-2\sigma_i\sigma_j\,r/\sinh r,\quad r=X_i-X_j,
\tag{4}
\]
matching \((\eta_i-\eta_j)^2\) within or \((\eta_i+\eta_j)^2\) across. A state is the pair \((X_i,\sigma_i)\); cross terms at common physical longitude but opposite signs are included. As established by the explicit Fourier representation in \(\texttt{atg-r167-balanced-large-anchor-automatic-height-and-state-collapse.md}\), \(d_\sigma\) is Hilbertian and has strict triangles on distinct states.

A collapsed intact double now has \(g=x_i-x_j\to0\) and signs the same. For large \(a\), \(g=0\) on an intact such double is impossible: its limiting-model exact within row would read \((Y_i-Y_j)^2=\alpha_i^2(Y_i-Y_j)^2\), with \(\alpha_i^2<1\), forcing coincident book marks. Use
\[
 a R_{ij}
 =2g\,a(u_i-u_j)+X(g)(\sqrt a\,w_i-\sqrt a\,w_j)^2
       +2a w_iw_j\,g\tanh(g/2).
\]
By (1), the last term is \(\kappa g^2(1+o(1))\). The other terms are \(O(|g|(|g|/a+|Y_i-Y_j|)+(|g|/a+|Y_i-Y_j|)^2)\). Because the exact within right side is \(a(Y_i-Y_j)^2\), setting \(D=\sqrt a\,|Y_i-Y_j|/|g|\) gives
\[
 D^2=\kappa(1+o(1))+O(a^{-1}+D/\sqrt a+D^2/a).
\]
First absorb the \(D^2/a\) term and bound \(D\), then take the limit \(D\to\sqrt\kappa\). The tilt contribution to \(\sqrt a(h_i-h_j)/g\) is \(O(a^{-1/2})\), so this signed ratio tends on subsequences to \(\pm\sqrt\kappa\).

Suppose another exterior mark \(k\) of distinct state is fully fed to that collapsed double. As functions of a bounded longitudinal offset and \(Y\), the scaled \(aR\) is \(C^1\)-convergent to the expression in (4) with the \(Y\) arguments retained as smooth factors; at \(Y_i,Y_k\to1\) its longitudinal derivative is \(\kappa\partial_X d_\sigma^2\). All factors, including \(X,S\), are analytic at zero longitudinal gap. Under \(Y=\ell+\nu x+a^{-1/2}\widehat\eta\) the \(aR\) depth derivative tends to zero. Subtraction of the two exact cross equations divided by \(g\) thus gives
\[
 \kappa\,\partial_X d_\sigma^2
   =2(\eta_i+\eta_k)(\pm\sqrt\kappa).
\]
The cross limit \(\eta_i+\eta_k=\sqrt\kappa\,d_\sigma>0\) would force \(|\partial_X d_\sigma|=1\) against that distinct state.

In fact \(|\partial_X d_\sigma|<1\) for distinct states. Use the Fourier Hilbert embedding just cited. Its derivative exists as an \(L^2\) vector: the first sequence of Laplace coordinates has summable variances, and the second Laplace-sum coordinate also has finite variance. Its speed is \(1\) by \(d_\sigma(r)/|r|\to1\) at same sign. Equality in the distance-derivative Cauchy--Schwarz bound would force the secant parallel to this tangent vector. In the first Laplace Fourier component with everywhere positive density, if the two \(X\)'s differ, that would require \(e^{itX}-e^{itY}=\gamma it e^{itX}\) for all real \(t\) with a nonzero real \(\gamma\), impossible by boundedness on the left. If \(X=Y\) but signs differ, this component of the secant is zero, while the tangent has nonzero first component and the full secant is nonzero. This also precludes parallelism. Hence an intact collapsed double again cannot fully feed to any distinct state.

The same complete-cross double argument after (2), using strict Hilbert instead of strict snowflake triangles, forces all six states identical. Thus every bounded-offset subsequential limit has zero total longitudinal spread and no sign differences. The retained cross equations then give all \(\eta_i=0\). The mesoscopic exclusion already rules out an unbounded spread subsequence, so this establishes the assertion for the original sequence.

No conclusion is drawn about actual positive-\(b\) realizability outside known uniform expansions, or about existence once all six folded marks collide microscopically in both longitude and scaled depth.
