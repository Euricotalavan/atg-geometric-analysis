# The actual marked common-kernel length spectrum determines all marked surface lengths

Let \(G=\pi_1\Sigma\) of an actual closed oriented surface of genus at least two and \(K\lhd G\) any nontrivial marked normal subgroup. In particular \(K\) can be the genuine common kernel of the two original handlebodies. For every compatible locally CAT(0) metric, the function giving shortest free-class lengths **on the marked elements of \(K\)** determines the entire marked surface length function. More explicitly, for each \(g\ne1\) one can choose one \(h\in K\), independently of the compatible metric, so that
\[
                              \ell(g)=\lim_{n\to\infty}\frac{\ell([g^n,h])}{2n}.
\]
Each commutator on the right is in the actual marked \(K\). This is a recovery theorem from marked lengths, not from an unlabelled spectrum, a finite packet, or the shortest kernel loop alone.

## 1. An actual independent conjugate and two Gromov-product estimates

The universal cover \(X\) of the supplied metric is a proper geodesic CAT(0) space with its actual free cocompact surface group action. It is Gromov hyperbolic: the orbit metrics of this action and of the usual cocompact action of the same surface group on \(\mathbb H^2\) are quasi-isometric to a word metric. Nontrivial deck elements have geodesic axes, by lifting their shortest closed local geodesics. The translation length \(\ell(g)\) equals their stable displacement limit \(\lim_{m\to\infty}d(x,g^m x)/m\): measurement along an axis gives \(m\ell(g)\), and comparison to any fixed \(x\) costs at most twice its distance from an axis.

Choose \(h\in K\) outside the normalizer in \(G\) of the maximal cyclic containing \(g\). This normalizer is the same cyclic, as is seen in a usual auxiliary hyperbolic metric: an element normalizing it preserves its actual axis, and a nonidentity free orientation-preserving deck transformation preserving a line acts there by translation, not reflection. The stabilizer is discrete and embeds in the translations of that line. A nontrivial normal subgroup of \(G\) is not contained in any cyclic group: if it were, conjugates of any nontrivial member would force all of \(G\) to preserve the member's hyperbolic axis. Thus the stated \(h\) exists with a purely marked group condition.

Put \(k=hgh^{-1}\). In the supplied metric \(g\) and \(k\) have four distinct endpoints. In fact if their axes shared any endpoint, choose signs so that positive directions tend to that endpoint. Since the two translation lengths are equal, corresponding positive integral points on the two asymptotic axis rays stay a bounded distance apart, and hence \(g^{\pm n}x\) and \(k^{\pm n}x\) do too for fixed \(x\). Properness gives only finitely many possibilities for \(g^{\mp n}k^{\pm n}\); equality for two different indices makes nonzero powers of \(g,k\) equal. In the auxiliary hyperbolic metric this would make \(h\) normalize the maximal cyclic of \(g\), a contradiction. This argument permits flat strips in the supplied \(X\).

Use \((u|v)_x=(d(x,u)+d(x,v)-d(u,v))/2\). Distinct endpoints imply the products \((g^{-n}x|k^{-n}x)_x\) are bounded uniformly in \(n\). With \(w_n=g^n k^{-n}=[g^n,h]\), the actual product distance identity is
\[
 d(x,w_nx)=d(x,g^nx)+d(x,k^{-n}x)-2(g^{-n}x|k^{-n}x)_x
          =2n\ell(g)+O(1).
\]
Also \((w_nx|g^nx)_x=d(x,g^nx)-(g^{-n}x|k^{-n}x)_x\) tends to infinity, so \(w_nx\) tends to the positive endpoint of \(g\). Apply the same identities to \(w_n^{-1}=k^ng^{-n}\); then \(w_n^{-1}x\) tends to the positive endpoint of \(k\). These two limits are distinct. Consequently \((w_n^{-1}x|w_nx)_x\) is bounded by one constant \(C\) independently of \(n\). The constants may depend on \(x,g,h\) and the supplied metric.

## 2. From the actual product displacement to the marked free-class length

To make the stable estimate precise, choose a hyperbolicity constant \(\delta\) for the Gromov product inequality. For \(w=w_n\) with \(D=d(x,wx)>2(C+\delta)\), put \(x_i=w^i x\). Inductively
\[
                          (x_0|x_{i+1})_{x_i}\le C+\delta\qquad (i\ge1).
\]
The case \(i=1\) is the real consecutive vertex estimate \((x_{i-1}|x_{i+1})_{x_i}\le C\) by deck equivariance. For the next case, the identity
\[
                    (x_0|x_{i-1})_{x_i}=D-(x_0|x_i)_{x_{i-1}}
\]
and the previous bound make its left side strictly larger than \(C+\delta\). The hyperbolicity inequality at \(x_i\), with the third point \(x_0\) inserted between \(x_{i-1},x_{i+1}\), then gives the inductive claim, since their mutual product is at most \(C\). The defining distance identity now gives
\[
                d(x_0,x_{i+1})\ge d(x_0,x_i)+D-2(C+\delta).
\]
Dividing by the number of steps and passing to the stable limit shows \(D-2(C+\delta)\le\ell(w_n)\le D\). The distance estimate in §1 then proves the displayed recovery formula. Normality puts every \(w_n\) in \(K\), and no unmarked geodesic or noncanonical cover coordinate is used in the input.

In the smooth nonpositive or finite nonpositively curved cone class this also determines the marked metric up to an isometry isotopic to the identity: after recovering the whole marked length function apply [Constantine, Corollary 2, PDF p. 2](https://arxiv.org/pdf/1507.04970#page=2), which concerns Riemannian nonpositive curvature off finitely many cone points of angles \(>2\pi\), including the smooth case. The recovery formula applies to more general compatible locally CAT(0) metrics, but no marked isometric rigidity for that larger class is asserted here. This concerns the actual surface metric; it does not force a small length ratio or determine the original closed fundamental group from an unlabelled metric datum.
