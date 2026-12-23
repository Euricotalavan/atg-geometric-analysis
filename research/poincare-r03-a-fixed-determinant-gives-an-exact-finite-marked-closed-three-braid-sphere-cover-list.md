# A fixed determinant gives an exact finite marked closed-three-braid sphere-cover list

Given an odd integer \(D>0\), there is an exact finite algorithm that lists, possibly with repetitions, all genuinely colored closed three-braid knot presentations with a simply connected simple irregular three-fold total and with \(|H_1(X;\mathbb Z)|=D\) for their actual regular two-fold branch cover \(X\). The list is complete up to true braid conjugacy with the corresponding transported colors and arbitrary sheet renaming. Each returned colored braid is realized by its genuine surface and filling maps, not just by a numerical group or matrix condition. The algorithm is not a bound on the braid index of arbitrary branch presentations.

## 1. An explicit bounded list modulo the square of the central braid

Use the [actual determinant-three three-braid theorem](poincare-r03-an-actual-determinant-three-closed-three-braid-with-simply-connected-three-fold-total-is-a-trefoil.md), §§1–2, for the genuine annular page, signed exponent \(\Phi\), and actual central shift \(\Phi(z^2)=3\). Its introduction of the braid words \(x,y,u,v,z\) and the quotient \(B_3/\langle z\rangle=C_2*C_3\) will be used with exactly those conventions. Every transitive tuple yields a real annular cover. Its actual simply connected output is equivalent to \(\Phi\in\{-1,1\}\). Independently the true double branch page gives \(D=|2-\operatorname{tr}T|\).

The actual regular closure of a connected simple irregular three-fold cover gives a surjection \(\pi_1(X)\to C_3\) (the true unbranched three-fold \(Y\to X\)). Thus return the empty list if \(3\nmid D\), by integral abelianization. When \(D=3\), the two trace cases in the cited result yield exactly its bounded normal forms \(v^{\pm2}\), \(x^{-3}y\), \(x^{-1}y^3\), up to conjugacy, with genuine valid tuples retained. There is no elliptic case for the remaining odd multiples of three, all at least nine.

For those \(D\), work separately with desired trace \(t=2+D\) and \(t=2-D\). As in the exact modular free-product argument, each braid with that trace is conjugate to
\[
 z^j\,\gamma,\qquad
 \gamma=x^{-a_1}y^{b_1}\cdots x^{-a_s}y^{b_s},\quad a_i,b_i\ge1 .
\]
Both letter types occur, since a pure power is parabolic. After the common conjugation of homology matrices by \(\operatorname{diag}(1,-1)\), a noncentral block is the positive integral matrix
\[
                       Q(a,b)=\begin{pmatrix}1+ab&a\\b&1\end{pmatrix}.
\]
Multiplying on either side by another block cannot decrease any of its entries: the other block is entrywise at least \(I\). Thus every \(2+a_i b_i\le |t|\) and each \(a_i,b_i\le |t|-2\). Put \(Q_0=Q(1,1)\). The product is also entrywise at least \(Q_0^s\), whose trace starts at two for \(s=0\) and increases by at least one at each step, since \(Q_0-I\) has nonnegative entries and nonzero \((1,1)\) entry. Hence \(s\le |t|-2\). Enumerate all these bounded sequences and keep those whose trace is \(|t|\). The parity \(\epsilon\in\{0,1\}\) of the central power is determined: \((-1)^\epsilon|t|=t\), because \(z\) has true homology matrix \(-I\). This gives a finite exact list of the possible \(z^\epsilon\gamma\) modulo the central square, with no assumptions on the preferred free word or its minimal length.

## 2. Lift every actual color and test the unique possible central correction

For each retained word, check that its three-strand permutation is a 3-cycle. Enumerate the finite ordered triples of transpositions that generate the transitive \(S_3\) action, and use the genuine Hurwitz transitions to check which triples are fixed by the word. The central square acts by pointwise restoration of these tuples and has trivial strand permutation. So this tests all actual possible words \(z^{2k}z^\epsilon\gamma\) in that row at once. Conjugating the original braid to one of these forms transports the actual ordered tuple and preserves the actual covering type, so a genuine marking cannot be lost by enumeration.

For each such fixed tuple, compute \(\Phi_0=\Phi(z^\epsilon\gamma)\) by a finite annular page calculation. Take three disjoint cut stems from the actual marked page points to its boundary. Take three labeled slit disks and reglue their actual banks according to the corresponding transpositions, forming the finite triangulated true page. Over each crossed stem the label changes by its prescribed transposition; two sheets around each puncture are joined in the actual simple branch chart, and the third is unchanged. An explicit PL disk braid representative fixing its boundary collar is obtained by composing the ordinary half twists and inverses. Subdivide its source along the transverse pullbacks of the target cuts together with the source cuts. The respective cuts and their finite intersection graph can equally be put in PL general position off the named vertices. Lift the resulting finite cell map by the sheet labels from the fixed boundary fibre and their genuine changes across the cuts. Existence and uniqueness on all sheets follow from the fixed based Hurwitz tuple. It glues at the actual ramification vertices by the local two-fold chart, and on the boundary sheets it is pointwise the identity.

Pick a genuine embedded arc \(\eta\) joining the two actual boundary components in the annulus. Its lifted-map image and \(\eta\) have equal endpoints. Their difference is a literal closed edge path in a common subdivision, and in the rank-one integral homology it gives an integer computed by finite integral row operations. This integer is \(\Phi_0\) in the marking in which the right-hand core twist adds one to this relative winding: calibrate once on the actual product annulus, or use the orientation and the degree-one end to choose the sign. This is an exact lift/winding computation, not an exponent sum of a downstairs word.

By the actual cap and collar calculation,
\[
                      \Phi(z^{2k}z^\epsilon\gamma)=3k+\Phi_0 .
\]
The two targets \(1,-1\) have distinct residues modulo three, so at most one integral \(k\) can give either of them. Retain the resulting true colored braid if such \(k\) exists. Its annular book has actual meridian intersection one, and its true double has determinant \(D\) by the trace and binding filling computation. Conversely every original prescribed simply connected presentation has the true transported color and the exact central exponent tested above; hence it occurs. Without the unit condition, the same finite rows with \(k\) arbitrary describe the actual annular exponents as arithmetic progressions, but no assertion identifies two rows as the same fully marked branched covering.
