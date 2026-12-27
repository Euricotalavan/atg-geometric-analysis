# An actual finite action with a negative element in the nonstandard simply connected row has order two

**R610 — a finite-action consequence of the actual cyclic nonfree recognition and linking forms.** Let a finite group \(F\) act faithfully and smoothly on a supplied genuine closed connected orientable irreducible simply connected three-manifold \(Q\), and suppose some element reverses its orientation. If \(Q\) is not the independently known sphere, then
\[
                  F=C_2
\]
and its nonidentity action is orientation-reversing, with exactly two isolated fixed points. In particular a supplied faithful finite action which contains both a nonidentity positive element and a negative element recognizes this actual source as the known sphere. The theorem does not supply an action on an arbitrary source, nor recognize the residual isolated-point negative involution.

## 1. All negative elements have order two; genuine free positive cycles have order at most two

Write \(F^+\) for the orientation-preserving subgroup. Every nonidentity element of \(F^+\) acts freely in the nonstandard row: otherwise its own actual positive nonfree cyclic subgroup satisfies [Boileau–Porti 1998, Corollary 1, p. 3](https://arxiv.org/pdf/math/9805073#page=3), with no incompressible torus in the actual irreducible simply connected closed source. The resulting geometry is spherical by simple connectivity and compactness. This is precisely the previously verified pre-Poincaré nonfree cyclic recognition on an actual action, not on an arbitrary finite fundamental group recipient.

Every negative element \(r\) of \(F\) has a fixed point, since its ordinary Lefschetz number on the actual simply connected oriented closed \(Q\) is \(1-(-1)=2\). Its square \(r^2\) is positive and fixes that same point. Thus \(r^2=1\) in the nonstandard row, and \(r\) is an involution. Fix one such \(r\). For any \(u\in F^+\), the element \(ru\) is negative and likewise has square one, so
\[
                         rur^{-1}=u^{-1}.
\]
In particular \(r\) normalizes every actual positive cyclic subgroup \(\langle u\rangle\), by inversion.

Choose a nonidentity \(u\) of order \(d\). Its genuine cyclic subgroup acts freely, so the actual ordinary quotient \(P=Q/\langle u\rangle\) is closed oriented connected, with true fundamental group \(C_d\) since the upper cover is simply connected. Thus \(P\) is a rational homology three-sphere with integral \(H_1(P)=C_d\). The actual negative \(r\) induces a well-defined orientation-reversing diffeomorphism \(\bar r:P\to P\), because it normalizes the acting subgroup. Its action on this actual fundamental group and first homology is inversion: the monodromy of a loop lifted to endpoints differing by \(u^j\) is transported by \(r\) to endpoints differing by \(r u^j r^{-1}=u^{-j}\), with any basepoint change immaterial in the cyclic group.

The nonsingular torsion linking pairing of the actual oriented rational homology sphere is
\[
                  \ell:H_1(P;\mathbb Z)\times H_1(P;\mathbb Z)
                                 \longrightarrow \mathbb Q/\mathbb Z.
\]
For precision its nonsingularity here follows directly from the coefficient sequence \(0\to\mathbb Z\to\mathbb Q\to\mathbb Q/\mathbb Z\to0\). Its connecting map \(H^1(P;\mathbb Q/\mathbb Z)\to H^2(P;\mathbb Z)\) is an isomorphism, since \(H^1(P;\mathbb Q)=H^2(P;\mathbb Q)=0\). Integral Poincaré duality identifies \(H_1(P;\mathbb Z)\) with \(H^2(P;\mathbb Z)\); evaluation \(H^1(P;\mathbb Q/\mathbb Z)\cong\operatorname{Hom}(H_1(P;\mathbb Z),\mathbb Q/\mathbb Z)\) then gives the nonsingular bilinear pairing (up to the conventional global sign). This construction also proves its orientation-reversal identity \(\ell(\bar r_*a,\bar r_*b)=-\ell(a,b)\), by naturality of the connecting map, the sign of the fundamental class in duality, and naturality of evaluation.

For any generator \(v\) of this actual cyclic \(H_1(P)=C_d\), nonsingularity means that \(\ell(v,v)\) has order exactly \(d\) in \(\mathbb Q/\mathbb Z\): its evaluation on all other multiples of \(v\) must give a character of order \(d\). By the actual inversion marking of \(\bar r\), bilinearity and orientation reversal give
\[
                 \ell(v,v)=\ell(-v,-v)=-\ell(v,v).
\]
Therefore \(d\mid2\). This argument uses precisely the free positive cyclic ordinary quotient and its actual negative normalizer; no spherical recognition of that quotient is needed.

Every element of \(F^+\) consequently has exponent dividing two. Such a finite group is elementary abelian: for any two elements \(a,b\), the relation \((ab)^2=1\) implies \(ab=ba\). We show that even rank one is impossible in the presence of \(r\).

## 2. The actual Borel dimension contradiction

Recall the classical global Borel dimension formula for an elementary abelian \(p\)-group \(E\) acting on a mod-\(p\) homology \(n\)-sphere. Denote the dimension of its fixed-set homology sphere by \(n(E)\), with \(n(E)=-1\) for the empty set; use the same convention for the fixed sets of its subgroups. Then
\[
 n-n(E)=
 \sum_{\substack{J\le E\\[E:J]=p}}\big(n(J)-n(E)\big).
\]
This is the pre-Poincaré theorem of A. Borel, *Seminar on Transformation Groups*, Annals of Mathematics Studies 46 (1960), Chapter XIII §2, Theorem 2.3, on elementary abelian actions on cohomology spheres; see also its explicit statement and application in [I. Mundet i Riera, *Finite group actions on homology spheres and manifolds with nonzero Euler characteristic*, §6, formula (3), physical p. 12](https://arxiv.org/pdf/1403.0383#page=12). The latter reproduces the classical exact global formula, with the empty-set convention and the smooth finite action hypotheses. We use only this classical formula, not later 3-manifold geometrization. Each action here is smooth on the actual integral homology three-sphere \(Q\), hence also a mod-two homology sphere, and its fixed loci have precisely the dimensions used below.

If \(F^+\) had rank at least two, it would contain an actual \(E=C_2^2\) acting freely on \(Q\). All three subgroup involutions would be positive and free, as proved in §1, and the whole \(E\)-fixed set would be empty. The formula gives \(3-(-1)=3((-1)-(-1))\), namely \(4=0\), contradiction. Thus \(F^+\) is trivial or \(C_2\).

Suppose \(F^+=\langle u\rangle=C_2\) nontrivially. Its order-two generator is positive and free. Because \(r\) inverts \(u=u^{-1}\), they commute, so the actual faithful subgroup \(E=\langle u,r\rangle\) is \(C_2^2\). The fixed set of this entire subgroup is empty (it contains the free involution \(u\)). Its two other nonidentity elements \(r,ur\) are negative involutions. By [the actual negative involution theorem](poincare-r03-an-actual-orientation-reversing-involution-of-a-nonstandard-simply-connected-prime-has-exactly-two-isolated-fixed-points.md), their fixed sets each consist of exactly two isolated points in this nonstandard row, so the two fixed dimensions are zero. The third fixed dimension is \(-1\) for the free \(u\). Applying the same Borel dimension formula now gives
\[
                   3-(-1)=((-1)-(-1))+(0-(-1))+(0-(-1))=2,
\]
i.e. \(4=2\), contradiction. Therefore \(F^+\) is trivial, and the orientation character \(F\to\{\pm1\}\) is a bijection because \(F\) has a negative element. It follows that \(F=C_2\) with the indicated genuine negative fixed-point register. This leaves the sole actual negative involution with two isolated points open and does not infer any finite symmetry from an arbitrary simply connected source. \(\square\)
