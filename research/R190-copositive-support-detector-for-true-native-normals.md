# A conditional copositive detector for genuine native normals

Fix an actual compatible old price over one field. Let \(P\) be a complete smooth Hadamard Riemannian manifold sitting isometrically in the old host, \(S\subset P\) finite of positive diameter, and \(q\in \overline{\operatorname{conv}}_P S\). Write \(W=W(S)\) for the scaled old price of the shared diagonal, **not** its metric lower bound. Fix a probability \(p\) on \(S\), and define
\[
 Q_p=2\sum_{i,j}p_i p_jd(s_i,s_j),\qquad
 F_p(x)=\sum_i p_i d(x,s_i), \qquad
 E_p=\frac{W+\sqrt{W(W-Q_p)}}2-F_p(q).
\]
Take a unit native tangent \(n\in T_q P\) with \(c n\in\partial F_p(q)\) for some \(c>0\). Here \(c n\) being a subgradient means
\[
 F_p(x)\ge F_p(q)+c\langle n,\log_q x\rangle\qquad(x\in P).
\tag{1}
\]
It suffices to check the usual first directional derivative inequality at \(q\), since \(F_p\) is geodesically convex. This interpretation also covers a marked \(q=s_i\); when the weighted distance sum is smooth at \(q\) one just tests \(\nabla F_p(q)=c n\).

**Claim.** The native normal probe \(a_t=\exp_q(t n)\), \(t\ge0\), obeys
\[
         \bigl(t-E_p/c\bigr)_+\ \le\ M_S(a_t)\ \le\ t .
\tag{2}
\]
Here \(M_S(a)\) is the controlled-vector capacity in the actual old full price, with physical scale and field unchanged. In particular \(E_p=0\) follows if the two scalar equalities \(W=Q_p\) and \(F_p(q)=W/2\) hold, and this gives the **exact** rate \(M_S(a_t)=t\) for all \(t\ge0\). More generally (2) gives first-order exactness along any sequence of finite \(S,p,c\) in the same actual source for which \(E_p/c=o(t)\) and the stated hull and normal conditions hold. No such saturation of arbitrary curved controllers is proved here.

## Proof

By [Chessa v1 Theorem 1 and Proposition 5](https://hexagonmath.org/pdf/2612.04680v1#page=4), \(M_S(a_t)\) is the minimum distance to a free extra copy over \(S\), in extensions preserving the actual prices in the defining menu. One may retain all of \(P\): first require any finite old sublist containing the defining menu, using that the capacity formula depends only on that menu's full price. Then exhaust a countable dense subset of \(P\) and use a fixed-field pointed limit, retaining the free extra point at its minimizing distance and all old finite prices. The metric completion and geodesic CAT(0) enlargement from [EGT §2.3 and Theorem 4.3](https://mathcommunity.github.io/oai-math-revised/papers/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) retain these old distances and prices. Equivalently the argument below applies to any preserving extension already containing \(P\) and a free point, and this cofinal enlargement shows one may use such an extension to compute \(M_S(a_t)\). Under the usual second-countable smooth manifold convention \(P\) is separable. Each such \(P\)-image is closed by completeness and convex by uniqueness of ambient geodesics.

For any free extra site \(o\), apply the [copositive inequality, Chessa v1 (15)](https://hexagonmath.org/pdf/2612.04680v1#page=11) to the normalized existing masses \(p_i\) and added unnormalized mass \(u>0\) at \(o\):
\[
 W(1+u)^2 \ge Q_p+4u F_p(o).
\]
This gives \(W\ge Q_p\) and, by optimizing \(u\), \(F_p(o)\le (W+\sqrt{W(W-Q_p)})/2\). If \(W=Q_p\), take \(u\downarrow0\). If some marked sites coincide with \(o\), use the same inequality with repeated labels or aggregate masses.

Let \(r=\pi_P o\) be the ambient CAT(0) metric projection. Projection is nonexpansive and fixes every \(s_i\) and \(a_t\); hence \(F_p(r)\le F_p(o)\) and \(d(a_t,o)\ge d_P(a_t,r)\). Importantly, we **do not** assert that \(r\) is free. By (1),
\[
 \langle n,\log_q r\rangle\le E_p/c.
\]
The Cartan–Hadamard hinge comparison, or the CAT(0) angle comparison at \(q\), implies
\(d_P(a_t,r)\ge \|t n-\log_q r\|\).
The distance in \(T_qP\) from \(t n\) to the indicated closed Euclidean halfspace is \((t-E_p/c)_+\). This proves the lower bound for a minimizing \(o\).

For the upper bound, \(W(S\cup\{x\})\) is convex in the last site along actual geodesics by EGT geodesic price convexity, equals \(W\) at each original \(s_i\), and never falls below \(W\) by restriction. Continuity gives \(W(S\cup\{q\})=W\) on the closed geodesic convex hull, so \(q\) is already an old free site and \(M_S(a_t)\le d(a_t,q)=t\). This also shows \(E_p\ge0\) under the hypotheses.

## Why a general native hull detector needs extra hypotheses

Even infinitesimal distance to the old convex hull is not automatically the controlled capacity in arbitrary compatibly priced CAT(0) hosts. Take the real four-arm unit star, with \(S\) the tips of three of the arms, and use the simultaneous minimum price from [Grenfell v1 Theorem 1.1](https://hexagonmath.org/pdf/2612.03435v1#page=1). Then \(W(S)=8/3\). Let \(z_t\) be distance \(t\) along the fourth arm from the branchpoint, \(0<t\le1/3\). At fixed probability mass \(u\in[0,1]\) on \(z_t\), uniform probability on the other three tips maximizes the copositive objective, whose value is
\[
 \frac83(1-u)^2+4u(1-u)(1+t).
\]
The difference from \(8/3\) is \(4u(t-1/3)-4u^2(t+1/3)\le0\). Therefore \(z_t\) is itself free, despite having native distance \(t>0\) to the old hull. Thus \(M_S(z_t)=0\) on this actual fixed old price. This is a branched tree example, not a counterexample for smooth wide product hosts, and (2) is not a general curved gluing theorem.


**Review status.** Independently checked against the primary Chessa, Euclidean geometry and Grenfell theorems, the exact optimization, the projection argument and four-arm minimum-price control. Conditional analytic theorem, not Lean-formalized.
