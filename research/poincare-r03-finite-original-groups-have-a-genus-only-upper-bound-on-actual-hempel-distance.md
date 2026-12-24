# Finite original groups have a genus-only upper bound on actual Hempel distance

For each \(g\ge2\) there is a finite number \(D_*(g)\) such that every genuine genus-\(g\) Heegaard splitting of a closed orientable 3-manifold with finite fundamental group has Hempel distance \(<D_*(g)\). This proof does not use geometrization or Poincaré recognition of the closed original. It supplies a genus-dependent cutoff, not an effective small cutoff or a treatment of the lower-distance range.

**Prior theorem and scope of this note.** [Hamenstädt–Jäckel, Theorem 5, physical p. 7](https://arxiv.org/pdf/2206.10438#page=7) already proves the stronger result that sufficiently large Hempel distance gives a hyperbolic metric of volume at least a genus-dependent constant times distance, without Perelman's work or Ricci flow. Their [Theorem 12.1 / Proposition 12.4, physical pp. 98, 101](https://arxiv.org/pdf/2206.10438#page=98) also establish the stronger analytic conclusion in the bounded-combinatorics middle-segment branch. The finite-original cutoff here is an **independent rederivation of a known consequence**, through the stated all-proper central tight/marking controls and the older deterministic negatively curved gluing theorem, with no Einstein-metric correction. No novelty is claimed for the existence of the cutoff.
The input from [the central actual hierarchy theorem](poincare-r03-central-actual-heegaard-hierarchy-markings-force-a-long-uniformly-thick-teichmueller-segment-in-the-finite-branch.md) is a uniformly thick Teichmüller segment on the genuine level, with endpoints close in the curve graph to the fourth and fourth-last slots of an actual closest disk-set tight geodesic. The additional point here is that **both** near-bank inequalities of the deterministic Hamenstädt–Viaggi construction follow on that same segment from the original disk distances, with no assumption of closeness to some other marked gluing.

## 1. Both relative inequalities for the actual original disk sets

Use \(D=d_{\mathcal C}(\mathcal D(A),\mathcal D(H))\). Suppose \(D\ge8\). Let \([Y,Y']\) be the actual marked segment delivered by the central hierarchy theorem and let \(y=\Upsilon(Y)\), \(y'=\Upsilon(Y')\) be its genuine systole classes. Fix uniform constants \(\epsilon_g>0\), \(c_g>0\), \(C\ge0\), \(C_T\ge0\) such that the whole segment is in \(\mathcal T_{\epsilon_g}\), its length is at least \(c_g(D-8)-C_T\), and \(y,y'\) are within \(C\) of curves of the actual slots \(4,D-4\) respectively. Genuine closestness and the multigeodesic distances give
\[
 \begin{split}
  d(\mathcal D(A),y),\ d(\mathcal D(H),y')&\le4+C,\\
  D-8-2C\ \le d(y,y')&\le D-8+2C.
 \end{split}
\]
Here and below \(d=d_{\mathcal C(\Sigma)}\). Neither \(Y\) nor \(Y'\) is a new disk marking of a different bank.

For any \(X\in[Y,Y']\) set \(x=\Upsilon(X)\). [Rafi, *Hyperbolicity in Teichmüller space*, Theorem 6.1, physical p. 19 / printed p. 3043](https://www.math.toronto.edu/rafi/Papers/Hyperbolicity.pdf#page=19), applied on the whole surface, gives
\[
                   d(y,x)+d(x,y')\le d(y,y')+J_g
\]
with a uniformly bounded additive error. The theorem is stated for short marking projections; substituting their systoles changes all three curve-graph distances by a uniform additive amount, since every actual short marking base contains uniformly short curves and its systole is uniformly close to them in the curve graph. On the fixed uniform thick set here this also follows by the bounded-intersection estimate for two curves of bounded length. Thus \(J_g\) can be fixed independently of \(D\) and of \(X\).

The distance between the old full disk sets gives, by chaining through \(x,y'\),
\[
 \begin{aligned}
 d(\mathcal D(A),x)
 &\ge D-d(x,y')-d(y',\mathcal D(H))\\
 &\ge d(y,x)+D-d(y,y')-J_g-d(y',\mathcal D(H))\\
 &\ge d(y,x)+4-3C-J_g\\
 &\ge d(y,x)+d(\mathcal D(A),y)-(4C+J_g).
 \end{aligned}
\]
The first inequality uses the genuine full set distance, not agreement of the nearest disk to \(x\) with the old chosen meridian endpoint. Reversing the segment and the two actual banks gives the identical bound from \(y'\) at every \(X'\in[Y,Y']\). Choose a fixed
\[
                0<\delta\le\min\bigl\{\epsilon_g,\tfrac12,(1+4C+J_g)^{-1}\bigr\}.
\]
Then the whole actual segment is in \(\mathcal T_\delta\) and both displayed relative inequalities have additive defect at most \(1/\delta\). The same fixed thickness and curve-graph constants were chosen **before** decreasing \(\delta\), so there is no dependence of \(J_g\) on the smaller tolerance.

## 2. Use the deterministic gluing theorem on the actual original

Identify the true two banks with standard genus-\(g\) handlebodies in the orientation convention of Hamenstädt–Viaggi. Denote by \(f\) the actual original gluing in this marking; the two full disk sets on the same marked level are exactly \(\mathcal D\) and \(f\mathcal D\). Thus the second inequality from §1 is precisely the required relative inequality for \((f^{-1}Y',f^{-1}X')\) relative to \(\mathcal D\). This follows by changing markings, not by changing \(f\).

Fix \(\xi=1/4\). Use the **deterministic** [Hamenstädt–Viaggi, *Small eigenvalues of random 3-manifolds*, Theorem 5.12, published-version pp. 29–30](https://iris.uniroma1.it/bitstream/11573/1682055/2/Hamenstaedt_postprint_Small-eigenvalues_2022.pdf#page=29). Choose \(h\ge h_{\rm gluing}(\delta,\xi)\) once. The theorem requires \(d(\Upsilon(Y),\Upsilon(Y'))\gg h\), meaning exceeding the fixed threshold from its product-region separation lemma [Lemma 5.10, pp. 26–27](https://iris.uniroma1.it/bitstream/11573/1682055/2/Hamenstaedt_postprint_Small-eigenvalues_2022.pdf#page=26), with its other constants fixed. Both this requirement and the strict length inequality \(d_{\mathcal T}(Y,Y')>2h\) follow for all \(D\) greater than a single genus-only threshold, by the bounds above. Choose the ordered points \(Y<X<X'<Y'\) with \(d_{\mathcal T}(Y,X)=d_{\mathcal T}(Y',X')=h\), which lie in the required range \([h,2h]\). Their end subsegments are \(\delta\)-thick, their two relative inequalities hold by §1, and the opposite end separation is as just checked. These are every hypothesis of the theorem; no random model or pre-existing hyperbolic metric on the closed original is needed.

The theorem glues the actual two convex-cocompact handlebody blocks to the central marked product with attaching maps in the identity and \(f\) classes. It explicitly gives a manifold diffeomorphic to \(M_f\), hence to this very original \(M\), with all sectional curvatures in \((-1-\xi,-1+\xi)\). This is strictly negative. If \(\pi_1(M)\) were finite, its complete universal Riemannian cover would be compact, being a finite cover of the closed original. By Cartan–Hadamard it is diffeomorphic to \(\mathbb R^3\), a contradiction. Choosing \(D_*(g)\) to exceed all the preceding fixed thresholds proves the stated finite-original cutoff without invoking any geometric classification of the filled original.