# Monotone radial continuation of the exact equal-foot partition compiler

Fix a finite roster of distinct normal unit directions about a common foot on a hyperbolic axis. At radius \(r>0\) put
\[
 v_{ij}=(1-\langle\omega_i,\omega_j\rangle)/2,\qquad
 W_r(v)=\frac{\operatorname{arsinh}(\sinh r\sqrt v)^2}{r^2}.
\]
These are the exact normalized mixed rows of the registered [R188 hyperbolic-book product criterion](R188-entire-axis-and-transverse-rosters-by-hyperbolic-book-products.md). If \(W_r(v_{ij})\) lies in the convex hull \(\mathcal P\) of partition separation vectors at some \(r>0\), then \(W_R(v_{ij})\in\mathcal P\) for **every** \(R\ge r\). Each such radius has its own genuine joint fixed-field price, including the whole true axis. There is no claim of one price for all radii or of continuation for unequal radii or different feet.

In particular the set of passing positive radii for this compiler is either the entire interval \((0,\infty)\) or a ray \([r_*,\infty)\) for some \(r_*>0\). Its nonemptiness for distinct directions follows from the independently established [large radial budget](R191-unscaled-large-radial-rosters-by-tree-products.md), not from a generic existence postulate. The passing set is closed in \((0,\infty)\) by continuity and compactness of the finite hull. Moreover it is all positive radii if and only if the original angular vector \(v\) itself lies in \(\mathcal P\): necessity follows from \(W_r(v)\to v\) as \(r\downarrow0\), and sufficiency is the original R188 nonnegative-refinement series (also follows by the same flow run from a limiting tiny radius and continuity of its scalar map, as explained below). These are statements about the **registered partition compiler**, not spectral necessity.

## 1. Positive common-refinement maps

If a vector \(w=(w_{ij})\in\mathcal P\) is realized by a random partition, the common refinement of \(n\) independent copies has separation probabilities \(1-(1-w_{ij})^n\). This follows because a pair stays together precisely if it is together in all copies. Hence any function
\[
       \phi(t)=\sum_{n\ge1}\gamma_n\bigl[1-(1-t)^n\bigr],
       \quad \gamma_n\ge0,\quad\sum_{n\ge1}\gamma_n=1
\]
maps \(\mathcal P\) into itself, coordinatewise. The possibly countable convex combination is in the **finite** hull by closedness. The final exact products still need only finitely many priced book factors.

For \(x\ge0\) put \(g(x)=2\sqrt x\,\tanh\sqrt x\). For any \(b>0\), the normalization \(g(bt)/g(b)\), \(0\le t\le1\), is such a map. To verify the coefficients use the actual expansion
\[
 g(x)=4\sum_{k\ge0}\frac{x}{x+\pi^2(k+1/2)^2}.                \tag{1}
\]
For example set \(u(s)=x^{-1}[1-\cosh(\sqrt x(1-s))/\cosh\sqrt x]\) for \(x>0\); it solves \(-u''+x u=1\) with \(u(0)=0,\ u'(1)=0\). Expanding in the orthonormal mixed-boundary sine basis \(\sqrt2\sin((k+1/2)\pi s)\), its derivative at zero is \(\sum_{k\ge0}2/(x+\pi^2(k+1/2)^2)\) (the differentiated series converges uniformly by summability of \(k^{-2}\)). The explicit derivative is \(\tanh\sqrt x/\sqrt x\), proving (1), including its limiting normalization at zero. For a term with \(a>0\), the complement of \(h(t)=(bt/(bt+a))/(b/(b+a))\) is
\[
 1-h(1-y)=\frac{a y}{a+b-by};
\]
it has a geometric series with nonnegative coefficients, no constant term, and value one at \(y=1\). Thus \(h\) is a common-refinement map. The normalized series (1) is a positive mixture of these maps, with weights \(4b/(b+a_k)/g(b)\), so it is one too.

## 2. Exact radius flow and actual finite hull closure

For \(\tau\ge0\) the function
\[
 f_\tau(x)=\operatorname{arsinh}(e^\tau\sinh\sqrt x)^2
\]
satisfies \(\partial_\tau f_\tau(x)=g(f_\tau(x))\), \(f_0(x)=x\) (including \(x=0\)). Start with pair entries \(x_{ij}=r^2W_r(v_{ij})\) and the common normalizer \(b=r^2>0\). An Euler step with increment \(h>0\) takes \(x_{ij}\) to \(x_{ij}+hg(x_{ij})\) and \(b\) to \(b+hg(b)\). If the old normalized vector is \(w\in\mathcal P\), the new vector is the same convex combination of \(w\) and the normalized coordinatewise \(g(bw_{ij})/g(b)\), with weights \(b/(b+hg(b))\) and \(hg(b)/(b+hg(b))\). Both vectors lie in \(\mathcal P\); every finite step preserves it exactly.

On \(x\ge0\), \(g\) is nonnegative, increasing and globally Lipschitz: (1) gives the derivative bounded by \(4\sum a_k^{-1}=2\). In particular it is at most \(2x\); on \(0\le x\le b\) all true and Euler trajectories up to time \(\tau\) stay in \([0,b e^{2\tau}]\). The ordinary explicit Euler error estimate is uniform for those initial values: the flow's one-step defect is \(O(h^2)\) on that common compact interval, and the propagated error satisfies \(e_{j+1}\le(1+2h)e_j+O(h^2)\), so tends to zero on the fixed time interval. Thus the exact normalized array \(f_\tau(x_{ij})/f_\tau(b)\) belongs to \(\mathcal P\) by closure. For \(\tau=\log(\sinh R/\sinh r)\), this array is exactly \(W_R(v_{ij})\), since \(\sinh\!\sqrt{x_{ij}}=\sinh r\,\sqrt{v_{ij}}\) and \(f_\tau(b)=R^2\).

One can also recover the claimed sufficiency from the angular table directly: initialize the same Euler proof at \(x_{ij}=r^2 v_{ij}\), \(b=r^2\) for arbitrary \(r<R\), and flow for \(\tau=\log(\sinh R/\sinh r)\). For each such fixed r the normalization is in the hull. As \(r\downarrow0\), \(\sinh(r\sqrt v)/\sinh r\to\sqrt v\); the limiting normalized vector is \(W_R(v_{ij})\). No uniform-in-\(\tau\) Euler estimate across this auxiliary limiting sequence is needed, because the exact normalized flow has already been proved for each finite \(\tau\). This proves the full starting-radius and endpoint scope.


**Review status.** Independent analytic review passed on the explicit scope and proof; not Lean-formalized.
