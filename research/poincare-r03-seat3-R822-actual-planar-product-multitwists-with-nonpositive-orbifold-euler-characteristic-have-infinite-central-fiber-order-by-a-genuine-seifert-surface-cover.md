# Planar product multitwist with nonpositive orbifold Euler characteristic: the actual central fiber has infinite order

This elementary Seifert proof complements the finite binary-dihedral and spherical quaternion witnesses for positive-Euler triples. Use the actual planar comparison group
\[
G=\langle b_1,\dots,b_r,t\mid [t,b_i]=1,\ \prod_i b_i=1,\ t b_i^{k_i}=1\rangle,
\]
with every signed integer \(k_i\ne0\). Let \(a_i=|k_i|\). Suppose at least three of the \(a_i\) exceed one and
\[
\chi_{\rm orb}=2-\sum_i(1-1/a_i)\le0.
\]
Then the genuine central element t has INFINITE order in G. This is a statement about the actual group of the covered product comparison (or its autonomous presentation), not a recognition of arbitrary simply connected sources.

## 1. Literal actual Seifert model with the correct signed filling marks

Take the actual oriented punctured sphere P with r boundary components, based actual boundary loops \(b_i\) with product one, and product \(P\times S^1\) with positive fiber t. Fill its i-th boundary torus with a true solid torus \(D^2\times S^1\); write \(a=a_i\), \(\epsilon=\operatorname{sgn}(k_i)\). In complex circle coordinates z,w on the attaching boundary and product boundary-circle and fiber coordinates downstairs, use the attaching map
\[
(z,w)\mapsto(z^{-a}w^{-\epsilon},z^{-\epsilon}).
\]
Its integral matrix has columns \((-a,-\epsilon)^T,(-\epsilon,0)^T\), determinant −1, so this is an oriented gluing with meridian represented by \(-a b_i-\epsilon t=-\epsilon(k_i b_i+t)\). Thus van Kampen identifies the genuine filled manifold group with exactly G, and regular fiber with exactly t (up to the chosen orientation). No determinant-only surgery identification is used.

The original fiber circle action extends across the real solid torus as
\[
v\cdot(z,w)=(v^{-\epsilon}z,v^a w),\qquad v\in S^1.
\]
Under the attaching formula the first coordinate is unchanged and the second coordinate multiplies by v, exactly the product fiber action. Its actual isotropy subgroup at z=0 has order a, and outside that core z≠0 is trivial since \(\epsilon=\pm1\). The local orbit disk is parametrized by \(z^a w^\epsilon\) (invariant under the action, each nonzero orbit uniquely determined by this parameter and |z|); at a=1 the core also has trivial isotropy. These are the genuine standard fibred-solid-torus local charts, with no fixed points of the full circle action. Consequently the actual global filled manifold is an ordinary orientable Seifert fiber space over the spherical underlying surface with effective cone orders precisely the \(a_i>1\).

## 2. Actual aspherical orbifold cover detects the regular fiber

Use the classical two-dimensional orbifold results and induced Seifert covering construction, all predating Poincaré: P. Scott, *The geometries of 3-manifolds*, Bull. London Math. Soc. 15 (1983), 401–487, Theorems2.3–2.5 printed pp425–426, and the actual induced Seifert covering construction preceding Lemma3.1 printed p431 and Lemma3.2 printed p432, primary proof text https://bpb-us-w2.wpmucdn.com/sites.uwm.edu/dist/0/158/files/2017/04/Scott.The-Geometries-of-3-Manifolds.1983-1jyfss5.pdf.
The only bad orientable closed sphere orbifolds with cone singularities have one cone or two unequal cones. Our genuine base has at least three effective cones and hence is good. The ordinary two-dimensional orbifold metric theorem and Gauss–Bonnet give its universal orbifold cover as the Euclidean or hyperbolic plane when its orbifold Euler characteristic is nonpositive. Equivalently one may first pass to an actual finite surface orbifold cover; its Euler characteristic is the degree times \(\chi_{\rm orb}\le0\), so its own universal cover is the plane.

Pull back the actual Seifert bundle along this orbifold covering. This is an actual ORDINARY covering of the total Seifert manifold, with locally trivial circle fibration over the covering surface, and degree one on each lifted regular fiber. The local assertion follows in the standard fibred solid torus: untwist its finite cone chart by pulling back to its ordinary base disk, giving a product disk×circle with a free diagonal finite group acting on its total space (the actual coprime exponent \(\epsilon\) guarantees freeness even over the core). Thus the local map is a true ordinary covering, not a branched covering of the 3-manifold; away from the cone charts it is just the product lift. Gluing these genuine local charts along the regular fibers gives the induced covering described in Scott p431. The pulled-back oriented circle bundle over the contractible plane is a genuine product \(\mathbb R^2\times S^1\). A regular fiber generates its fundamental group \(\mathbb Z\), which injects into the genuine filled manifold fundamental group by ordinary covering-space theory. Its image is precisely t, since the regular fiber covering degree was one. Hence t has infinite order.

This proof uses only elementary two-dimensional orbifold uniformization and the actual Seifert cover construction, and invokes no arbitrary simply connected 3-manifold recognition. As a check, Scott Lemma3.2 gives the same regular fiber conclusion from the surjection to the infinite aspherical orbifold group (a manifold actually finitely covered by S³ could not have such an infinite quotient).
