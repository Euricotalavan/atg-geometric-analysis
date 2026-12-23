# At most four opposite runs recognize an actual jointly onto genus-two splitting

Let \(A\cup_\Sigma B\) be an actual closed orientable genus-two Heegaard splitting with jointly onto splitting map. In a basis \(a,b\) of \(F_B\) suppose an actual \(A\)-meridian has cyclically reduced word with abelianization \((1,0)\) and at most four \(b\)-runs; a \(b\)-run is a maximal cyclic string of equal \(b\)-letters, with nonempty intervening \(a\)-blocks. There is **no bound** on the lengths of the runs or on the number of diagonal \(a\)-letters. Then the original manifold is \(S^3\). This is a conditional native recognition theorem, not a theorem that a short-run marking exists.

The previously proved two-run Baumslag–Solitar obstruction and the three-run exact root-and-cable recognition are [here](poincare-r03-genus-two-native-short-row-destabilization-and-seifert-closure.md) and [here](poincare-r03-three-b-runs-root-amalgam-and-actual-cable-gate.md), respectively. Zero runs give the primitive \(a\); a single run cannot have exponent sum zero. We prove the whole four-run step independently of any diagonal budget.

## 1. The actual four-run row is forced to be balanced grouped

Since the cyclic abelianization is \((1,0)\), the positive and negative \(b\) step totals are equal. The genuine two-handle attachment is an integral homology solid torus, and its Alexander polynomial is the signed sum of \(a\)-exponents at their cumulative \(b\)-heights. It has positive-sign reciprocity because its value at one is \(1\); see the exact [height calculation](poincare-r03-genus-two-nine-letter-native-rows-by-alexander-height.md). At each strict extreme height below there is only one compulsory nonempty exponent, so neither true extreme cancels.

* If three runs have one sign and the last has the other, orient and rotate to \(+,+,+,-\). Between the extremes there are exactly two distinct internal heights with nonzero coefficients. Reciprocity must exchange the extreme pair and exchange the internal pair (there is at most one fixed height, so two remaining heights cannot be distinct fixed points). The augmentation would be even, impossible.
* Alternating signs are impossible by the [alternating-return theorem](poincare-r03-six-opposite-genus-two-rows-exact-ribbon-exclusion.md), which does not bound the numbers of letters: the already-minimal orientable Whitehead realization gives parallel capped return arcs on the two spots, forcing all nonzero \(a\)-block magnitudes equal, and the number of blocks is even.
* It remains to rotate and orient to positive run lengths \(r,s\), then negative lengths \(t,u\), with \(L=r+s=t+u\). The two extremes have heights \(0,L\), and the internal \(a\)-blocks have heights \(r,u\). If \(r\ne u\), the same reciprocity pairing makes the augmentation even. Thus \(r=u\), and the extreme coefficients coincide, say \(p\ne0\). The sole internal coefficient is \(1-2p\ne0\), so its height is \(L/2\). Consequently \(r=s=t=u=k\) and the word is
\[
 b^k a^m b^k a^p b^{-k}a^n b^{-k}a^p,\qquad
           p,m,n\ne0,\quad m+n+2p=1.
\]
For \(k=1\), [four-opposite genuine twist-exterior recognition](poincare-r03-genus-two-four-offdiagonal-native-rows-recognize-twist-exteriors.md) and its filling argument already give the result.

## 2. Roots of the balanced grouped row for arbitrary diagonal exponents

For \(k>1\), put old \(b_0=b^k\), then substitute old \(b_0=B_0a^{-m}\) in the base free group. This gives
\[
 B_0^2 a^p B_0^{-1} a^{1-2p} B_0^{-1}a^p=1,
 \qquad b^k=B_0 a^{-m}.
\]
Thus the actual attachment group is the twist group \(H_p\) with a \(k\)th root added to \(u_0=B_0 a^{-m}\); those cyclic injections are genuine since \(u_0\) has abelianization one in \(H_p\). The change is an exact group substitution, not a change to the original literal crossing pattern. In the checked twist-knot Wirtinger variables, put \(A_0=XY^{-1}=a\); then \(B_0=Y A_0^{1-p}\), and
\[
                   u_0=Y A_0^j,\qquad j=1-p-m.
\]
Both \(Y\) and \(YA_0=YXY^{-1}\) are genuine meridians up to conjugation.

Here is the trace formula for **every signed \(j\)**. In either the hyperbolic holonomy below or the trefoil modular quotient, \(X,Y\) are chosen of trace two, \(A_0\) has distinct eigenvalues \(\xi,\xi^{-1}\), and \(\xi\ne-1\). By Cayley–Hamilton, \(L_j=\operatorname{tr}(Y A_0^j)/2\) solves the same second-order recurrence in both directions with \(L_0=L_1=1\), hence
\[
        L_j=\frac{\xi^j+\xi^{1-j}}{\xi+1},\qquad
        L_j=\pm1\quad\Longleftrightarrow\quad
           (\xi^j\mp1)(\xi^{j-1}\mp1)=0.
\]
The last equivalence is direct multiplication by \(\xi^{j-1}\); it has no limiting or asymptotic step.

For \(p\ne0,1\), the actual reference twist knot is hyperbolic and two-bridge (the earlier twist-exterior note supplies the exact signed Wirtinger identification). Normalize its faithful complete holonomy to \(X=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)\), \(Y=\left(\begin{smallmatrix}1&0\\-z&1\end{smallmatrix}\right)\). The parameter \(z\) is nonreal: otherwise the group generated by \(X,Y\) preserves the real hyperbolic plane, impossible for a finite-volume hyperbolic three-manifold lattice, as the normal distance from that plane is invariant and the Fermi volume of any positive-area plane patch times the normal half-line is infinite. Thus \(\operatorname{tr}A_0=2+z\) is nonreal, and \(\xi\) is not a root of unity. The formula shows \(u_0\) is parabolic exactly when \(j=0,1\) (it is never the identity by its abelianization); all other \(j\) give loxodromic \(u_0\), because nontrivial elliptics are impossible in the torsion-free discrete holonomy. The [intrinsic hyperbolic-root cable recognition](poincare-r03-fibered-hyperbolic-meridional-root-true-cable-piece.md), including its characteristic-submanifold extension to **nonfibered** hyperbolic companions, excludes any true homology-torus realization for the loxodromic cases and any simply connected filling for the meridional cases. Its meridional filling assertion here uses the classical two-bridge Property P of the recognized reference exterior, not general geometrization of \(M\).

For \(p=1\) use the actual trefoil group with central quotient \(\mathrm{PSL}_2(\mathbb Z)\), and \(X,Y\) the same matrices with \(z=1\). Now \(\operatorname{tr}A_0=3\) and \(\xi>1\). If \(j=0,1\) the root is again meridional, and [the true trefoil-root cable theorem](poincare-r03-three-b-runs-root-amalgam-and-actual-cable-gate.md) rules out its required simply connected filling; that theorem's topological recognition used only the abstract marked root amalgam, not literal three-run intersections. If \(j\notin\{0,1\}\), the displayed positive trace expression is strictly greater than one after dividing by two, since
\(\xi^j+\xi^{1-j}=2\sqrt{\xi}\cosh((j-\tfrac12)\log\xi)\) is strictly greater than its value at \(j=0,1\). The projected root is modular-hyperbolic, so the [nonperipheral trefoil-root obstruction](poincare-r03-nonperipheral-trefoil-root-cannot-be-native-torus-piece.md) rules out the actual piece.

The original normalized cyclic word in each nonzero opposite-letter case is nonprimitive (in rank two the sole primitive conjugacy class of abelianization \((1,0)\) is that of \(a\)), hence disk-busting, giving the actual irreducible incompressible-boundary handle addition as required by these results. The second actual \(A\)-disc gives its genuine torus Dehn filling, whose group is trivial by joint onto. The contradictions for \(k>1\), the \(k=1\) recognized closure and the previously settled fewer-run cases prove the theorem. No bound on the occurrence counts, and no existence of a simplifying marking, is inferred.
