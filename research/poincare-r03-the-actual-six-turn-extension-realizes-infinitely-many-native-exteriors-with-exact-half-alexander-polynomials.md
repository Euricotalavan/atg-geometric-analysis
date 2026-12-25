# The actual six-turn extension realizes infinitely many native exteriors with exact half-Alexander polynomials

For every integer \(k\ge1\) there is an actual closed orientable integral homology sphere \(Q_k\) with an actual genus-three Heegaard comparison and an actual bank-preserving orientation-reversing involution having exactly two isolated fixed points. In an actual marked quotient chart its even attaching rim is
\[
                         v_k=AC^k,\qquad
       A=\texttt{XXYxxyXXYxyy},\quad C=\texttt{XYYxyy}.
\]
Capitals are inverses. The true native exterior \(E_k\) in this construction is nonfibred, and under its genuine meridian generator \(s\) its Alexander polynomial is
\[
      \Delta_{E_k}(s)=1+2(k+2)^2-(k+2)^2(s+s^{-1}).
\]
In particular the actual exteriors are pairwise nonhomeomorphic, even without a core mark. The statement does **not** assert that their ambient homology spheres are pairwise nonhomeomorphic, that their displayed genus-three splittings are strong or minimum genus, or that arbitrary comparison designs belong to this family.

On the subfamilies \(k\equiv1\bmod3\) and \(k\equiv2\bmod5\), the actual \(\pi_1(Q_k)\) is infinite and admits an epimorphism to \(2I\) in \(SU(2)\).

## 1. Construct a true plane rotation for every \(k\)

Number the positions of the word from zero; its length is \(n=12+6k\). At a positive scar take its literal angular position list as follows. In a list \((a+6i)_{\uparrow}\), \(i\) runs from 0 to \(k-1\), and in \((a+6i)_{\downarrow}\) it runs in reverse order:
\[
\begin{split}
 P_x&=(0,6,4,(15+6i)_{\downarrow},9,3,7,1,(12+6i)_{\uparrow}),\\
 P_y&=(2,8,(14+6i)_{\uparrow},10,(16+6i)_{\uparrow},
                    5,(17+6i)_{\downarrow},11,(13+6i)_{\downarrow}).
\end{split}
\]
At position \(j\), use darts \(2j,2j+1\) respectively before and after its letter. The positive dart is \(2j\) for a positive letter and \(2j+1\) for a negative letter. Both scar pairs are odd and so the inverse-scar list uses the same order on the paired dart of each position. Indeed the abelian row of \(v_k\) is \((-1,1)\); the stated chart makes its real orientation character \((1,1)\), and the rim itself is orientation-even. Its one cyclic word prescribes the literal edge involution \(E\) pairing \(2j+1\) with \(2(j+1)\bmod 2n\). Write \(R\) for the indicated angular permutation at the four actual disks.

Here is an all-\(k\) sphere check, rather than a bounded list of plausible rotations. Put \(t=2n-12\). The cycles of \(RE\) consist of the nine fixed cycles
\[
 (2,13),(3,16),(4,25),(5,15,28),(6,17),(8,14),(18,29),(19,32),(22,33),
\]
the seven terminal cycles
\[
 (0,t-1),(1,24,t+2),(7,t+6,20),(9,t+10,11),
                        (10,t+7),(12,t+11),(21,t+3),
\]
and for each \(j=0,\dots,k-2\) the following six digons with \(T=24+12j\):
\[
 (T-1,T+12),(T+2,T+13),(T+3,T+16),(T+6,T+17),(T+7,T+20),(T+10,T+21).
\]
These formulas follow directly by sending a dart across its turn edge and going to the next position in its scar's stated cyclic list. Equivalently on adding a block, the seven terminal formulas use \(t+12\) and the old terminal positions not used by them become the six displayed digons with \(T=t\); the other nine cycles and existing digons are unchanged. The listed disjoint cycles account for every dart and number \(16+6(k-1)=n-2\). The graph is connected: all six pairs on the four named scars are present (opposite \(x\)-pair multiplicity 3, opposite \(y\)-pair \(2k+1\), and all four cross-pair multiplicities \(k+2\)). Thus the capped angular orders give a sphere by Euler characteristic. Reverse all four cyclic orders to use the mirrored actual sphere below. This is equally spherical because \(R^{-1}E=E(RE)^{-1}E\). Reversing the orders on both members of each scar pair keeps the required matched signs.

The [actual sphere-state reconstruction theorem](poincare-r03-an-actual-paired-scar-sphere-state-determines-the-marked-native-pair-up-to-homeomorphism.md) produces the actual nonorientable handlebody and embedded two-sided rim, with the actual positive and negative seam intervals. The rim is nonseparating on its boundary: its nonzero image in \(H_1\) of the handlebody over \(\mathbb F_2\) already precludes a separating two-sided boundary curve. Hence cutting the actual rim annulus leaves a connected surface. In the mirrored rotation an actual embedded seam circuit traverses the seam indices
\[
                     (6,1,8,3,n-3,5,n-1).
\]
To check the real disk chords, the seven distinct visited faces, given as sets of mirrored darts in traversal order from the initial one, are
\[
 \{0,11\},\ \{1,14\},\ \{4,15\},\ \{5,18\},\
 \{8,19,t+5\},\ \{9,t+8\},\ \{10,12,t+9\}.
\]
These are respectively the images under \(E\) of the first-orientation face cycles containing \(12,2,3,6,7,10,9\). In each face there is just the one actual joining chord. The seam signs read \(u=\texttt{XXYxxyy}\), of degree \(+1\) for the primitive downstairs homomorphism \(\phi(x)=\phi(y)=1\). The circuit is orientation-odd, and extends into the actual capped Klein boundary without change. The reconstruction theorem now provides the genuine orientation double, its true primitive meridional cap, and the actual genus-three comparison with the indicated involution. In particular this is not a claim that an arbitrary algebraic rim has an actual representative.

## 2. Exact homology and Alexander distinctions

The true \(x\)-tree basis upstairs is \(p=x^2,q=yx^{-1},r_0=xy\) because both downstairs generators are odd. In the two real lifted \(A\) reads the exponent rows in this basis are
\[
                           (0,1,0),\qquad(-1,0,1).
\]
In each lifted read of \(C\) the row is zero and the sheet returns to its starting point. These are direct actual Schreier traversals; the [small standalone replay](poincare-r03-actual-six-turn-scar-extension-and-alexander-replay.js) displays the exponents. The two genuine lifts of the added 2-handle thus give exterior first homology exactly \(\mathbb Z\), with no torsion (a unit maximal minor), generated by the image of \(p\). The actual meridian is \(u^2\) up to inversion in the orientation double, by the [marked peripheral square theorem](poincare-r03-the-actual-klein-boundary-scar-word-recovers-the-native-meridian-square-and-original-group.md). The primitive map on the real orientation kernel is \(\phi/2\); it takes \(p\) and \(u^2\) to \(1\). The true cap therefore kills the full integral first homology. The closed orientable \(Q_k\) is an integral homology sphere by duality.

For the actual quotient cyclic cover the \(x,y\) boundary entries are \(t-1,t-1\), with kernel generated by \((-1,1)\). Its true \(\beta\)-Fox entry in the \(y\)-position is the sum of the entry for \(A\) and \(k\) copies of the entry for \(C\), as both words have zero net degree. They are respectively \(-2t^{-3}+t^{-2}+2t^{-1}\) and \(-t^{-3}+t^{-1}\). Thus the centered actual quotient order is \(1+(k+2)(t-t^{-1})\) and, by the [genuine half-Alexander factorization](poincare-r03-the-actual-nonorientable-native-quotient-has-an-integral-skew-reciprocal-fox-polynomial.md), the actual norm with \(s=t^2\) is the asserted \(\Delta_{E_k}\). A fibred knot exterior in an integral homology sphere has monic Alexander polynomial, since its module is the integral homology of its actual compact fibre with invertible monodromy. The leading coefficient here has absolute value \((k+2)^2>1\). The distinct normalized polynomials also distinguish the exteriors: any homeomorphism takes the unique primitive first homology character to itself up to sign, which does not change a normalized symmetric polynomial.

The chosen chart actually gives an absolute cyclic Whitehead minimum in the quotient free group, if wanted independently of any geometric strength. The four turn-edge multiplicities above give a cut difference zero for a singleton side or its inverse complement, \(2k+1\) for the two-vertex cuts with an \(x\) multiplier, and \(3\) for those with a \(y\) multiplier. Thus no Whitehead move shortens the cyclic word. The single-word minimum theorem gives absolute minimality, not strong irreducibility of the level.

## 3. Two infinite congruence subfamilies

For \(k\equiv1\bmod3\), use the \(A_5\) and projective \(\mathbb F_7\) generator images in the first row of the [genuine twenty-one-letter image proof](poincare-r03-the-actual-twenty-one-contact-scar-residues-have-noncyclic-su2-images-and-infinite-original-groups.md). For \(k\equiv2\bmod5\), use the genuine generator images in the fourth row of the [twenty-five-letter theorem](poincare-r03-the-actual-twenty-five-letter-even-rim-forces-a-cancelling-pair-or-five-marked-infinite-residues.md). In these pairs of images \(C^3=1\) and \(C^5=1\), respectively, which the standalone checks in both targets. Since the physical \(u=\texttt{XXYxxyy}\) stays the same in the chosen chart, the same relations \(u^2=1,v_k=1\) hold in these targets and the image on the three actual orientation-kernel generators is unchanged and onto. The actual \(A_5\) epimorphism lifts to \(2I\) and the actual projective epimorphism over 7 or 11 forces \(\pi_1(Q_k)\) infinite, by the same genuine image proof. No group conclusion is drawn about the other congruence classes by this argument.

~~~js
const m = {exports: {}};
Function("module", raw)(m);
text(m.exports.run([1,2,3,17]));
~~~
