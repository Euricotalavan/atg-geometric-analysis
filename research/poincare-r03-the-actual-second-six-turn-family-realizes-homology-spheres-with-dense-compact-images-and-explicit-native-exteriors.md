# The actual second six-turn family realizes homology spheres with dense compact images and explicit native exteriors

For every integer \(k\ge1\) there is an actual closed orientable integral homology sphere \(Q_k\) with a genuine genus-three Heegaard comparison, and a bank-preserving orientation-reversing involution with exactly two isolated fixed points. In its actual quotient coordinates the true even rim is
\[
               v_k=\operatorname{red}(T B^k y),\qquad
               T=\texttt{XXYxxyXYY},\quad B=\texttt{XyyxYY}.
\]
Capitals denote inverse letters. The genuine native exterior \(E_k\) has normalized Alexander polynomial
\[
           \Delta_{E_k}(s)=1+2(k-1)^2-(k-1)^2(s+s^{-1}).
\]
For \(k\ge3\) these exteriors are nonfibred, and all the \(E_k\) are pairwise nonhomeomorphic. Each actual ambient group admits a noncyclic \(SU(2)\) representation; for \(k\ge3\) the true original group has dense image in \(SU(2)\), in particular is infinite. The displayed comparison itself is not asserted strongly irreducible or minimum genus. No pairwise distinction of the ambient \(Q_k\), absolute genus beyond \(2\le g(Q_k)\le3\), or arbitrary occurrence theorem is claimed.

## 1. All-\(k\) true paired sphere and embedded scar loop

There is precisely one end simplification in the written product, cancelling the last \(Y\) of \(B^k\) with the closing \(y\). Thus the given cyclically reduced word has length \(n=6k+8\). Use the same true turn-dart convention as in the [first actual six-turn construction](poincare-r03-the-actual-six-turn-extension-realizes-infinitely-many-native-exteriors-with-exact-half-alexander-polynomials.md#1-construct-a-true-plane-rotation-for-every-k): position \(j\) has before/after darts \(2j,2j+1\); the positive dart switches from before to after on a negative letter. Numbering positions from zero and using the ascending and descending runs of \(i=0,\ldots,k-1\), set
\[
\begin{split}
 P_x&=(0,4,(9+6i)_{\downarrow},3,1,(12+6i)_{\uparrow},6),\\
 P_y&=(2,(10+6i)_{\uparrow},(8+6i)_{\uparrow},
                  5,(13+6i)_{\downarrow},7,(11+6i)_{\downarrow}).
\end{split}
\]
Use these positive angular orders at the named scars, and the same orders on the paired inverse darts. The actual quotient bank thus has orientation character \((1,1)\); its true rim is even, with downstairs abelian row \((-1,-1)\). Let \(R\) be the angular permutation on the four named scars and \(E\) pair \(2j+1\) to \(2(j+1)\bmod 2n\).

The exact analytic face check is short. Put \(t=2n-12\). The cycles of \(RE\) are the five fixed cycles
\[
       (1,25,14),(2,8),(3,21,5),(4,24),(6,20),
\]
the seven terminal cycles
\[
       (0,t-1,11),(7,t+3,17),(9,t+11),(10,t+2),
                       (12,t+10),(13,t+7),(16,t+6),
\]
and for each \(j=0,\ldots,k-2\) the following six digons with \(h=16+12j\):
\[
 (h-1,h+12),(h+2,h+13),(h+3,h+16),(h+6,h+17),(h+7,h+20),(h+10,h+21).
\]
In the angular lists an edge sends an outgoing dart to the incoming dart of its next actual letter, then \(R\) goes to the next index in its scar list. Substitution in these lists gives the displayed cycles: equivalently the seven terminal cycles persist with \(t\mapsto t+12\) on adding a block, while their old freed high darts pair into the six new digons with \(h=t\). The five fixed cycles and earlier digons are untouched. This checks every dart by induction, with the explicit twelve cycles at \(k=1\). All six turn-edge pairs between the four scars occur, so the angular graph is connected. The number of faces is \(12+6(k-1)=n-2\), hence the real capped rotation is a sphere. The [standalone exact sphere replay](poincare-r03-actual-second-six-turn-family-physical-sphere-and-marked-cap-replay.js) implements these displayed cycles; the formulas and induction, not a finite number of runs, supply the all-index assertion.

By the [actual sphere-state reconstruction](poincare-r03-an-actual-paired-scar-sphere-state-determines-the-marked-native-pair-up-to-homeomorphism.md) this gives the real quotient handlebody, the real two-sided rim and its true angular scar pairings. The rim is nonseparating since its image in \(H_1\) of the handlebody modulo two is nonzero, so its annulus complement is connected. The actual seam indices
\[
                         (6,1,11,2,9,4,n-6)
\]
give a real embedded circuit. Starting from its initial face, its distinct consecutive actual faces are the cycles with the following dart sets:
\[
 \{0,t-1,11\},\ \{1,25,14\},\ \{4,24\},\ \{3,21,5\},\
              \{6,20\},\ \{7,t+3,17\},\ \{10,t+2\}.
\]
There is one chord in each distinct real face, so they glue to one embedded curve in the reopened seam intervals. Following its true signs gives \(\texttt{XXYYxxy}\), the inverse of \(\texttt{YXXyyxx}\); its primitive degree for \(\phi(x)=-1,\phi(y)=1\) is \(-1\), and it is orientation-odd. Thus the capped boundary is a genuine Klein bottle, and the reconstructed orientation double and actual meridional cap have the required real involution and genuine genus-three banks.

## 2. Actual meridional IHS, Alexander polynomial and compact images

In the actual double, restore the real \(x\)-tree and use \(p=x^2,q=yx^{-1},r=xy\). The true lifted attaching rows are \((-1,-1,0)\) and \((0,0,-1)\). To see their independence of \(k\), the two lifts of \(B\) both start and end on the same sheet and have all three exponent sums zero. The conjugate access shift across the prefix \(T\) therefore changes neither row; the \(k=1\) read gives the stated rows directly. The final adjacent inverse pair may be cancelled before or after this actual cover read. These two rows give the genuine exterior \(H_1=\mathbb Z\), with one unit maximal minor. The true meridian of the double is the square of the real primitive seam word up to sign. The primitive group character \(\phi/2\) of the actual kernel evaluates this meridian at \(\pm1\) and \(p\) at \(-1\); therefore filling kills this entire integral first homology. The closed orientable ambient is an integral homology sphere.

For the genuine quotient Alexander module the meridian degree of \(x\) is \(-1\) and that of \(y\) is \(+1\). In the \(y\)-Fox coordinate the contributions of \(T\) are \(-1-t\), of \(B\) at its starting height zero are \(t^2-1\), and of the last \(y\) at height \(-1\) are \(t^{-1}\). Every \(B\) in \(v_k\) starts at height \(-1\). Thus the actual Fox entry is \(-1+(k-1)(t-t^{-1})\). The divisor \((t^{-1}-1)/(t-1)=-t^{-1}\) is a Laurent unit. The actual centered quotient order with augmentation one is therefore \(1-(k-1)(t-t^{-1})\). The [actual half-Alexander factorization](poincare-r03-the-actual-nonorientable-native-quotient-has-an-integral-skew-reciprocal-fox-polynomial.md), under the genuine substitution \(s=t^2\), gives the displayed norm. For \(k\ge2\) its leading coefficient need not alone certify nonfibredness when \(k=2\): in that case it has absolute value one. In fact the precise nonfibred conclusion from this argument is for **\(k\ge3\)**, when the leading coefficient \((k-1)^2>1\). No fibredness conclusion is asserted here for \(k=1,2\). The polynomial coefficients distinguish all the actual exteriors because a homeomorphism changes the unique primitive character at most by inversion.

Finally the actual seam word is one of the marked choices of the [generic compact quaternion theorem](poincare-r03-the-actual-second-six-turn-marked-family-has-compact-quaternion-witnesses-for-every-index.md), up to inverse. Thus all the actual ambients admit noncyclic compact representations, dense for \(k\ge3\). In particular no ambient here has genus zero or one, whose fundamental groups are cyclic. The actual genus-three construction gives the stated upper bound without deciding stability.

~~~js
const m = {exports: {}};
Function("module", raw)(m);
text(m.exports.run([1,2,3,8,31]));
~~~
