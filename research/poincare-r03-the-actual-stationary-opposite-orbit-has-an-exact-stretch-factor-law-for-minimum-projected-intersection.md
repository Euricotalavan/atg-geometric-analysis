# The actual stationary opposite orbit has an exact stretch-factor law for minimum projected intersection

Keep the genuine genus-two measured page \(Y\), original \(A,B_0\), and actual supported opposite motion \(\phi\) of [the stationary original distance theorem](poincare-r03-one-actual-full-image-hole-has-unbounded-opposite-projection-at-arbitrarily-large-fixed-hempel-distance.md). Put \(P_A=\pi_Y\mathcal D(A)\) and \(P_B=\pi_Y\mathcal D(B_0)\), the entire nonempty bounded old projection sets. Let \(\lambda>1\) be the pseudo-Anosov stretch factor of \(\phi|_Y\). On the marked punctured model of this actual page, choose nonzero expanding and contracting measured laminations \(\Lambda_+,\Lambda_-\), so that \(\phi\Lambda_+=\lambda\Lambda_+\) and \(\phi\Lambda_-=\lambda^{-1}\Lambda_-\). With the old geometric intersection pairing \(i_Y\), set
\[
 m_+=\inf_{\alpha\in P_A}i_Y(\alpha,\Lambda_+),\qquad
 m_-=\inf_{\beta\in P_B}i_Y(\beta,\Lambda_-),\qquad
 \kappa=\frac{m_+m_-}{i_Y(\Lambda_+,\Lambda_-)} .
\]
Both infima are strictly positive and finite, and the ratio is independent of the two choices of positive scale. Then on the original opposite orbit \(\mathcal D(B_j)=\phi^j\mathcal D(B_0)\),
\[
\lim_{j\to\infty}\lambda^{-j}
  \min_{\alpha\in P_A,\,\beta\in P_B} i_Y(\alpha,\phi^j\beta)=\kappa,
\qquad
\liminf_{j\to\infty}\lambda^{-j}
  \min_{a\in\mathcal D(A),\,b\in\mathcal D(B_j)} i_\Sigma(a,b)\ \ge\ \frac{\kappa}{4}.
\]
The first statement is an exact **projected** rate including its coefficient. The second is a lower bound on the actual original intersection minimum, not a claim about its matching upper asymptotic.

## 1. The compact old projective closures avoid the two invariant classes

In this calculation each true old cuff of \(Y\) corresponds to one puncture; essential closed curves and their intersection numbers are unchanged by this marked correspondence. Fix a complete finite-area hyperbolic structure on the punctured surface, with length \(\ell\) on compactly supported measured laminations. It is positive on every nonzero lamination, continuous and homogeneous, and \(\operatorname{PML}(Y)\) is compact, so \(\{\ell=1\}\) is a compact section. Every actual simple essential curve has \(\ell\ge s>0\) for the fixed hyperbolic systole. Use the continuous homogeneous intersection pairing on measured laminations. These finite-type punctured surface conventions are in [Hamenstädt, *Invariant Measures for the Weil–Petersson Flow*, §2, PDF p. 6](https://www.math.uni-bonn.de/people/ursula/fellowtravel.pdf#page=6).

The pseudo-Anosov invariant supports are filling, minimal and uniquely ergodic, including with the genuine punctures kept; see [Hamenstädt, *Geometry of the mapping class groups I*, proof of Lemma 3.3, PDF pp. 18–19 (unique ergodicity at the top of p. 19)](https://arxiv.org/pdf/math/0510116#page=18). In particular a nonzero measured lamination with intersection zero with either is projectively that invariant lamination: a disjoint compactly supported measured lamination has no other minimal component in the complementary disks or once-punctured disks, and the given minimal support has only one transverse measure up to scale.

For any bounded subset \(P\) of vertices of this old curve graph, neither invariant projective class lies in the projective closure of \(P\). Otherwise join a convergent sequence from \(P\) to one fixed genuine vertex of \(P\) by old curve-graph paths of uniformly bounded lengths, and repeat their final vertex to use a common length. Normalize all their vertices by \(\ell=1\) and pass to simultaneous convergent subsequences along this finite path. Neighboring limits have zero intersection, since actual edges are disjointness and repeated vertices also have zero intersection. Starting at the invariant limit, the zero-intersection property propagates the same projective limit along the whole path, contradicting the fixed endpoint's being a simple curve. This is the same finite-chain mechanism as [Abrams–Schleimer, sketch of the proof of Theorem 2.4, PDF p. 6](https://msp.org/gt/2005/9-1/gt-v9-n1-p02-p.pdf#page=6), with the essential punctured-surface facts just verified.

Let \(K_A,K_B\) be the closures of the normalized vertices of \(P_A,P_B\) in the unit section. They are compact. In particular \(i_Y(\nu,\Lambda_+)\) on \(K_A\) and \(i_Y(\mu,\Lambda_-)\) on \(K_B\) have positive minima. Scaling back any true curve multiplies these bounds by its actual length, which is at least \(s\). This proves \(m_+,m_->0\). Finiteness follows by evaluating on any actual vertex of the corresponding nonempty set.

## 2. Uniform scaled intersection gives the exact minimum coefficient

Choose the scales of \(\Lambda_\pm\) so that \(\ell(\Lambda_\pm)=1\) for this proof. For \(\mu\in K_B\) put \(v_j=\phi^j\mu/\ell(\phi^j\mu)\). Invariance of intersection under the mapping class and the exact contracting eigenvalue give
\[
 i_Y(\phi^j\mu,\Lambda_-)=\lambda^j i_Y(\mu,\Lambda_-).
\]
The unit-section values \(i_Y(v_j,\Lambda_-)\) are uniformly bounded above, and \(i_Y(\mu,\Lambda_-)\) is uniformly positive on \(K_B\). Thus \(\ell(\phi^j\mu)\ge c\lambda^j\) uniformly there. The expanding eigenvalue similarly gives
\[
 i_Y(v_j,\Lambda_+)
   =\frac{\lambda^{-j}i_Y(\mu,\Lambda_+)}{\ell(\phi^j\mu)}
   =O(\lambda^{-2j}),
\]
uniformly on \(K_B\). Compactness and the unique zero-intersection invariant class therefore force \(v_j\to\Lambda_+\) uniformly there. The eigenvalue identity then gives
\[
 \lambda^{-j}\ell(\phi^j\mu)
   =\frac{i_Y(\mu,\Lambda_-)}{i_Y(v_j,\Lambda_-)}
   \longrightarrow \frac{i_Y(\mu,\Lambda_-)}{i_Y(\Lambda_+,\Lambda_-)}
\]
uniformly on \(K_B\), because \(i_Y(\Lambda_+,\Lambda_-)>0\). By continuity, uniformly on \(K_A\times K_B\),
\[
\lambda^{-j}i_Y(\nu,\phi^j\mu)
 \longrightarrow
 \frac{i_Y(\nu,\Lambda_+)\,i_Y(\mu,\Lambda_-)}
      {i_Y(\Lambda_+,\Lambda_-)} .
\]
The limiting function on the right is bounded below by a positive constant on this whole compact product. Hence this convergence is also relative \(1+o(1)\), uniformly. By homogeneity the **relative** estimate remains uniform after restoring any actual curve weights. Taking the infimum over the whole \(P_A\times P_B\) now gives exactly the product of the two original infima in the statement, with the same uniform error factor. At each fixed \(j\) the intersection infimum over curve vertices is an actual minimum, since these intersections are nonnegative integers.

Projection on the actual old \(Y\) is equivariant for this actual supported motion, so the opposed projected set is exactly \(\phi^j P_B\). By [the actual old two-clip crossing estimate](poincare-r03-an-actual-projected-gap-forces-exponentially-large-meridian-intersection-and-distinguishes-fixed-distance-outputs.md), for a true original opposite pair realizing the minimum in \(\Sigma\), some two projections have intersection at most four times that minimum plus sixteen. Therefore the whole projected minimum is at most that same quantity. Divide by \(\lambda^j\) and take the lower limit to obtain the stated original bound. All the homology-sphere and fixed original Hempel-distance properties are those of the same actual opposite orbit.
