# Two actual marked A5 profiles force the original distance-three group to be infinite

Keep the actual genus-two original integral homology sphere and its genuine marked four-power middle quotient
\[
 Q=\langle X,Y\mid X^a,Y^b,(XY^j)^m,(X^kY)^n\rangle,
 \qquad a,b,m,n\ge2.
\]
If **two distinct rows**, even ones with the same four element orders, pass the [exact 19-profile test](poincare-r03-the-actual-four-power-middle-quotient-has-an-exact-nineteen-row-alternating-group-test.md) for this single actual presentation, the **original** fundamental group is infinite. In particular there is no such simply connected original. Conversely the condition that zero or one row passes does not imply finiteness.

## 1. A finite original integral homology sphere allows only one marked orbit

The [actual four-power construction](poincare-r03-the-actual-middle-handlebody-gives-a-four-power-quotient-of-the-original-distance-three-group.md) supplies the genuine surjection \(\pi_1(M)\twoheadrightarrow Q\). Each passing row is a surjection \(Q\twoheadrightarrow A_5\), and different rows are not related by simultaneous conjugation in \(S_5\) on the given \(X,Y\) pair. In fact \(\operatorname{Aut}(A_5)=S_5\) in precisely this action: the five Sylow two-groups are the groups of double transpositions fixing one named letter. The automorphism action on these five groups is faithful, since an automorphism inducing the identity there must preserve the action of every inner automorphism on the five groups, and that inner action is faithful. Conversely conjugation by \(S_5\) induces its entire natural permutation action on these five groups. Thus two such rows remain distinct modulo all automorphisms of \(A_5\). Precomposition with the actual surjection from \(\pi_1(M)\) does not identify the two orbits, since equality up to a target automorphism can be tested after precomposition with any surjection.

The [noncircular finite group dichotomy for integral homology spheres](poincare-r03-the-actual-finite-group-of-an-integral-homology-three-sphere-is-trivial-or-binary-icosahedral.md) says a finite original group is \(1\) or the binary icosahedral group of order \(120\). The former has no surjection onto \(A_5\). In the latter every such surjection has kernel of order two, necessarily the center: an order-two normal subgroup is central, and the center of the binary icosahedral group is its quaternionic \(\{\pm1\}\). All surjections therefore factor through the same quotient and differ only by a target automorphism. This contradicts two passing rows.

## 2. A marked arithmetic control with the usual abelianization gate satisfied

Take the abstract marked tuple \((a,b,m,n;j,k)=(5,5,3,3;2,2)\), without asserting any actual realization. Its four integral relation vectors are \((5,0),(0,5),(3,6),(6,3)\); their maximal minors have absolute values \(25,30,15,15,30,27\), with gcd one. Thus this tuple is not excluded merely by the original abelianization gate.

In the existing 19-row replay the two pairs \(\bigl((12345),(12543)\bigr)\) and \(\bigl((12345),(12453)\bigr)\) are distinct generating simultaneous-\(S_5\) orbit representatives. For both, the scalar orders are \(5,5\) and the entries at residue two of both mixed order profiles are \(3,3\). They both pass this same tuple. Any actual realization with these marked data would therefore have infinite original group. Neither this abstract control nor the proof needs geometrization, an identification of the original group with \(Q\), or a recognition of any original manifold.