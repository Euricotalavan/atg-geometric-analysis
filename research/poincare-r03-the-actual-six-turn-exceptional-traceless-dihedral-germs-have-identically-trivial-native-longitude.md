# The actual six-turn exceptional traceless dihedral germs have identically trivial native longitude

**R566 — genuine exceptional endpoint closure.** Take the actual marked \(E_j\) and phase coordinates of the [prime-determinant twisted Fox theorem](poincare-r03-an-actual-prime-determinant-six-turn-native-knot-has-only-two-possible-nonisolated-traceless-dihedral-phase-lines.md), with positive \(j\), prime \(D=24j-1\). For all sufficiently large such \(j\), at each actual nontrivial binary-dihedral exterior character in either exceptional line \(s=\pm r\), every sufficiently close genuine *traceless* compact representation has trivial true preferred longitude.

More precisely, in the actual traceless \(SL_2(\mathbb C)\) character germ at that representation the point is either isolated, or the actual normalized germ is a smooth complex curve on which the true preferred longitude is identically the identity matrix. This is a statement about an actual local germ; no real or complex curve existence is asserted, and no statement about a neighborhood in the unrestricted, nontraceless character space is made.

## 1. The true antipodal action on the genuine C-side generators

Use the actual orientation-reversing involution on \(E_j\) which reverses the native meridian and preserves the preferred longitude, namely the product of the true hyperelliptic involution with the two-center native involution. The [actual marked product action](poincare-r03-the-actual-joint-symmetric-native-tube-has-a-marked-product-action-and-dihedral-lifts-to-every-cyclic-branch-degree.md) gives those signs, and the [genuine six-turn regluing](poincare-r03-one-actual-six-turn-paired-regluing-family-has-strong-distance-exactly-two-and-an-ordinary-middle-orbit.md) commutes with both actions. The real C-side and its old based torus subgroup are unchanged. In that subgroup \(X\) is the true meridian as proved in the preceding prime-determinant theorem, and \(Y\) is the true primitive preferred longitude up to orientation, by the actual cut-product/longitude disk construction of [the genuine genus-six proof, §1](poincare-r03-the-actual-six-turn-native-knots-have-exact-seifert-genus-six-at-every-nonzero-power.md#1-a-genuine-old-native-longitude-disk-in-the-actual-seed).

Here are the based marks of the antipodal action. On the actual eight-point sphere it sends the north fan pole to the south pole and the real point \(p_i\) to \(p_{i+4}\), reversing the surface orientation, as in the [original genuine joint action](poincare-r03-the-actual-known-sphere-hyperelliptic-level-has-a-commuting-isolated-action-and-an-exchanged-diskbusting-pair.md#1-the-actual-two-marked-actions-on-the-equatorial-branch-model). Take the path from the north to the south pole through the actual equatorial gap just before \(p_4\). Comparing the southern spoke to \(p_{i+4}\) with the northern fan spoke inserts the prefix \(w_i=u_4u_5\cdots u_{i+3}\) (indices mod eight, the empty prefix for \(i=0\)). This is the actual fan access calculation: the sector bounded by the two access tracks and the gap path contains precisely the cyclically preceding points \(p_4,\ldots,p_{i+3}\); sliding the southern access across one more point adds its based meridian to the end of this preceding prefix. The meridian orientation itself is reversed and the returning access inserts the inverse prefix. Thus the based map is
\[
                       u_i\longmapsto w_i u_{i+4}^{-1}w_i^{-1}.
\]
The clockwise/anticlockwise convention is the one with the northern cyclic relation \(u_0\cdots u_7=1\); in this convention the product of the displayed images telescopes to the inverse cyclic product beginning at \(u_4\). The same access path is taken on the actual boundary of the negative ball. In the genuine branch orbifold its point meridians square to one, and the actual target is exactly \(\mathcal C\) of [the marked pillowcase group theorem](poincare-r03-the-actual-joint-sphere-branch-arc-orbits-have-exact-marked-free-and-pillowcase-disk-avoidance-tests.md#2-the-actual-marked-target-groups), with the two extra pocket meridians and actual pillowcase relation. The parity kernel is the true C group. This based calculation selects one of the two genuine lifted maps, differing by the deck; the meridian sign below selects the specified meridian-reversing lift (and changing the lift path within that sheet changes only an inner automorphism).

For the actual basis \(X=v_2v_1,Y=v_6v_1,P=P_0=p_0v_1,Q=Q_0=q_0v_1\), use the true odd-factor marks
\[
 (u_0,\ldots,u_7)=(Qr_0,r_0,Xr_0,Pr_0,Pr_0,XYr_0,Yr_0,Qr_0),
\quad r_0=v_1.
\]
The actual \(r_0\) inverts each of \(X,Y,P,Q\), and \(X,Y\) commute. The literal [symmetry replay](poincare-r03-actual-six-turn-exceptional-dihedral-antipodal-slice-eigenvalue-replay.js) applies the preceding fan formula, then reads the genuine even parity subgroup and its actual \(\mathbb Z^2*\langle P,Q\rangle\) normal form. After a common inner conjugation by \(P^{-1}\) it gives
\[
 \boxed{\quad
 \alpha(X)=X^{-1},\quad \alpha(Y)=Y,\quad
 \alpha(P)=X^{-1}Q^{-1}Y,\quad
 \alpha(Q)=P^{-1}XY .
 \quad}
\]
In particular the first two actual signs identify the correct geometric lift. The formula before the common conjugation is by the genuine based path, and the conjugation is also allowed on the full exterior group. The actual lifted homeomorphism is an involution, so its automorphism on the full exterior squares to an inner automorphism; indeed on the displayed subgroup the new formulas square to conjugation by \(Y^{-1}\). It is not necessary to choose unrelated bases or an arbitrary automorphism of the free factors.

## 2. Actual complex slice, fixed phase and its genuine tangent eigenvalue

Write \(s=\sigma r\) with \(\sigma=\pm1,\ r\ne0\) modulo \(D\). Choose a primitive complex \(D\)-th root \(t\) with \(t^2=\zeta^r\); it exists uniquely among \(D\)-th roots since \(D\) is odd. Represent the standard torus diagonally and put
\[
 J=\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
 Z(b)=\operatorname{diag}(b,b^{-1}).
\]
At this genuine base representation the seven generator matrices are
\[
 R_g=Z\!\left(t^{\,2((v_1)_g+\sigma(v_2)_g)}\right)J^{\phi(g)}.
\]
In particular \(X=J,Y=I,P=Z(t^4)J,Q=Z(t^{4\sigma})\). The actual longitude is the identity. Under \(\alpha\), normalize the meridian again to \(J\) by conjugating with \(T=\operatorname{diag}(1,-1)\) for \(\sigma=1\), and with \(JT\) for \(\sigma=-1\). Conjugation by \(T\) is an actual inner conjugation in \(SL_2(\mathbb C)\) (multiply \(T\) by \(i\) to make determinant one); its matrix formula is rational and \(TJT^{-1}=-J\). The displayed C action shows that before the additional \(J\) the normalized phase pair becomes \((s,r)\). On the plus line it is fixed; on the minus line the extra \(J\) inverts both phases to restore the original pair. Since the genuine phase coordinates are completely determined by the \(P,Q\) phases, the whole genuine binary-dihedral representation is restored. In particular this is an actual fixed character of the specified orientation-reversing involution.

Use a local holomorphic conjugacy slice at that actual irreducible representation among the genuinely traceless representations, as follows. Since the meridian has distinct eigenvalues \(i,-i\), a nearby traceless complex meridian can be normalized holomorphically to precisely \(J\) by conjugacy near identity. Its residual centralizer acts holomorphically. Impose the actual condition \(P_{11}=0\); the derivative of this matrix entry under conjugation by \(\exp(kJ)\) at the base point is
\[
                          [J,P]_{11}=t^4-t^{-4}\ne0.
\]
The holomorphic implicit function theorem gives unique residual conjugation locally, modulo the discrete central stabilizer of the whole irreducible representation. More explicitly write each other generator as \((I+L_g/2)(I-L_g/2)^{-1}R_g\), with traceless coordinate \(L_g=\begin{pmatrix}h_g&e_g\\ f_g&-h_g\end{pmatrix}\). For \(P\) the condition \(P_{11}=0\) is exactly \(e_P=0\), since the offdiagonal Cayley entry is \(e_P/\det(I-L_P/2)\) and its base matrix is antidiagonal. This leaves 17 actual complex coordinates on the ambient normalized slice, with the three \(X\)-coordinates and \(e_P\) omitted. The real compact representations may use this complex conjugacy slice; we do not assert that this particular normalization is a real compact gauge.

The actual seven-generator eight-relator equations have 32 matrix-entry derivatives on this slice. For every fixed integer \(j\) these are obtained by differentiating the genuine words of the all-power Fox theorem, with each variable power read in the literal straight-line expression of the preceding prime-determinant theorem. Over the rational function field \(\mathbb Q(t,J_0)\) one can form their first-order matrix independently of \(j\). Indeed a true variable power \(V^{kj}\) (\(k=\pm1\)) has base diagonal matrix \(\operatorname{diag}(\ell,\ell^{-1})\) with \(\ell=t^{24\delta}\), \(\delta=\pm1\), by the exact phase forms of the four transported words. Its two eigenvalues are distinct. If \(\dot V\) is its first derivative, the diagonal entries of the derivative of its power are \(kj\,\ell^{kj-1}\dot V_{11}\), \(kj\,\ell^{-kj+1}\dot V_{22}\); each offdiagonal entry is multiplied by \((\ell^{kj}-\ell^{-kj})/(\ell-\ell^{-1})\). This follows from the ordinary matrix product rule for a positive power and the inverse rule for negative powers. Replace \(kj\) by \(kJ_0\), and \(\ell^{kj}\) by \(t^{\delta k}\) using \(24j=1\bmod D\). This gives a fixed rational-function matrix with the correct actual specialization at every such primitive \(t\) and power \(j\). No analytic perturbation count is being made in a finite field.

The raw computes its exact modular value at \(t=3,J_0=1\) over \(\mathbb F_{65537}\) for both signs. It selects the same 16-by-16 minor in both cases: zero-based rows
\[
       8,5,6,12,9,10,7,13,14,3,1,21,16,17,24,18
\]
and columns \(0,\ldots,15\), leaving the \(f_Q\) coordinate as index 16. The checked rank is sixteen. Hence this minor is nonzero as a rational function, and it gives a uniquely determined rational-function solution of the selected linear equations with \(f_Q=1\). If the actual full matrix has rank sixteen, this is its normalized tangent vector. If instead it has rank seventeen, the actual normalized germ is already isolated. No inference of exact complex rank from a modular lower bound is needed.

Next differentiate the true \(\alpha(P),\alpha(Q)\) formulas on that selected tangent vector. Conjugate by \(T\) or \(JT\) as above, then apply the first-order centralizer correction \(\exp(kJ)\), where
\[
                         k=-\dot P'_{11}/(t^4-t^{-4})
\]
restores the actual \(P_{11}=0\) condition. Taking the lower-left entry of \(\dot Q'Q^{-1}\) reads the new \(f_Q\) coordinate. This is a rational function \(e_\sigma(t,J_0)\) of the formal variables, and at an actual rank-sixteen point it is precisely the tangent eigenvalue of the normalized true involution. The raw checks \(e_+(3,1)=e_-(3,1)=1\) modulo 65537. For example its two tangent coordinate lists at that input are
\[
\begin{array}{c|rrrrrrrrrrrrrrrrr}
+&0&3377&37435&0&32056&60067&0&62520&63769&0&0&0&0&1237&0&17192&1\\
-&0&52321&3829&0&39776&6819&0&1476&2354&0&0&0&0&43774&0&14581&1.
\end{array}
\]
The corresponding centralizer corrections are \(8321,46023\). The new \(Q\) left-derivative entries are respectively \((0,17192,1,0)\) and \((0,14581,1,0)\), proving the claimed eigenvalue read. The raw also checks the same result at the other inputs \(t=3,5,J_0=1,2\), and independently checks every one of the 544 first-derivative entries against actual ordinary matrix powers at the genuine test powers \(j=1,2,3,7\) with primitive roots in split prime fields for both signs (4352 such entry comparisons). The fixed rational-function construction, not those sample comparisons, underlies the all-large-prime conclusion.

In particular \(e_\sigma+1\) is a nonzero rational function for both signs. The chosen minor, the relevant denominators, and these two nonzero numerators, after clearing constants, have fixed finite Laurent support in \(t\) with polynomial coefficients in \(J_0\). For each nonzero such polynomial, at least one coefficient is nonzero as a polynomial in \(J_0\), so only finitely many integer powers can make the specialized Laurent polynomial identically zero. All others, for sufficiently large prime \(D\), have exponent span less than \(D-1=\deg\Phi_D\), and therefore cannot vanish at any primitive complex \(D\)-th root. This proves simultaneously for both signs and all nonzero \(r\) the required actual nonvanishing and hence \(e_\sigma\ne-1\), for all sufficiently large prime-determinant powers. The fixed bound need not be estimated. This step uses a finite-field evaluation solely as a witness of a nonzero rational function, not a finite-field-to-character dimension implication.

## 3. The actual analytic involution forces the longitude mark

The actual normalized representation equations lie locally in the smooth submanifold defined by the 16 independent scalar equations just selected, by the complex inverse function theorem. If the actual tangent dimension is zero (rank seventeen), or if the remaining equations cut out an isolated point in this complex one-dimensional submanifold, the asserted neighborhood has no other traceless characters. Otherwise one or more actual points accumulate at the base point in that one-dimensional submanifold; the remaining analytic equations vanish identically there by the one-variable identity theorem. Thus in that case the full actual germ is a smooth complex curve.

The true involution \(\alpha\) acts holomorphically on this normalized germ: apply its genuine group automorphism, conjugate by the fixed \(T\) or \(JT\), and apply the unique holomorphic residual conjugation enforcing the local slice conditions. Its square acts as identity on the slice, since the actual geometric involution squares to identity on characters and the local slice has unique representatives for nearby conjugates. To see the latter point even for the composed action, the base representation is irreducible, hence its whole stabilizer is central; any analytic conjugation giving the composed square tends at the base point to a central conjugation, and the local uniqueness just proved removes it. This is the actual character involution, not merely a rational matrix of order two.

On the one-dimensional smooth germ its tangent eigenvalue must equal \(1\) or \(-1\) since its square is the identity. The above exact argument excludes \(-1\). A holomorphic local involution fixing a point and tangent to the identity is the identity germ: if the first term after its linear term had coefficient \(a\ne0\) at some order \(k\ge2\), the same coefficient of its square would be \(2a\ne0\). Thus \(\alpha\) fixes the entire actual normalized curve germ pointwise.

In the actual peripheral subgroup \(X=J\) and the true \(Y\) commutes with \(J\). Before normalization \(\alpha\) sends \(X\) to \(X^{-1}\) and \(Y\) to itself. Its fixed meridian-normalizing conjugation \(T\) or \(JT\) sends every determinant-one matrix in the centralizer of \(J\) to its inverse: in the two \(J\)-eigenlines it exchanges the reciprocal eigenvalues. The subsequent residual centralizer conjugation commutes with that matrix. Thus on this true normalized germ the longitude matrix transforms exactly by \(Y\mapsto Y^{-1}\). Pointwise identity of the germ forces \(Y^2=I\); near \(I\) this implies \(Y=I\), since the characteristic is zero and the only roots of \(u^2=1\) are distinct. The same conclusion holds in the isolated-point case. Any genuine nearby compact representation is conjugate into this complex slice, so its actual longitude is also the identity. This proves the desired local longitude locking without claiming that the exceptional tangent actually integrates to nonconstant representations. ∎

**Replay.** Evaluate the unchanged [exact first-order module](poincare-r03-actual-six-turn-exceptional-dihedral-antipodal-slice-eigenvalue-replay.js) and call `module.exports.runSymmetry()`. It returns the actual C action normal forms, both selected minors, corrected tangent eigenvalues, and the independent actual integer-power derivative cross-check. All stated modular computations use exact integers below \(2^{53}\).
