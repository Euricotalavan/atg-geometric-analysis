# Every actual normalized threefold homology sphere source has fixed-bridge presentations with cyclic prime regular homology

**R584 — genuinely marked integral cyclic reduction with a remaining two/three-primary residue.** Supply any actual simple irregular threefold knot cover with oriented integral homology sphere source \(Q\) and actual ramification \(B\). Perform the genuine three-primary elimination if necessary, preserving \(Q,B\). Choose an actual bridge sphere with \(2b\) marks, \(b\ge3\), in the resulting presentation. There exist positive integers \(a,b'\), a positive integer \(D\) equal to the actual current ordinary double determinant, and \(M=2^a3^{b'}\) such that **every** nonzero integer \(d\equiv D\pmod M\) is realized as the signed double determinant of an actual re-gluing at this fixed bridge level, with
\[
 H_1(W_d;\mathbb Z)\cong C_{|d|},\qquad
 H_1(N_d;\mathbb Z)\cong C_{|d|/3}.
\]
The true irregular source \(Q\) and its actual ramified knot \(B\) are preserved by these re-gluings. In particular, there are infinitely many distinct primes \(q\ge5\) for which the actual new regular closure has first homology exactly \(C_q\), on this same chosen \(b\)-bridge presentation level and with the same true disk normalization whenever supplied. If \(D\equiv3\) or \(-3\pmod M\), then an actual normalized integral-homology-sphere regular closure occurs as well. **No assertion that this last residue criterion always holds is made.**

## 1. Actual disk lattices and the two-primary-place congruence subgroup

The genuine three-primary elimination theorem preserves the actual ramification and makes \(H_1(N)_{(3)}=0\). By the genuine exact ordinary degree-three cover homology register, the actual ordinary double branch \(W\) then has odd finite \(H_1(W)\), with three-primary part exactly \(C_3\). Thus \(D=|H_1(W)|>0\) is odd and \(v_3(D)=1\).

In the actual ordinary double lift of the chosen bridge sphere, the two actual ordinary double tangle banks are handlebodies: each is the double branch of the genuine trivial \(b\)-strand product disk tangle, namely the product of its branched disk cover with the interval. Their common orientable closed level is genus \(g=b-1\ge2\). Its genuine integral symplectic lattice \(L\) has two primitive Lagrangian disk lattices \(A,B_0\), where here \(B_0\) is a homology disk lattice and **not** the ramified knot \(B\). Choose symplectic coordinates \(L=\mathbb Z^{g}\oplus\mathbb Z^{g}\) with the first summand \(A\); this is achieved by taking a basis of the primitive disk lattice and an integral symplectic completion. Choose a basis of \(B_0\), expressed by the \(2g\times g\) column matrix
\[
                            \binom X Y.
\]
It is primitive, and the isotropy equation is \(X^{\mathsf T}Y=Y^{\mathsf T}X\). The actual closed double homology is \(L/(A+B_0)=\operatorname{coker}Y\) by ordinary Mayer–Vietoris for the two genuine banks. Choose the sign of one basis vector of \(B_0\) if necessary so \(\det Y=D\).

Apply the [exact prime-support theorem for the actual ramified-marked level kernel](poincare-r03-the-actual-ramified-marked-level-kernel-has-no-double-level-symplectic-congruence-obstruction-at-any-prime-at-least-five.md) to this actual level. Its actual both-lift symplectic image contains \(\Gamma(M)\) for some \(M=2^a3^{b'}\), with \(a,b'\ge1\). This assertion is independent of the chosen integral symplectic basis because a principal congruence subgroup is normal in the whole integral symplectic group. Each element of \(\Gamma(M)\) is realized by a genuine pure downstairs gluing with identity irregular lift after retaining the \(R\)-marks. As a result, if an integral symplectic matrix in \(\Gamma(M)\) transports \(B_0\) to another primitive Lagrangian, then the actual new double gluing realizes precisely that disk lattice, and the actual irregular gluing retains the original oriented \(Q\) with its true ramified knot. A possible double deck sign has no effect on the transported disk sublattice.

## 2. Exact constructive Lagrangian replacement within one congruence orbit

We prove that for each nonzero integer \(d\equiv D\pmod M\) there is an integral symplectic \(P\in\Gamma(M)\) such that the quotient \(L/(A+PB_0)\) is cyclic of order \(|d|\).

First diagonalize \(Y\) modulo \(M\) by left/right determinant-one elementary matrices to
\[
                         \operatorname{diag}(1,\ldots,1,D)\quad\bmod M.
\]
Here are the precise arithmetic conditions. Over \(\mathbb Z/2^a\) the matrix is invertible since \(D\) is odd. Over \(\mathbb Z/3^{b'}\) its reduction modulo three has rank \(g-1\), since the actual cokernel has three-primary part \(C_3\) (or by its Smith form). In either ring one may take \(g-1\) unit pivots successively: move a unit entry to the next diagonal position by determinant-one signed row/column swaps, normalize the pivot with a unit row scaling compensated by the inverse scaling on another remaining row, and eliminate other entries in its row and column by elementary additions. These operations use two remaining rows or columns until the final position, which needs no normalization. The final entry is \(D\bmod M\)'s corresponding component because both operations have determinant one. A compensated scaling is elementary, as follows, for example, by writing \(\operatorname{diag}(u,u^{-1})\) as the product of the elementary swap factorization of \(\left(\begin{smallmatrix}0&u\\-u^{-1}&0\end{smallmatrix}\right)\) and its unit swap inverse. Thus the two primary reductions can be combined by the Chinese remainder theorem, taking the parameters of each elementary operation zero in the other component, and lift to actual integral determinant-one row and column matrices \(U,V\). Replace the symplectic coordinates by the integral matrix \(\operatorname{diag}(U^{-{\mathsf T}},U)\), which fixes \(A\), and replace the basis of \(B_0\) by right multiplication by \(V\). These are algebraic coordinate and basis changes, not assumed to be gluing maps. In the resulting marking we have
\[
                         Y\equiv\operatorname{diag}(1,\ldots,1,D)\pmod M .
\]

Now set \(Y'=\operatorname{diag}(1,\ldots,1,d)\) over the integers. Choose \(X'\) congruent to the current \(X\bmod M\) so that \(X'^{\mathsf T}Y'=Y'^{\mathsf T}X'\), as follows. On indices \(i,j<g\) choose symmetric lifts of the old entries (they are symmetric modulo \(M\) by the old isotropy condition). For \(i<g\) choose \(X'_{gi}\) congruent to \(X_{gi}\) and take \(X'_{ig}=dX'_{gi}\). The old isotropy congruence is exactly \(X_{ig}\equiv D X_{gi}\pmod M\) so these choices have the required residues. The last entry \(X'_{gg}\) is unrestricted by isotropy. Choose it congruent to \(X_{gg}\bmod M\) and prime to \(d\). This is possible: the only prime dividing both \(d,M\) is three, since \(d\equiv D\pmod M\); modulo three the last column of \(Y\) vanishes, the first \(g-1\) columns have unit pivots, and the old isotropy makes \(X_{ig}=0\) for \(i<g\). The old primitive Lagrangian has independent columns modulo three, so \(X_{gg}\) is a unit modulo three. For every other prime dividing \(d\), use CRT with the still-free residue of \(X'_{gg}\) to make it equal to \(1\) modulo that prime. This gives \(\gcd(X'_{gg},d)=1\).

The new column lattice \(B_1=\operatorname{im}\binom{X'}{Y'}\) is an integral primitive Lagrangian. Indeed its columns are isotropic by construction, have rank \(g\), and remain independent modulo every prime: for primes not dividing \(d\) the lower block is invertible; at primes dividing \(d\) the first \(g-1\) lower pivots are one and the final column has last upper entry \(X'_{gg}\) a unit, its earlier upper entries being multiples of \(d\). Integral Smith form then gives primitivity. Its pairing with \(A\) has the desired quotient \(\operatorname{coker}Y'=C_{|d|}\). It remains essential to realize this congruent lattice by a matrix *congruent to identity*, rather than merely by some integral symplectic matrix.

Use column notation \(Z=\binom XY\) for the current genuine old basis, \(Z'=\binom{X'}{Y'}\) for the new one, and the standard symplectic matrix \(J\). Choose an old integral symplectic completion \(C\) with \(Z^{\mathsf T}JC=I\) and \(C^{\mathsf T}JC=0\): primitivity makes the pairing \(Z^{\mathsf T}J:\mathbb Z^{2g}\to\mathbb Z^g\) onto, so first choose paired columns, then add suitable old columns to cancel their skew pairing. Since \(Z'\equiv Z\pmod M\), the integral matrix \((I-Z'^{\mathsf T}JC)/M\) is defined. The actual new lattice is primitive as well, so \(Z'^{\mathsf T}J:\mathbb Z^{2g}\to\mathbb Z^g\) is onto. Choose an integer column matrix \(E\) solving
\[
             Z'^{\mathsf T}J E=(I-Z'^{\mathsf T}JC)/M .
\]
Put \(C_1=C+ME\), so the new pairing is exactly \(I\), and \(C_1\equiv C\pmod M\). Its alternating pairing \(K=C_1^{\mathsf T}JC_1\) has all entries divisible by \(M\). Choose a matrix \(L_1\) with entries divisible by \(M\) and \(L_1-L_1^{\mathsf T}=K\) (take its strictly upper triangle from \(K\), other entries zero), and put \(C'=C_1+Z'L_1\). Then
\[
 (C')^{\mathsf T}JC'=K-L_1+L_1^{\mathsf T}=0,\qquad
 (Z')^{\mathsf T}JC'=I,\qquad C'\equiv C\pmod M.
\]
Hence the columns \((Z',C')\) constitute a unimodular integral symplectic basis (their pairing matrix has determinant one). The actual integer matrix comparing this basis to \((Z,C)\) is symplectic and congruent to identity modulo \(M\), and maps \(Z\) to \(Z'\). Return to the original symplectic coordinate marking by conjugation; normality of \(\Gamma(M)\) keeps the same congruence condition. This proves the precise claimed algebraic replacement in the genuine disk-lattice orbit.

## 3. The realized actual ordinary and regular homology

Realize the just-constructed \(P\in\Gamma(M)\) by the actual global ramified-marked identity kernel of §1, not by assuming arbitrary new handlebody gluings preserve the supplied irregular source. The genuine \(2b\)-marked downstairs gluing is pure and retains the same endpoint pairing, so its actual branch remains one knot. The lifted irregular map after forgetting only \(J\)-marks is identity up to isotopy relative to all \(R\)-marks; its actual collar extension preserves \(Q,B\). The ordinary double banks have disk sublattices \(A,PB_0\) and thus their actual closed double \(W_d\) has first homology \(C_{|d|}\) as proved. Its actual regular closure \(N_d\) obeys the genuine short exact index-three homology sequence
\[
              H_1(N_d;\mathbb Z)\hookrightarrow
                     H_1(W_d;\mathbb Z)\twoheadrightarrow C_3,
\]
because the actual irregular source is still the integral homology sphere \(Q\). In particular \(3\mid d\) (already ensured by the congruence) and the actual regular homology is the index-three subgroup of the cyclic group, namely \(C_{|d|/3}\).

For the prime specialization let \(D=3D_0\), where \(D_0\) is an odd positive integer coprime to three. The progression
\[
                 q\equiv D_0\pmod {M/3}
\]
has coprime first term and modulus, since \(M/3=2^a3^{b'-1}\). Dirichlet's original arithmetic progression theorem (1837), original scan https://sites.math.rutgers.edu/~alexk/2022S572/Dirichlet1837.pdf#page=3 , gives infinitely many positive primes in this progression. Discard the two possible primes at most three. For each remaining \(q\) use \(d=3q\), which satisfies the exact congruence \(d\equiv D\pmod M\). This gives genuine actual cyclic-prime regular homology, all on the same chosen \(b\)-bridge presentation level and preserving the supplied ramification. These regular manifolds have different first-homology orders for different primes. If \(D\equiv\pm3\pmod M\), use the corresponding signed \(d=\pm3\) instead, giving an actual integral homology sphere regular closure with the same marked ramification. Neither finite index nor the elimination of primes at least five from the controlling modulus proves that this last signed residue is available in every presentation. This is the explicitly retained arithmetic gap to an unconditional normalized integral homology reduction. \(\square\)
