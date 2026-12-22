# An approximate joint-price selector, and exact mixed germs from exposed line faces

The first lemma is algebraic and keeps the complete old pure prices **exactly**. It does not derive approximate price selection from the equality hypothesis of Chessa v4 Lemma 25.

## 1. Spectral-radius selection with exact pure factors

Let \((\mathscr A,\preceq)\) be a commutative semiring with a Strassen preorder and the usual tensor unit bound \(1\preceq X\) for \(X\ne0\), and let \(\Phi:\mathscr A\to\mathbb R_{\ge0}\) be original-order monotone, normalized, additive and submultiplicative. Let \(\mathscr P\) be any set of designated pure tensors with the exact contextual rule
\[
                   \Phi(PX)=\Phi(P)\Phi(X)\quad(P\in\mathscr P,\ X\in\mathscr A).
\]
Then for every nonzero \(U\), some original-order spectral point \(\varphi\) satisfies
\[
 \varphi\le\Phi,\qquad
 \varphi(P)=\Phi(P)\ (P\in\mathscr P),\qquad
 \varphi(U)=\lim_{k\to\infty}\Phi(U^k)^{1/k}.                \tag{1}
\]
One can include all pure tensors of each registered page in \(\mathscr P\), not just finitely many wires.

Indeed generate a new compatible preorder from the original and the relations, for positive integers \(m,k\),
\[
 mX^k\preceq'\lceil m\Phi(X)^k\rceil,\qquad
 \lfloor m\Phi(P)^k\rfloor\preceq' mP^k
 \quad (X\in\mathscr A,\ P\in\mathscr P).
\]
These are newly *imposed order relations*, not claims of restrictions in the old tensor preorder. A basic context is \(Y\mapsto ZY+W\). Iterated submultiplicativity gives
\(\Phi(mX^kZ+W)\le \lceil m\Phi(X)^k\rceil\Phi(Z)+\Phi(W)\).
The pure contextual identity gives
\(\Phi(\lfloor m\Phi(P)^k\rfloor Z+W)\le \Phi(mP^kZ+W)\).
Here \(\Phi(nZ)=n\Phi(Z)\) follows from additivity and applies also to \(n=0\). Original comparisons in these contexts remain original comparisons. Thus a transitive chain of the basic contexts stays \(\Phi\)-monotone and is itself a compatible preorder. Finite natural-number comparisons have exactly their old order because \(\Phi(n)=n\); in particular one cannot acquire \(1\preceq'0\) and no nonzero is below 0. The original nonnegativity, additive enlargement and upper Archimedean bound \(X\preceq n_X\) remain; the original unit restriction \(1\preceq X\) remains for nonzero X. Nonzero tensors are closed under sum and product by these same conditions. The zero constraints are harmless, and if the duality statement is given for a semiring without zero, restrict to the nonzero part and extend each character by zero.

For clarity the primary formulation used here is [Wigderson–Zuiddam, *Asymptotic spectra: theory, applications and extensions*, Definition 2.4 and Corollary 3.30 (2025)](https://www.math.ias.edu/~avi/PUBLICATIONS/Wigderson_Zuiddam_Final_2025.pdf#page=42): for a semiring with their strong Strassen preorder the asymptotic rank \(\lim_k \operatorname{rank}(U^k)^{1/k}\) is the **maximum** of \(\varphi(U)\) over monotone semiring homomorphisms into the nonnegative reals (positive on the nonzero part). The spectrum is compact: every value lies in the closed interval \([1,n_X]\), the defining homomorphism and order conditions are closed in the product, and the cited duality supplies nonemptiness. Thus the maximizing value is attained. Applying any enlarged-order character to the displayed relations and dividing by \(m\), then \(m\to\infty\) at \(k=1\), forces precisely \(\varphi\le\Phi\), with equality on \(\mathscr P\); conversely such original characters respect all the generators. Finally the enlarged rank of \(U^k\) is exactly \(\lceil\Phi(U^k)\rceil\), since this upper relation was inserted with \(m=1\) and the exponent of the input \(X=U^k\) equal to one, while monotonicity under \(\Phi\) gives the opposite bound. On nonzero inputs \(\Phi(U^k)\ge1\) by the old unit restriction, so the ceiling changes no root limit, which exists by submultiplicativity. This proves (1). No assumption that \(\Phi\) is multiplicative on powers of a mixed tensor is needed.

For the actual R185 relative twist use \(\Phi=\exp(t/\alpha)\) with the usual physical scale \(\alpha\), and \(\Phi(0)=0\). Its full direct sums are additive and every pure factor splits exactly as a contextual factor by O1. For finite binary mixed tests \(E_i\) let \(U=\bigotimes_i E_i\). Suppose the ordinary actual-old-port block matching gives \(t(U^k)/\log2\ge k\sum_i L_i\) for all \(k\), while each pure route supplies an upper metric length \(U_i\). Then (1) gives one physical price preserving the full pure restrictions and with \(\sum_i d_i\ge\sum_iL_i\), since its value on the tensor product is multiplicative. In particular
\[
          0\le U_i-d_i\le\sum_j(U_j-L_j)\quad\hbox{for every }i.       \tag{2}
\]
The R185 multigraph block **lower** proof uses controlled families over the actual common controller at both ports and holds for this repeated product independently of equality with the available geometric upper. Equality with the upper was used in the earlier exact selection step, now replaced by (1). Thus \(L_i\) may be the sum of the two true native capacities, or any rigorously verified lower bounds for those sums. All tests and retained prices coexist; separate per-wire optimizations are not substituted.

## 2. Exact opposing normal germs without finite exact individual capacities

Take the exposed-line-face setting of `atg-r190-line-projection-shadow-and-exposed-line-face-capacity.md`. The old base is smooth Hadamard near the test feet. For one intended probe at an actual exposed face point q, let \(e\) expose the face at scalar level r, and let \(a>0\) be the verified gap ratio of that theorem. Suppose its true unit direction \(n\) has \(\tau=\langle n_H,e\rangle>0\) and the **first-order** support of its transverse component on the face is nonpositive:
\[
 \langle n,\log_q p\rangle\le0\quad(p\text{ in the physical convex face}),\qquad
     \sqrt{1-\tau^2}\le a\tau.                              \tag{3}
\]
The finite whole controller and all its gate/tangent labels are part of the actual relative setup. The direction is allowed to have a longitudinal base component as well as a base component perpendicular to the actual face line.

For the native point \(V(s)=\exp_q(sn)\) the scalar excess is \(T=s\tau\). Write its ordinary first-order base tangent in the smooth \(B\) as \(n_B^\parallel+n_B^\perp\) relative to \(L\). Its shadow \((x(\pi_L b(s)),d_B(b(s),L),u(s))\) is the face point plus
\[
 s(n_B^\parallel,\|n_B^\perp\|,n_H-\tau e)+o(s).
\]
This follows from actual local smooth Fermi coordinates around the complete geodesic \(L\); no smoothness of the optimizing extension is needed. The derivative in this Euclidean shadow has norm \(\sqrt{1-\tau^2}\), and it is a supporting normal because every face tag has zero height coordinate and its remaining displacement is exactly the local logarithm along the old true \(L\times H\) face. Hence its Euclidean distance \(D(s)\) to the face is \(s\sqrt{1-\tau^2}+o(s)\). Inequality (3) of the line-face note now gives
\[
                  s-o(s)\le M_S(V(s))\le s .                \tag{4}
\]
For the lower, scale its infimum variable \(\Delta\) by s. The elementary minimum is continuous in \(D(s)/s\), and at the limiting data the aperture inequality in (3) makes the minimum occur at \(\Delta=0\), with squared value one. This also handles aperture equality without assuming that every finite s satisfies a strict cone condition. The upper is the actual route through the free face foot. For \(a=+\infty\) use the earlier infinite-aperture convention.

Apply (4) to a finite collection of actual proposed opposing-arm tests, with whole old and fresh pure pages registered. Different tests may use different exposed faces and different actual face lines of **one same finite physical S**. For each test its actual two ports lie on fixed real pure unit rays starting at the same shared q. Select the ports at length s on both sides. The block lower plus (2) give a single price with each corresponding \(d_i(s)\ge2s-o(s)\), preserving every requested full pure tensor price. Include the same positive fixed-length endpoints \(h_0\) on all these rays as pure labels throughout, where \(0<s<h_0\). These endpoints, the actual q's, the genuine shared tangent endpoint labels, and the folded sources themselves are fixed independently of s. Use the available reserve factor in the original priced source, not a different old character at different s. CAT(0) convexity of the distance between these two synchronized real rays, both starting at q, gives
\[
        d_i(h_0)\ \ge\ (h_0/s)d_i(s)\ \ge\ 2h_0-o(1).
\]
The actual triangle upper is \(2h_0\). Take a same-field directed limit over enlarged finite pure menus and \(s\to0\). For any finite test roster the maximum of its individual \(o(s)/s\) errors tends to zero (all rates are native to the same source), so choose s after that finite menu and its tolerance. Distances of all fixed mixed labels are bounded by true triangle routes through at least one literal shared anchor, so the full-price compactness is pointed-bounded. Every finite pure tensor is already prescribed over its fixed physical labels on cofinally many stages, and transport continuity retains its exact old or registered pure value. This is the fixed-field relative closure, regardless of the auxiliary normalization of any finite twist. All fixed \(h_0\) wires attain \(2h_0\) simultaneously. Their rays are consequently genuinely opposite at q. This avoids incorrectly lower-bounding the Alexandrov angle by one short finite comparison angle.

Thus real two-sided shared tangent arcs at exposed line faces can use the usual CAT(1) optical unfolding with mixed normals that have a longitudinal base component, provided (3) is checked. It is still a finite relative gate theorem: no arbitrary dense curved seam, no joint positive aperture for an untested optical itinerary, and no full hyperbolic mixed table is inferred.
