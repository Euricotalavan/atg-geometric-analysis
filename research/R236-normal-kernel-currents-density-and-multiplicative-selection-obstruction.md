# Normal-kernel currents fill the projective current space

**Scope.** This is an obstruction to a multiplicative marked-metric or lamination separation argument. It holds for any nontrivial normal subgroup \(K\) of the fundamental group of a marked closed oriented hyperbolic surface \(\Sigma\) of genus at least two; it does not need a Heegaard realization, surjectivity of a splitting map, or even a torsion-free quotient by \(K\). In the common-kernel application \(K\) is the actual nontrivial normal subgroup. There is no upper bound here on an unnormalized shortest length or on its crossing count.

For each nontrivial \(\gamma\in \pi_1\Sigma\) there is one \(k\in K\) such that
\[
 w_n=[\gamma^n,k]\in K\setminus\{1\},\qquad
 \frac{1}{2n}[w_n]\longrightarrow[\gamma]
\tag{1}
\]
in ordinary unoriented geodesic currents, with closed geodesic multiplicities included. The notation \([w]\) is the counting current of the closed geodesic with its full period, so \([\gamma_0^p]=|p|[\gamma_0]\). In fact the individual unnormalized lengths in every fixed marked metric satisfy
\[
 \ell_m(w_n)=2n\ell_m(\gamma)+2\log|q_m r_m|+o_m(1),
\tag{2}
\]
where \(q_m,r_m\) are the two off-diagonal matrix entries of \(k\) in a frame diagonalizing \(\gamma\) as below. This frame ambiguity does not change their product.

## 1. Exact trace and a bounded path defect

Choose \(k\in K\) not commuting with \(\gamma\). Such a choice exists: otherwise the nontrivial normal subgroup \(K\) is contained in the cyclic centralizer of a hyperbolic surface element. For a nontrivial element \(a\in K\), normality then forces every conjugate of \(a\) to preserve its same axis, so the whole surface group would preserve a line. The stabilizer in the discrete torsion-free surface group is cyclic, impossible. Each commutator \(w_n\) is in \(K\) by normality and is nontrivial because every power of \(\gamma\) has the same cyclic centralizer. In particular this choice of the marked \(k\) works for every marked metric.

Fix one such metric \(m\), put \(L=\ell_m(\gamma)>0\), and choose lifted frames so
\[
 \gamma=\operatorname{diag}(e^{L/2},e^{-L/2}),\qquad
 k=\begin{pmatrix}p&q\\r&s\end{pmatrix}\in\mathrm{SL}_2(\mathbb R).
\]
Neither off-diagonal entry is zero: such a zero would mean \(k\) fixes one ideal endpoint of \(\operatorname{Ax}(\gamma)\). In a discrete hyperbolic surface group different axes cannot share exactly one endpoint (put it at \(\infty\) and conjugate affine maps by powers of a dilation). Hence in that case \(k\) would preserve the whole axis and commute with \(\gamma\). Multiplication gives \(\operatorname{tr}(w_n)=2-(e^{nL/2}-e^{-nL/2})^2qr\); as \(|\operatorname{tr}(w_n)|\sim e^{nL}|qr|\), the hyperbolic trace-length formula gives (2).

Write \(o\in\operatorname{Ax}(\gamma)\). Follow the broken geodesic path
\[
 o\longrightarrow\gamma^n o\longrightarrow\gamma^n ko
 \longrightarrow\gamma^n k\gamma^{-n}o\longrightarrow w_n o .
\]
Its first and third segments, each of length \(nL\), project to \(n\) full directed periods of \(\gamma\) and \(\gamma^{-1}\), respectively. The other two segments both have length \(d_m(o,ko)\). Its total length \(P_n\) therefore satisfies \(0\le P_n-\ell_m(w_n)=O_m(1)\). This is an additive defect, not a bound on the lengths of either geodesic independently.

## 2. Compare the actual geodesic currents

Use global Fermi coordinates \((r,x)\) relative to the actual oriented axis of \(w_n\), with metric \(dr^2+\cosh^2r\,dx^2\). Here \(x\) is signed hyperbolic arclength of the perpendicular foot along that axis, and \(r\) is signed normal distance; their origins can depend on \(n\). Parametrize the broken path by arclength \(\tau\). Equivariance of the foot projection gives \(x(P_n)-x(0)=\ell_m(w_n)\), since the path endpoints differ by the same deck element. Almost everywhere,
\[
 \int_0^{P_n}(1-x')\,d\tau=P_n-\ell_m(w_n)=O_m(1),\qquad
 x'\le \operatorname{sech}|r|\le1 .
\]
For any fixed \(\epsilon,\delta>0\) with \(\delta<1\), the arclength of the set where \(|r|\ge\epsilon\) or \(x'\le1-\delta\) is thus \(O_{m,\epsilon,\delta}(1)\). On the rest, the path tangent has dot product at least \(1-\delta\) with the parallel translate of the oriented forward axis tangent at its normal foot, because this dot product in Fermi coordinates is \(\cosh(r)x'\), and the normalized axial vector is parallel along the normal geodesic.

For any continuous test function on the compact \(T^1_m\Sigma\), this compares the integral along the projected path tangents to the integral along the **oriented** \(w_n\)-orbit. On the good set use uniform continuity, since the projected basepoints and their tangents differ by normal transport over at most \(\epsilon\) and an angle at most \(\arccos(1-\delta)\). The bad set contributes \(O_{m,\epsilon,\delta}(1)\) for fixed test bound. Replacing the path parameter \(d\tau\) in the axis-tangent test by signed \(dx=x'd\tau\) costs at most the test bound times \(\int(1-x')\), also uniformly bounded. The signed integral is exactly the period integral on the true axis, by the primitive of the lifted periodic test function and the actual endpoint difference \(\ell_m(w_n)\); reversals of the foot direction cause no error. Divide by \(2n\), let \(n\to\infty\), then let \(\epsilon,\delta\to0\). The two long projected path pieces were exactly the two opposite directed orbit measures of \(\gamma\), and connectors vanish after division. Thus the normalized oriented \(w_n\)-orbit measures converge to the *half sum* of those two directed orbit measures, with the full arclength mass \(L\) after division. Under the ordinary unoriented-current convention one symmetrizes by averaging a directed orbit measure with its time reversal. In flow boxes this is the familiar correspondence between flow-invariant measures and transverse measures (divide off the flow parameter), with weak convergence preserved. The limit just obtained is exactly \([\gamma]\) in this normalization, proving (1).

## 3. What this rules out, and what it does not

By [Bonahon, *The geometry of Teichmüller space via geodesic currents*, Propositions 2–3 and 14](https://doi.org/10.1007/BF01393996), positive multiples of individual closed curve currents are dense in the current cone, the intersection pairing is continuous, and pairing with a fixed Liouville current \(L_{m_0}\) is length in the marking \(m_0\). Thus the closure of the positive multiples of the individual currents from \(K\setminus\{1\}\) is the **entire** current cone, and the corresponding projective closure contains every projective measured lamination (indeed every nonzero projective current). This still holds in a hypothetical Heegaard branch where each individual nontrivial \(K\)-geodesic fills. In particular for every measured lamination \(\lambda\),
\[
 \inf_{1\ne w\in K}\frac{i(\lambda,[w])}{\ell_{m_0}(w)}=0,
\]
by approximating \(\lambda\ne0\) on the length-one slice and using its zero self-intersection. Also for two fixed marked metrics, the infimum and supremum of \(\ell_{m_1}(w)/\ell_{m_0}(w)\) over \(1\ne w\in K\) equal the corresponding extrema over all nontrivial closed classes. The latter claim already follows from (2), without currents.

Consequently a positive **normalized** intersection or multiplicative length gap based on a Thurston current limit cannot isolate filling K classes from the other curve classes solely by normality, even if pointwise intersection properties distinguish individual words. This does not show \(\inf_K i(\lambda,w)=0\) without normalization, does not put a bounded-length class into a proper carrier, and does not make \(w_n\) shortest. In fact the lengths of the explicit approximants diverge linearly in every fixed hyperbolic metric. Additive sublevel control or geometric information beyond the projective degeneration is needed for an actual shortest-class reduction.
