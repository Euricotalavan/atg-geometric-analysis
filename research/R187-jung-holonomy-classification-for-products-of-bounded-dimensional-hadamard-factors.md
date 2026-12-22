# A Jung–holonomy threshold for cofinal products of lower-dimensional Hadamard spaces

**Theorem.** Fix an integer \(k\ge1\). Let \(M\) be a finite-dimensional complete smooth Hadamard manifold. It has arbitrarily good finite metric approximations by variable finite \(\ell_2\) products of smooth Hadamard manifolds of dimension at most \(k\) if and only if each non-Euclidean irreducible de Rham factor of \(M\) has dimension at most \(k\). The dimension of its Euclidean part is unrestricted. In the affirmative case an actual finite product already gives an exact isometry.

More generally, the same dimension restriction is necessary for cofinal products drawn from any positive-rescaling-closed class \(\mathcal C\) of CAT(0) spaces satisfying the uniform finite-set Jung bound
\[
 \operatorname{rad}(S)\le j_k\operatorname{diam}(S),\qquad
 j_k=\sqrt{\frac{k}{2(k+1)}} .
 \tag{J}
\]
Here circumradius is the infimum over centers in the space. The local version also holds: if the curvature endomorphisms at a point of an open smooth Riemannian region have a common invariant subspace \(V\) on which they act irreducibly, and \(\dim V>k\), then each sufficiently small strongly convex neighborhood of that point contains a finite menu with a positive uniform additive approximation gap. For example this excludes arbitrarily accurate approximations of a suitable finite menu inside every positive-radius fixed \(\mathbb H^n\) ball for \(n>k\), without bounding the number of factors or their positional distortions. It says nothing against other compatible spectral architectures.

## 1. The individual tangent factors are Hilbert and have rank \(\le k\)

Use the [affine mixture construction](R187-smooth-curvature-obstructs-cofinal-l2-tree-products.md): under the assumed cofinal approximation, on the region or on all of \(M\) there is a finite positive measure \(\mu\) and a representation
\[
 d(x,y)^2=\int \tau(x,y)^2\,d\mu(\tau).
 \tag{1}
\]
Almost every factor pseudometric comes from a locally affine map to its metric quotient, and every finite \(\tau\)-table is itself cofinally approximable by **one** member of \(\mathcal C\). For each such \(\tau\), the [parallel seminorm theorem of Lytchak, Thm. 1.5](https://www.mi.uni-koeln.de/~alytchak/preprints/affine_map.pdf#page=3) gives the speed field \(N_x\) of this map. At a fixed \(x\), the metrics
\[
 t^{-1}\tau(\exp_x(tv),\exp_x(tw))
 \ \longrightarrow\ N_x(v-w)
\]
on finite tangent menus. This follows by local affine preservation of the minimizing geodesic between the endpoints and the smooth first-order normal-coordinate expansion of its initial velocity, identifying nearby tangent spaces by parallel transport. \(\mathcal C\) is closed under positive rescaling, so the tangent seminorm quotient itself is finitely cofinally approximable by single \(\mathcal C\)-factors: on each finite tangent menu first choose small positive \(t\), then approximate the corresponding original \(\tau\)-menu at sufficiently small error before dividing by \(t\).

To see that the norm on this quotient is Hilbert, approximate any four quotient points \(u,v,z,m=(u+v)/2\) in one CAT(0) factor. Write \(\widehat m\) for the true factor midpoint. The CAT(0) squared midpoint bound gives
\[
 d(m,\widehat m)^2\le \tfrac12d(m,u)^2+\tfrac12d(m,v)^2-\tfrac14d(u,v)^2=o(1)
\]
along the approximating sequence, using the known limit lengths. The same bound for \(z\) and the true midpoint, followed by the limit, gives the exact midpoint inequality for the tangent quotient. Set \(z=0\) and multiply by four to get
\[
 N_x(u+v)^2+N_x(u-v)^2\le 2N_x(u)^2+2N_x(v)^2 .
\]
Apply this again to \(u+v,u-v\), and use 2-homogeneity, to obtain the reverse inequality. The parallelogram law gives a Hilbert inner product on the finite-dimensional quotient.

If that quotient had dimension at least \(k+1\), fix an actual Euclidean \((k+1)\)-ball in it containing the vertices of a nondegenerate regular \((k+1)\)-simplex \(S\). Approximate an increasing dense menu of the ball in single \(\mathcal C\)-factors, always including \(S\). Pass to a pointed CAT(0) ultralimit. The entire ball embeds isometrically and is convex there (its straight segments are genuine ambient geodesics by uniqueness). At each stage include one approximate circumcenter of the simplex, chosen with error tending to zero. They remain bounded relative to any simplex vertex. Their limit has all distances to the vertices at most \(j_k\operatorname{diam}(S)\). Projection onto the actual Euclidean ball weakly reduces each of these distances by the CAT(0) projection inequality. But the intrinsic Euclidean circumradius of this regular simplex is \(j_{k+1}\operatorname{diam}(S)>j_k\operatorname{diam}(S)\). This is a contradiction. Thus every surviving parallel tangent seminorm has rank at most \(k\). The use of convexity of the embedded ball is important: finite simplex vertices alone would not let us reject a center elsewhere in an arbitrary metric extension.

## 2. The holonomy obstruction and the converse

The seminorm kernel \(K_x=\ker N_x\) is a parallel subbundle (constant rank and smooth by local parallel transport). It is invariant under the holonomy representation and in particular under curvature endomorphisms: commuting two covariant derivatives of a local section in \(K\) yields \(R(u,v)K_x\subset K_x\). If a fixed \(V\) as in the local statement has dimension \(>k\), then \(V\cap K_x\) is nonzero by the rank bound. It is invariant under those endomorphisms, so irreducibility forces \(V\subset K_x\).

Globally, the same argument applies to the tangent space \(V\) of a fixed irreducible de Rham factor, now using invariance under the holonomy group. A factor of dimension \(>k\) is therefore entirely in the kernel of almost every seminorm. Choose one \(v\in V\setminus\{0\}\) and \(y=\exp_x(tv)\) for fixed small \(t>0\), along a genuine local minimizing geodesic. By local affinity and zero speed, \(\tau(x,y)=0\) almost everywhere, contradicting (1). This yields a finite table and positive gap by the negation of finite cofinal approximability. In constant curvature \(<0\), the curvature endomorphisms span the antisymmetric infinitesimal rotations on the full tangent space, which proves the asserted local hyperbolic special case.

For the converse with the class of all smooth Hadamard spaces of dimension at most \(k\), the ordinary [global de Rham splitting](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-8/issue-2/On-the-de-Rham-decomposition-theorem/10.1215/ijm/1256059674.pdf#page=6) writes \(M\) as the product of its complete simply connected irreducible factors and its Euclidean part. The latter splits as a finite product of real lines. All factors now have dimension \(\le k\), so this is an exact \(\ell_2\) product in the requested class. For an arbitrary class merely satisfying (J), only necessity is claimed.

## 3. The k-Jung bound for all smooth Hadamard factors of dimension \(\le k\)

A finite bounded set has a true minimal circumcenter \(o\) in a finite-dimensional complete Hadamard manifold by properness. Let \(r\) be its radius and let \(v_i=\log_o(x_i)\) be the tangent vectors to its active sites, those at distance \(r\). First variation gives \(0\in\operatorname{conv}\{v_i\}\): otherwise strict separation supplies a direction in which distances to all active sites decrease to first order while the finitely many inactive distances remain below \(r\). Choose such a convex combination with at most \(k+1\) nonzero weights \(\lambda_i\) by Carathéodory. On this roster,
\[
 \|v_i-v_j\|\le d(x_i,x_j);
\]
indeed CAT(0) distance convexity between the two radial segments bounds their distance at common fraction \(t\) by \(t d(x_i,x_j)\); divide by \(t\) and pass to the tangent limit. The weighted variance identity now gives
\[
 r^2
 =\sum_i\lambda_i\|v_i\|^2-\Big\|\sum_i\lambda_i v_i\Big\|^2
 =\sum_{i<j}\lambda_i\lambda_j\|v_i-v_j\|^2
 \le \frac{1-\sum_i\lambda_i^2}{2}\operatorname{diam}(S)^2
 \le \frac{k}{2(k+1)}\operatorname{diam}(S)^2.
\]
The zero-radius case is immediate. Thus (J) holds with dimension bound \(k\), without assumptions on factor curvature magnitudes. No radius upper bound, number-of-factors bound, specific marked geometry, or spectral price is used.


## 4. Optional explicit finite simplex tester instead of an ultralimit

For the one-factor Jung step one can use a fixed menu of \(2N-1\) Euclidean labels, \(N=k+2\). Take the \(N\) vertices \(v_i\) of a regular simplex of diameter 1 and include their successive arithmetic means \(b_j=(v_1+\cdots+v_j)/j\) for \(j=2,\ldots,N\). Write \(a_j=d(b_{j-1},v_j)=\sqrt{j/(2(j-1))}\), with \(b_1=v_1\). Suppose all these distances are approximated in one CAT(0) factor within \(\epsilon\le1\). Write primes for approximating labels and \(\widetilde b_j\) for the actual recursive CAT(0) means of the \(v'_i\), using fraction \(1/j\) from \(\widetilde b_{j-1}\) towards \(v'_j\).

Let \(m_j\) be the true fraction \(1/j\) from \(b'_{j-1}\) to \(v'_j\). Applying the CAT(0) squared bound to \(b'_j\) and \(m_j\) gives \(d(b'_j,m_j)^2\le4\epsilon\): all three exact reference distances are at most 1, so each squared-distance error is at most \(3\epsilon\), and the sum of absolute coefficients in that inequality is \(1+(1/j)(1-1/j)\le5/4\). The exact Euclidean reference expression is zero. CAT(0) convexity of distance between corresponding fractions shows that \(e_j=d(\widetilde b_j,b'_j)\) obeys \(e_j\le(1-1/j)e_{j-1}+2\sqrt\epsilon\), and hence \(e_j\le(j+1)\sqrt\epsilon\). Therefore
\[
 |d(\widetilde b_{j-1},v'_j)-a_j|\le (N+1)\sqrt\epsilon .
\]

Iterating the CAT(0) squared inequality from an arbitrary candidate center \(z\) gives
\[
 \frac1N\sum_i d(z,v'_i)^2
 \ \ge\ d(z,\widetilde b_N)^2+
       \frac1N\sum_{j=2}^N \frac{j-1}{j}d(\widetilde b_{j-1},v'_j)^2.
\]
Since \(((j-1)/j)a_j^2=1/2\) and \(a_j\le1\), the right side is at least \((N-1)/(2N)-2(N+1)\sqrt\epsilon\). Taking the infimum over centers gives this same lower bound for the squared circumradius. In contrast (J) bounds it above by \(j_k^2(1+\epsilon)^2\le (N-2)/(2(N-1))+(3/2)\epsilon\). Combining,
\[
 \frac{1}{2N(N-1)}
 \le (2N+4)\sqrt\epsilon,\qquad
 \epsilon\ \ge\ [4N(N-1)(N+2)]^{-2}.
\]
Errors \(>1\) already satisfy this bound. This is a quantitative single-factor tester for use in the tangent-rank step. It does not quantify the finite menu obstruction against arbitrarily many product factors in the final theorem.
