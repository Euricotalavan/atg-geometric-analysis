# The actual short common-kernel coinvariant filtration recovers original group growth

Let \(M=A\cup_\Sigma B\) be an actual closed oriented integral homology sphere of original Heegaard genus \(g\ge2\). Write \(G=\pi_1(\Sigma)\), let \(K\) be the actual common kernel, \(H=G/K\) the actual joint deck group, and \(Q=\pi_1(M)\). Fix any smooth Riemannian metric \(d\) on the original \(\Sigma\) and use its actual lifted metric on the common-kernel cover \(X=\Sigma_K\). For \(L\ge0\) let
\[
 \rho_d(L)=\dim_{\mathbb Q}
 \operatorname{span}\bigl\{\text{image in }H_1(X;\mathbb Z)_H\otimes\mathbb Q
        \text{ of an actual closed rectifiable }X\text{-loop of length }\le L\bigr\}.
\]
This counts the span of short-loop **coinvariant homology classes**, not short normal generators or all short words. Choose the word metric of \(Q\) from the union of the images of two actual bank free bases; let \(\beta_Q(n)\) be its radius-\(n\) ball cardinality. There are fixed constants \(C\ge1,D\ge0\), depending on the actual metric and markings, for which
\[
 \frac{\beta_Q(n)-D}{C}\ \le\ \rho_d(Cn+C)
 \quad(n\in\mathbb Z_{\ge0}),\qquad
                \rho_d(L)\ \le\ C\,\beta_Q\bigl(\lceil CL+C\rceil\bigr)
 \quad(L\ge0).
\]
In particular this actual filtered invariant records the word growth of an infinite \(Q\) up to the usual linear scale changes and multiplicative comparison. If \(Q\) is finite the rank instead eventually attains the exact value \(|Q|(g-1)^2+2g-2\). The constants are not genus-only, and this supplies no bound on a first short class under simple connectivity or on the normally generating length cutoff.

## 1. Exact finite-radius upper bound using the original relative mapping cylinder

Use the actual joint cover \(Z=(X_A^Q\times X_B^Q)/\operatorname{diag}Q\) of the two original bank roses, as in [the original deck calculation](poincare-r03-original-common-kernel-coinvariants-detect-finiteness-without-a-virtual-cover.md). Its actual universal cover is the product of the two free-group trees. Give \(\Sigma\) its one-vertex standard cellular model and choose a based cellular map \(f:\Sigma\to Z\) inducing the actual \(G\to H\): use fixed cellular paths for the surface generators, then fill the original surface relator in \(Z\). The compact cellular surface uses finitely many cells in this locally finite cover. Write \(C_f\) for its mapping cylinder with the source surface at its initial end. The universal \(H\)-cover \(\widehat C_f\) retracts up to homotopy onto the contractible universal cover of \(Z\); the full preimage of the initial source is the connected original \(X\), since \(G\to H\) is onto.

Here is the precise integral relative homology identification. The cellular chains \(C_*(\widehat C_f,X;\mathbb Z)\) are free over \(\mathbb Z[H]\); their degree-zero and degree-one homology vanish and their degree-two homology is \(H_1(X;\mathbb Z)\), by the relative sequence for this pair. The first differential onto the free degree-zero group therefore splits, and its kernel is projective. The second differential onto that kernel also splits. These splittings show that taking deck coinvariants preserves the two lower differential kernels in the required degrees. Thus projection induces the genuine isomorphism
\[
 H_2(\widehat C_f,X;\mathbb Z)_H
                 \ \cong\ H_2(C_f,\Sigma;\mathbb Z).
\]
Explicitly degree two on both sides is the coinvariant of the upstairs degree-two cycle group modulo the image of the coinvariant degree-three chain group, using the two splittings and right exactness of coinvariants. The left side is \(W_H=H_1(X;\mathbb Z)_H\) by the actual relative boundary map. The natural map \(H_2(Z;\mathbb Z)\to H_2(C_f,\Sigma;\mathbb Z)\) is therefore the geometric quotient by the true surface class, as in the five-term sequence. We will use its cellular representatives, not merely dimensions.

For a short \(X\)-loop, project to the original surface and base it at the chosen vertex using a path of length at most \(\operatorname{diam}(\Sigma,d)\); conjugation has no effect on its \(W_H\) class. A word of length at most \(c_1L+c_2\) in the fixed surface generators represents that based class. This is the ordinary compact-cover quasi-isometry: the actual surface group acts properly and cocompactly on its complete universal metric cover, and the lifted based loop bounds the displacement there by \(L+2\operatorname{diam}(\Sigma,d)\). Thus its chosen actual cellular surface path \(c\) maps to a cellular \(Z\)-loop with at most \(c_3L+c_4\) edges, using the fixed cellular image paths. It lies in \(K\), so this latter loop lifts to a true closed path in the product of free-group trees.

The two coordinate paths of the lifted path span actual finite subtrees, containing their fixed origin vertices; every vertex of each subtree is at most \(c_3L+c_4\) tree edges from its origin. The finite product of these subtrees is contractible, so the lifted path bounds an integral cellular two-chain \(F\) in that product. A product vertex \((u,v)\) in those subtrees has relative address \(q_A(u)^{-1}q_B(v)\) in \(Z\), with \(Q\)-word length at most \(2(c_3L+c_4)\), using the two chosen bank bases. The same address bound applies to the positively based initial vertices of all projected squares of \(F\); each square has one of the \(g^2\) ordered pairs of old labels.

In this IHS case \(H_1(\Sigma;\mathbb Z)\to H_1(Z;\mathbb Z)\) is an isomorphism by the actual pure exponent calculation in [the integral original coinvariant result, §2](poincare-r03-original-common-kernel-coinvariants-detect-finiteness-without-a-virtual-cover.md). Hence the cellular one-cycle \(c\) bounds some integral cellular two-chain \(D_c\) on the fixed original \(\Sigma\). There is no bound needed on its coefficients; the cells in its support range only over the fixed finite surface. In the lifted mapping cylinder the lifted \(X\)-cycle and its cap \(F\), joined by their true cellular cylinder, give the relative two-class whose actual relative boundary is that \(X\)-cycle. On projecting, subtract the source cap \(D_c\) along the cylinder. The resulting absolute class is represented on \(Z\) by the cellular chain
\[
                          (\text{projection of }F)-f_\#(D_c).
\]
For an exact sign convention, use relative cellular mapping-cone notation \((z,c)\) with differential \((dz-f_\#c,-dc)\): the relative cycle \((F_{\rm proj},c)\) differs from the absolute cycle above by \(d(0,-D_c)=(f_\#D_c,c)\). Under the proved relative isomorphism this represents the image of the given old short loop, up to the common boundary sign. Thus the only possible extra support comes from the fixed finite image of the original surface cells. All short-loop coinvariant classes are now represented by two-cycles in the span of at most \(g^2\beta_Q(\lceil c_5L+c_6\rceil)\) actual squares of \(Z\). This bounds the dimension of their image in the quotient, giving the required upper bound.

## 2. One fixed actual opposite pair gives the lower bound

Choose any one fixed pair \(d_i,e_j\) of genuine nonseparating opposite disk rims from complete disk systems. Its original product torus at shift \(s\in Q\) is detected by the same nonzero tensor \(X_i\otimes Y_j\) on the product of the roses, as in [the actual whisker theorem, §§1–2](poincare-r03-whisker-variation-of-actual-opposite-meridian-commutators-detects-simple-connectivity.md). Keep the finite actual initial vertex sets \(L_A,L_B\subset Q\) along its two true graph-cover lifts. The corresponding address support is contained in
\[
                              E_s=L_A^{-1}sL_B .
\]
For a fixed shift \(t\), at most \(|L_A|^2|L_B|^2\) different \(s\) can satisfy \(E_s\cap E_t\ne\varnothing\): every such equality expresses \(s=x{x'}^{-1}t\,y' y^{-1}\) with \(x,x'\in L_A\) and \(y,y'\in L_B\). A fixed cellular representative of the surface fundamental class has finite support; at most a fixed finite number of shifts meets its addresses. Omit these. Among the remaining elements in the actual radius-\(n\) ball of \(Q\), greedy selection therefore retains at least
\[
                 \frac{\beta_Q(n)-D_0}{|L_A|^2|L_B|^2}
\]
pairwise address-disjoint shifts, whenever the numerator is positive. Their torus cycles are individually nonzero and independent modulo the fixed surface class, since their actual supports are disjoint from one another and from that class. They thus give that many independent original \(W_H\)-classes by the actual five-term quotient.

Fix once and for all actual based surface loops projecting to the finitely many chosen generators of \(Q\) under \(G\to F_B\to Q\). For a shift \(s\) in the radius-\(n\) ball, concatenate at most \(n\) of these loops and their inverses to obtain an actual relative basing word \(w_s\) of length at most \(c_7 n\) in the fixed original metric. The true commutator \([d_i,w_s e_j w_s^{-1}]\) is realized on the original surface by following these exact oriented based rim paths and whisker. Its rectifiable length is at most \(2\ell(d_i)+2\ell(e_j)+4c_7 n\). It belongs to the actual common kernel and therefore lifts closed to the genuine metric \(X\). The ordered torus/transgression identification of the cited whisker theorem identifies its coinvariant class with the exact selected shift. This proves the claimed lower bound after increasing \(C,D\).

When \(Q\) is finite, \(W_H\) has the exact finite rank previously stated. It is spanned by the images of actual loops in \(X\); select a finite set spanning its rationalization and take the maximum of their actual rectifiable lengths. This shows eventual attainment. Nothing here gives a genus-wise bound on that metric scale.