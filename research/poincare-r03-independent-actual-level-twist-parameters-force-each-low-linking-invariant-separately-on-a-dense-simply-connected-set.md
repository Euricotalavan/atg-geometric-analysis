# Independent actual level twist parameters force each low linking invariant separately on a dense simply connected set

Let \(Y_0\) be an oriented integral homology sphere with a supplied actual genus-\(g\) Heegaard level, and fix \(m\ge1\) pairwise disjoint essential curves \(c_i\) on that level. For \(\mathbf t=(t_1,\ldots,t_m)\in\mathbb Z^m\) change the actual second-bank attachment by the actual twists \(T_{c_i}^{t_i}\), calibrated to the same ambient positive twist convention. The coordinates are independent; all claims of density refer to this whole \(\mathbb Z^m\), not to a single correlated parameter trajectory. Write \(Y_{\mathbf t}\) for the actual resulting closed manifold and \(G\) for the genuine surface-framed linking matrix of the indicated link in \(Y_0\).

* If the actual integral homology-sphere parameters are Zariski dense in \(\mathbb R^m\), then \(G=0\). Conversely \(G=0\) makes every actual integer member an integral homology sphere.
* If a Zariski-dense set of actual parameters has finite original group **and** integral homology-sphere homology, then \(G=0\) and each individual knot coefficient \(\Delta_{c_i}''(1)/2\), each actual pair Sato–Levine coefficient, and each actual triple Milnor linking number is zero. If the dense set is simply connected, additionally \(\lambda(Y_0)=0\).

Here Zariski dense means that no nonzero real polynomial vanishes on the whole indicated set. Quantitatively, failure of any necessary finite-group condition just listed forces only \(O(R^{m-1})\) finite-group integral homology-sphere parameters in the integer box \([-R,R]^m\); failure of \(\lambda(Y_0)=0\) likewise bounds the simply connected parameters. No converse recognizes any manifold, and infinitely many parameters on a lower-dimensional lattice or curve do not suffice.

## 1. The genuine determinant has independent principal coefficients

Use the actual complementary meridian homology coordinates \(U,V\) of the [surface-framing theorem](poincare-r03-a-persistent-actual-same-handed-multitwist-of-integral-homology-spheres-has-zero-framed-linking-matrix.md), so \(G=U^{\mathsf T}V\) is the true framed matrix up to one common sign. The real surface transvections along disjoint curves have no cross terms. With \(T=\operatorname{diag}(t_i)\) the actual attaching determinant is therefore
\[
       D(\mathbf t)=\det(I_g+\epsilon V T U^{\mathsf T})
                   =\det(I_m+\epsilon T G)
\]
for one fixed common sign. This is the determinant of the genuine presentation of \(H_1(Y_{\mathbf t};\mathbb Z)\), and \(D(0)=1\). Expansion in the independent diagonal entries shows the coefficient on \(\prod_{i\in J}t_i\) is \(\epsilon^{|J|}\det G_{J,J}\). If \(D^2-1\) vanishes on a Zariski-dense set, it is identically zero and \(D\equiv1\). The linear coefficients then give \(G_{ii}=0\), and the quadratic coefficients give \(-G_{ij}^2=0\). Thus \(G=0\); conversely that makes the determinant \(1\) for all parameters.

## 2. A genuine multiaffine Casson calculation

When \(G=0\), the actual fixed-link rule gives true slopes \(\mu_i+t_i\lambda_i^0\) in the preferred framing, with zero pairwise linking. Apply the actual sublink finite-difference argument of the [zero-framed Casson theorem](poincare-r03-an-actual-zero-framed-multitwist-line-has-a-cubic-casson-polynomial-with-a-triple-linking-obstruction-to-persistent-simple-connectivity.md), now using \(p_i=1,\ q_i=t_i\) in [Lescop, Proposition 6.1](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=15). Each sublink difference carries precisely its own factor \(\prod_{i\in J}t_i\), so summing the differences gives the true polynomial
\[
 P(\mathbf t)=\lambda(Y_0)
       +\sum_i t_i\,\Delta_{c_i}''(1)/2
       -\sum_{i<j}t_it_j\,\beta_{ij}
       +\sum_{i<j<k}t_it_jt_k\,\bar\mu_{ijk}^{\,2}.
\]
Here \(\beta_{ij}\) is the actual intersection-curve push-off linking with that convention, and \(\bar\mu_{ijk}\) the integer triple linking of the actual algebraically split sublink. If some \(t_i=0\), restore that actual meridian and apply the same formula after omitting the corresponding component, which is exactly the displayed specialization.

A true finite original group at this fixed actual genus implies \(|P|\le B=120^{g-1}\) by the [finite-original Casson estimate](poincare-r03-a-nonconstant-casson-polynomial-on-an-actual-fixed-genus-homology-sphere-twist-line-forces-eventual-infinite-group.md); here \(g\ge1\) because the active curves are essential. Thus on the indicated finite-group parameters the polynomial \(\prod_{b=-B}^B(P-b)\) vanishes, since actual Casson values are integers. Density and the integral-domain property of the polynomial ring force \(P\equiv b\) for one \(b\) in that interval. The genuine coefficients of the distinct nonconstant monomials vanish separately, giving every stated invariant vanishing, without a handedness restriction. For actual simple connectivity the genuine irreducible representation intersection is empty, so \(P=0\) on that set and density gives also the constant term zero.

For the quantitative statements, a nonzero real polynomial of total degree \(d\) has at most \(d|E|^{m-1}\) zeros in the Cartesian power of a finite integer interval \(E\). Induct on the number of coordinates: regard it as a polynomial of degree \(k\) in the last variable, with nonzero leading coefficient of degree at most \(d-k\); over a nonzero leading coefficient there are at most \(k\) choices for the last variable, and over a zero use the induction bound on the base times \(|E|\). If \(G\ne0\), \(D^2-1\ne0\) by §1 and this bounds all integral homology-sphere parameters. If \(G=0\) and some indicated Casson coefficient is nonzero, \(P\) is nonconstant and the finite-value product is nonzero; use the same count. For the simply connected set one uses \(P\) itself. A constant \(P\) outside the finite-group bound excludes the finite-group case outright. The coefficient tests make no assertion that merely having a fixed topology is equivalent to any of these homological or Casson conditions.
