# R79: A joint spectrum for seven mixed-outer hyperbolic marks

Take the radius-\(1,2\) hyperbolic cross, and retain the center, the four inner marks, and the positive outer mark of each axis. Under the planar price hypotheses of [Chessa v4, Theorem 23](https://hexagonmath.org/pdf/2612.02196v4#page=18), all 21 distances of these seven marks occur in **one** spectral point over each finite prime field, with one physical scale. The two omitted marks are the negative outer marks. This is not the full nine-mark claim, not a theorem on arbitrary CAT(0) gluings, and not a topological result.

The new ingredient is that the normal and two endpoint tests must hold in the same price. Chessa v3's single-wire formula does not supply that.

## Fix the old host and the short seam

Keep a finite restriction of the actual six-mark R75 spectrum, not a price chosen separately for each subset. Its unfolded plane \(P\) contains the short seam of [R77](R77-relative-normal-probe.md), with coordinates \([-z,y_{\rm cap}]\) along the uncapped part of the old \(X\) axis. Set
\[
 A=X_{-z},\qquad B=X_{y_{\rm cap}},\qquad 
 V=(-kt,t\sqrt{1-k^2}),\qquad h=t\sqrt{1-k^2}.
\]
Here \(V\) is the folded apex in \(P\). Its projection to \(AB\) belongs to the interior, by R77. The old gates are \(-t,x_{\rm cap}\) with \(z<t\) and \(y_{\rm cap}<x_{\rm cap}\). Choose
\[
 0<\varepsilon<\min(t-z,x_{\rm cap}-y_{\rm cap}),\qquad
 K_-=X_{-z-\varepsilon},\quad K_+=X_{y_{\rm cap}+\varepsilon}.
\]
Both probes therefore belong to the old planar core, not to the attached tails. Include \(A,B,V,K_-,K_+\) in the old finite set \(B_1\), along with the old marks and the auxiliary sites used in the R77 kite. The second page consists only of the shared labels \(A,B\) and a separate label \(V'\) folded to the physical position of \(V\).

## One simultaneous selection

Write \(J\) for the old physical price. The three binary wires \(V\!-\!V'\), \(K_-\!-\!V'\), and \(K_+\!-\!V'\) use distinct local tensor slots at the **same** new label \(V'\). When evaluating their twists, fold the new label back to \(V\), as in Chessa's definition. Each twist of any product of these wires is then supported in the old plane \(P\); the controller is \(S=\{A,B\}\).

The restriction of \(J\) to \(P\) need not initially be position-homogeneous. Choose an interior point \(p\) of the planar chart and take the small-scale comparison
\[
 J_0(T;\mathbf x)=\lim_{\lambda\downarrow0}
       \frac{J(T;p+\lambda(\mathbf x-p))}{\lambda}.
\]
This is defined on every finite planar placement, since sufficiently small copies fit in the chart. At a co-located placement all nonzero tensor prices vanish. Joint convexity on the line from the co-located placement gives existence of the limit and \(J_0\le J\) on the original chart. The physical width of a planar point set scales by \(\lambda\) exactly, so the planar full-sum identity, transport bound, local monotonicity, multiplicativity in values (additivity in log prices), and convexity pass to this limit. It is degree-one homogeneous about \(p\). Translation invariance follows because the price along any full common-translation line is convex and uniformly bounded by the cost of separating the labels from one common site. Thus \(J_0\) is a geometric functional in the sense of Chessa v4 §5.1. The controlled-vector and coincident-wire inputs are the geometric Lemmas 16.4 and 16.7 cited there; their proofs use the geometric price rules and the finite field. The v4 product proof does not use the reflected diagonal strip input. We use these cited prose results, not independently formalized replacements.

Theorem 23 gives exact additivity for any list of the three wires, including repetitions, with **one** permutation on all the folded second-page slots. The geometric detour values, in distance units, are
\[
 2h,\qquad
 \varepsilon+|A-V|,\qquad
 \varepsilon+|B-V|.
\]
The normal minimizes at the projection. For the left and right probes, minimizing \(|K_\pm-X_s|+|X_s-V|\) on the seam gives the nearer endpoint, since the second term is 1-Lipschitz. These are the normalized log prices (divide the binary wire price by \(\log 2\)). The identical controller width is subtracted for \(J_0\) and \(J\). The comparison \(J_0\le J\) therefore gives the same lower bound for the old folded twist; individually routing each wire through its minimizing seam point supplies the upper bound. This proves exact additivity for all repetitions at **the original** \(J\), not just at its tangent comparison.

To select a point preserving the *whole* \(B_1\), apply the arbitrary-host, one-new-label argument of [Chessa, Hidden permutations and free copies, Lemmas 9–11](https://hexagonmath.org/pdf/2612.04680v1#page=13). One must not use the planar gluing corollary of v4 to assume that nonplanar old prices survive. Here is the precise change to the one-wire selection. Both page factors still separate exactly from a twisted product (Lemma 9). The physical second-page set \(\{A,B,V\}\) is contained in \(B_1\), and the full-sum calculation of Lemma 10 is unchanged, with
\[
 b=W_J(B_1),\qquad
 \alpha=b+W_J(\{A,B,V\})-W_J(\{A,B\})\ge b>0 .
\]
Instead of the powers of one wire in Lemma 11, use the just-proved equality for every finite list in the three-wire family. Consequently \(\exp(t/\alpha)\) is multiplicative on monomials generated by the wires and all page tensors. Its full-sum identity extends multiplicativity to their generated subsemiring. The same extension step of Lemma 11 gives one spectral point whose physical price \(\alpha\log\phi\) matches all these generators. In particular it preserves the entire old price on \(B_1\), the mirrored triangle on \(A,B,V'\), and all three new distances at once.

## Recover the seven marks

The normal wire makes the reflected kite flat by the R77 rigidity argument. Near \(O\), the segment to \(V'\) starts opposite the old positive \(Y\) ray. The distances from \(V'\) to \(O,Y_{+1},Y_{+2}\) are therefore \(t,t+1,t+2\), respectively. The mark \(X_{+1}\) is inside the seam, so its distance to \(V'\) is the specified planar distance.

At the left end, \(d(K_-,V')=\varepsilon+|A-V|\) equals the sum of the two legs through \(A\). Hence those legs concatenate to a geodesic. The old geodesic from \(A\) to \(X_{-1}\) starts with the very same positive-length segment from \(A\) to \(K_-\). The longer concatenation from \(V'\) to \(X_{-1}\) through \(A\) is therefore a local geodesic and hence a geodesic. At the right end use \(K_+,B,X_{+2}\) in exactly the same way. This gives the two exterior apex distances
\[
 1-z+|A-V|,\qquad 2-y_{\rm cap}+|B-V|.
\]
Finally attach at \(V'\) a genuinely priced point tail of length \(1-t\) by [Grenfell's one-point result](https://hexagonmath.org/pdf/2612.03435v1#page=21). Its tip is \(Y_{-1}\). The two exterior distances become \(L,J\) by the defining equations of R75–R76, and the distances to \(O,Y_{+1},Y_{+2},X_{+1}\) become \(1,2,3,L\). The 15 old distances remain unchanged. Thus \(15+6=21\) target distances are realized at one scale.

## Why the two old gates cannot remain fixed in an eight-point extension

Keep either negative inner mark \(N\) and its auxiliary tail gate \(G\) at radius \(t<1\), and let \(P\) be the positive inner mark of the other axis. The present construction has \(d(P,N)=L\) and \(d(P,G)=L-(1-t)\). If an added outer mark \(N_2\) has the required axial distances, then \(O,G,N,N_2\) lie in that order on the same geodesic. Convexity of distance to \(P\) makes the slope from radius 1 to 2 at least the slope from \(t\) to 1, which is already 1. Thus \(d(P,N_2)=L+1>J\). This argument excludes any CAT(0) extension retaining these auxiliary gate data, not just extensions by a second tail. Even if the same gate radius is kept in a redesigned model, its distance to \(P\) must increase by at least \((1-t)(1+L-J)\), by comparing the two secant slopes. This leaves open an extension of the seven **main** marks in a different geometry.

## Scope

This argument uses the finite-field planar inputs of Chessa v4, the R75 off-spine construction, and one priced point attachment. It does not extend a generic spectral point with prescribed metric data alone. It also does not say that every short-seam metric gluing admits a common spectral price, or that one can glue across additional seams incident to the omitted marks. The proof is analytic and algebraic; the full statement has not been checked in Lean.
