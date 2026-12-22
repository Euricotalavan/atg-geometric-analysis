# Nonlocal same-price rows for shrinking curved-seam doubles

This is a consequence of the audited [local same-price shrinking curved-seam double](R191-same-price-approximate-doubles-of-shrinking-curved-seams.md). It removes the endpoint-near-seam restriction, **not** the shrinking-diameter hypothesis on the common controller.

**Theorem.** Fix an admitted field, a complete finite-dimensional smooth Hadamard manifold \(B\), a compact \(K_0\subset B\), and \(R>0\). Let \(J\) be any actual preassigned compatible full old price on \(B\) over that field. For \(q_0\in K_0\), \(\delta>0\) sufficiently small and a nonempty compact geodesically convex \(K\subset\overline B(q_0,R\delta)\), choose one actual compatible ambient selection from the local theorem with endpoint radius coefficient \(R+1\). This selection keeps the entire old \(J\), the whole actual folded fresh pure template, and every literal shared label of \(K\). For **all** mixed pairs \(p,p'\) in the two full copies, let \(q\in K\) be any true minimizing gate for their intrinsic double distance, and let \(a=d_B(p,q)\), \(b=d_B(p',q)\) denote the two pure distances. In that **same** selected price,
\[
        0\le d_{K\text{-double}}(p,p')-d_{\rm sel}(p,p')
                  \le \max(\delta,a,b)\,\omega(\delta)
\tag{1}
\]
for some \(\omega(\delta)\to0\) uniform in \(K,q_0,J\) over the stated fixed-field native data. Thus on bounded endpoint regions the absolute error is uniformly \(o(1)\), even with endpoints macroscopically far from the shrinking seam. Equivalently the global error is at most \(\max(\delta,d_{K\text{-double}})\omega(\delta)\). Neither the choice of selection nor its error modulus depends on a roster of far endpoints. The selected ambient metric may share additional labels and is not asserted to be the exact intrinsic double, nor does (1) accumulate an arbitrary number of attachments.

**Proof.** Compactness of \(K\) gives a true minimizing gate \(q\), and the actual shared label is present in both pure copies. Hence the triangle inequality in the chosen ambient proves \(d_{\rm sel}\le a+b=d_{K\text{-double}}\). If one arm vanishes, its endpoint is literally shared and the mixed row is already exact in the other pure copy. Otherwise set
\[
 t=\min\{1,\delta/\max(a,b)\},\qquad
 x=[q,p]_t,\quad y=[q,p']_t
\]
on the respective true native arms. Both trims lie in \(\overline B(q_0,(R+1)\delta)\) of their respective pure copies since they are within \(\delta\) of \(q\). For every other gate \(k\in K\), the two pure triangle inequalities and minimality at \(q\) give
\[
 \begin{split}
 a+b &\le d_B(p,k)+d_B(p',k)\\
     &\le (1-t)(a+b)+d_B(x,k)+d_B(y,k).
 \end{split}
\]
Thus \(q\) still minimizes the trimmed double detour and its length is exactly \(t(a+b)\). The local theorem in the already chosen full price gives \(d_{\rm sel}(x,y)\ge t(a+b)-\delta\omega(\delta)\). Both actual pure arms are geodesic also in the spectral CAT(0) ambient, by isometric purity and geodesic uniqueness. CAT(0) synchronized distance convexity from their shared start \(q\) therefore gives \(d_{\rm sel}(x,y)\le t\,d_{\rm sel}(p,p')\). Divide by the positive \(t\) to obtain (1), since \(\delta/t=\max(\delta,a,b)\). This argument only tests local trims in the existing selected price; it does not apply a distinct normal selection for different far points, and has no angle-continuation premise in a varying ambient extension.
