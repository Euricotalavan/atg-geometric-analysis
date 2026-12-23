# A true three-fold bridge chart identifies its original mod-three level with the marked double reduction

Take an actual simple degree-three knot bridge presentation of an original Heegaard splitting \(M=A\cup_\Sigma B\). In its genuine regular \(S_3\)-closure write \(Y\) for the total space, \(X=Y/C_3\) for the ordinary double, and \(M=Y/\langle s\rangle\) for the original irregular total, with the actual point stabilizer \(s\). Write \(E,S,\Sigma\) for their three actual lifted levels, and let \(\chi\in H^1(S;\mathbb F_3)\) be the nonzero character of the genuine unbranched \(E\to S\), with a specified generator of its deck rotations. Denote by \(b_\chi\in H_1(S;\mathbb F_3)\) its symplectic dual, with \(\chi(x)=\omega_S(x,b_\chi)\).

There is a natural symplectic identification
\[
                   \ker\chi/\langle b_\chi\rangle\ \simeq\ H_1(\Sigma;\mathbb F_3)
\]
which carries the two genuine ordinary double meridian Lagrangians reduced by \(\langle b_\chi\rangle\) to the two genuine original meridian Lagrangians. In particular, with the actual closed rotation character again denoted \(\chi\),
\[
 0\ \longrightarrow\ H_1(M;\mathbb F_3)\
          \longrightarrow\ H_1(X;\mathbb F_3)\
          \xrightarrow{\ \chi\ }\ \mathbb F_3\ \longrightarrow\ 0.
\]
Thus the ordinary auxiliary double of **every** such chart of an original mod-three homology sphere has exactly one nonzero \(3\)-primary cyclic summand, not two. This sharpens the necessary rank-two allowance of [the earlier marked linking-transfer estimate, §2](poincare-r03-the-actual-dihedral-closure-has-a-marked-homology-and-linking-transfer-gate.md) at \(p=3\), without recognizing a homeomorphism type. For background, [Hempel, Corollary 3.8, PDF p. 16](https://msp.org/pjm/1984/112-1/pjm-v112-n1-p07-s.pdf#page=16) computes irregular triple homology by a Fox matrix and a comparison away from 3-torsion; [Davis, Theorem A and §1, PDF pp. 2–3](https://jfdavis.pages.iu.edu/papers/d_dihedral.pdf#page=2) treats symmetric homology presentations for dihedral covers. The calculation here follows the two original disk sublattices at the same time through the actual level covers.

## 1. The true cyclic lift and reflection filtration

By the [actual three-fold closure, §1](poincare-r03-the-three-fold-galois-closure-branches-on-the-unramified-knot-and-gives-a-local-unknot-test.md), the order-three action on \(Y\) is free: every nontrivial inertia is a reflection. Hence \(\pi:E\to S\) is a genuine unbranched cyclic cover, and \(q:E\to\Sigma\) is the genuine possibly branched double by the specified reflection \(s\). The level \(E\) and its two true side covers are connected. Indeed in each trivial tangle the actual degree-three cover is a connected original handlebody, so its monodromy is transitive; transpositions then generate \(S_3\). The punctured bridge sphere surjects onto the group of each tangle exterior, as seen with the actual \(k\) meridians of a trivial tangle. Thus the level monodromy is also all of \(S_3\).

Let \(F=\mathbb F_3\), write \(t\) for the deck rotation, \(\tau=s_*\) on \(V=H_1(E;F)\), and put \(u=t-I\). Then \(u^3=0\), \(\tau u\tau=-u+u^2\), and \(\tau u^2\tau=u^2\). The involution \(\tau\) covers the actual hyperelliptic involution \(\sigma\) of \(S\), whose action on \(H_1(S;F)\) is \(-I\): its invariant space is the characteristic-not-two transfer of the homology of its actual sphere quotient, hence zero. More explicitly one can use invariant cellular chains after a subdivision with branch vertices; summing over orbit cells and dividing by two gives the usual quotient comparison. Apply the same comparison to \(q\): its homology transfer \(q^!\) identifies \(H_1(\Sigma;F)\) with \(V^\tau\), with \(q_*q^!=2I\), \(q^!q_*=I+\tau\), and intersection multiplied by two. The last equality of forms follows also from Poincaré duality and the oriented map of degree two.

For the cyclic-cover cellular calculation, choose a geometric symplectic marking of \(S\) with \(\chi(a)=1\) on the first generator \(a\), and zero on its partner \(b\) and all the other generators. This is possible by lifting the nonzero modular \(\chi\) to a primitive integral character using coefficients \(0,\pm1\), completing it to an integral symplectic basis, and realizing the basis by [Farb–Margalit, Theorem 6.4, PDF p. 187](https://pagine.dm.unipi.it/~a019210/Farb%20Magalit_Primer%20on%20Teichmuller%20theory.pdf#page=187). In this marking \(b=b_\chi\) over \(F\). If \(S\) has genus \(h\), the lifted cellular chain complex over \(R=F[u]/u^3\) has first differential \(u\) on the \(a\) slot only, and second differential \(u\) in the \(b\) slot only. For the latter, the actual lifted \(aba^{-1}b^{-1}\) boundary contributes \(tb-b\), its two \(a\) edges cancel, and the other commutators all cancel. Consequently
\[
          V=F\,u^2a\ \oplus\ F b\ \oplus\ R^{2h-2}
\]
in these auxiliary coordinates. This computation describes the following intrinsic maps. The quotient \(V/uV\) maps by \(\pi_*\) onto \(\ker\chi\), with kernel generated by the class of the lift of \(a^3\) (chain \(u^2a=(1+t+t^2)a\)). The \(u\)-map from \(V/uV\) onto \(uV/u^2V\) kills both displayed trivial summands. It therefore identifies
\[
                     \ker\chi/\langle b_\chi\rangle
                         \ \xrightarrow{\ \sim\ }\ uV/u^2V:
              \quad x\longmapsto u\widetilde x\bmod u^2V,\quad \pi_*\widetilde x=x.
\]
In particular changing the choice of an actual homology preimage \(\widetilde x\) changes nothing in the class.

On \(V/uV\) the reflection acts as \(-I\) on the quotient \(\ker\chi\). It acts as \(-1\) on the \(a^3\) line as well. Choose a true fixed branch point of \(s\) in \(E\) as basepoint, so its projection is fixed by \(\sigma\). On the based group of \(S\), the covering character of \(\sigma(a)\) is \(-1\), so \(\sigma(a)=c a^{-1}\) for \(c\in\ker\chi\) (here the kernel is in the based group). The class of \((c a^{-1})^3\) in the coinvariant abelianization modulo three is \(3[c]-[a^3]=-[a^3]\), since the three conjugates of \(c\) have the same coinvariant class. As \(\tau^2=1\) and two is invertible, the action on all of \(V/uV\) is therefore \(-I\). The formulas for conjugating \(u,u^2\) show that \(\tau\) is \(+I\) on \(uV/u^2V\) and \(-I\) on \(u^2V\). It follows that projection gives \(V^\tau\simeq uV/u^2V\), with inverse induced by the actual reflection average \(P=(I+\tau)/2\) on \(uV\).

## 2. The symplectic form and the two genuine meridian subgroups

The maps above send \(x\in\ker\chi\) to \(P u\widetilde x\in V^\tau\), then to the original class \(\Phi(x)=(q^!)^{-1}P u\widetilde x\). On the ordinary oriented intersection form of \(E\), the adjoint of \(u\) is \(t^{-1}-I\); thus \(u^*u=-u^2\). Also \(u^2=1+t+t^2=\pi^!\pi_*\) on \(V\). The subspace \(u^2V\) pairs trivially with \(uV\) by \((u^*)^2u=0\). Hence
\[
 \omega_E(Pu\widetilde x,Pu\widetilde y)
  =\omega_E(u\widetilde x,u\widetilde y)
  =-\omega_S(x,y)
  =2\,\omega_\Sigma(\Phi(x),\Phi(y)).
\]
Here the middle equality uses the usual adjointness of the genuine unbranched transfer and pushforward. Since \(-1=2\) in \(F\), \(\Phi\) preserves the reduced symplectic form.

Every genuine double meridian class is in \(\ker\chi\), because the actual covering character extends over its double handlebody. Each double meridian subspace \(L\) is Lagrangian, so it also contains \(b_\chi\). For such a class take an original complete genuine disk basis in that **double** handlebody. A disk lifts to three true disks in its regular unbranched cyclic cover, since the latter is free also through the old branch region of \(Y\). Choose one lifted rim for \(\widetilde x\); its \(u\)-difference bounds a chain in the true regular handlebody, and so does its reflection average. Pushing by the genuine \(q\) to the original irregular handlebody (and multiplying by \(1/2\)) gives a null class there. This proves the meridian inclusion for \(L/\langle b_\chi\rangle\) on each original side, and the dimensions agree: each has dimension \(h-1\), the genus of \(\Sigma\) by Riemann–Hurwitz. Both inclusions are therefore equalities in the same marked level. All definitions of \(\Phi\) commute with physical lifts that fix the chosen sheet action; the original relative lift kernel thus acts on the marked double reduction through the identity on the original \(H_1(\Sigma;F)\).

Finally let \(L_A,L_B\) be the two actual double meridian subspaces in the same \(H_1(S;F)\). The two actual Heegaard Mayer–Vietoris identifications give
\[
            H_1(X;F)=H_1(S;F)/(L_A+L_B), \qquad
            H_1(M;F)\simeq \ker\chi/(L_A+L_B).
\]
This is precisely the displayed marked short exact sequence. If \(H_1(M;F)=0\), then \(H_1(X;F)\) has dimension one. The integral homology of a knot double is finite of odd order (equivalently its order is the odd knot determinant), so its \(3\)-primary summand is indeed nonzero cyclic. The assertion concerns actual supplied bridge charts and their covers, not general simply connected recognition.
