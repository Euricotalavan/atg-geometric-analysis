# An actual finite simple threefold regular closure has only simply connected or order-two irregular source group

**R574 — no homology assumption on the actual irregular source.** Let \(Q\to S^3\) be a supplied connected simple irregular threefold cover of the known sphere over a knot, with actual sixfold regular dihedral closure \(N\), and true double branch \(W=N/C_3\). Suppose the actual \(\pi_1N\) is finite, equivalently \(\pi_1 W\) is finite. Then the genuine group possibilities are
\[
\begin{array}{c|c|c}
 \pi_1W&\pi_1N&\pi_1Q\\ \hline
 C_{3m}&C_m&1\\
 T(8,3^k)\times C_j&Q_8\times C_{3^{k-1}j}&C_2
\end{array}
\]
where \(m\) is odd and the genuine T-type table parameters are \(k\ge1,\gcd(6,j)=1\). The first row gives the genuine \(Q=S^3\) and actual two-bridge downstairs knot by the [actual mod-two finite closure theorem](poincare-r03-an-actual-simple-threefold-cover-with-mod-two-homology-sphere-source-has-finite-regular-closure-exactly-over-a-two-bridge-knot.md) once its group condition here gives the homology hypothesis. The second row is an exact **group** conclusion, not identification of a bare finite cyclic group with a lens space. In particular every actual finite regular closure not in the two-bridge row has actual source group \(C_2\), not merely nonzero mod-two homology. No existence of such a finite presentation over arbitrary supplied \(Q\) is asserted.

## 1. Actual finite orbifold subgroup and the two finite types

Use the genuine simple-cover regularization and quotient branch charts, as in the [actual finite mod-two roster, §1](poincare-r03-an-actual-simple-threefold-cover-with-mod-two-homology-sphere-source-has-finite-regular-closure-exactly-over-a-two-bridge-knot.md#1-the-actual-mod-two-branch-guard-eliminates-the-noncyclic-group-types), without imposing its mod-two source condition. The actual \(S_3\) action on \(N\) has free normal \(C_3\), gives the actual unbranched threefold map to \(W\), and its actual transposition map \(N\to Q\) is the double branch along the actual unramified pseudobranch knot. Write \(\mathcal G=\pi_1^{\rm orb}(S^3,K;2)\) for the genuine knot orbifold group of the downstairs knot \(K\); its actual simple monodromy gives the exact epimorphism to \(S_3\) with kernel \(L=\pi_1N\). Its actual index-two subgroup \(P=\pi_1W\) maps onto \(C_3\) with kernel \(L\). These identifications follow from the genuine actual cover and the true meridian-square relation; in particular these are the actual covering subgroups, not abstract isomorphic choices.

The subgroup \(H\) of \(\mathcal G\) obtained as the inverse image of one transposition subgroup is the genuine orbifold group of \(Q\) with order two along its actual pseudobranch \(J\), ordinary along its ramified circle. Choose the corresponding actual inertia \(T\in H\) of order two over \(J\), mapping to the nontrivial element of that transposition subgroup. Its existence follows from the real branch chart in the regular manifold cover; local inertia injects. Thus
\[
                 \mathcal G=P\rtimes\langle T\rangle,
                 \qquad H=L\rtimes\langle T\rangle .
\]
Here \(T\) also gives the split extension over the actual \(C_2\) quotient \(\mathcal G/P\). The genuine ordinary fundamental group of \(Q\) is
\[
        \pi_1Q=H/\langle\!\langle T\rangle\!\rangle_H
              =L/\langle\!\langle T\ell T^{-1}\ell^{-1}
                                   \mid \ell\in L\rangle\!\rangle_L.
\]
Indeed the actual \(J\) is a single knot and ordinary filling of its actual orbifold meridian kills the one genuine conjugacy class of local inertia in \(H\); the second identity is the elementary presentation of that semidirect-product quotient.

The true double branch \(W\) of the actual known-sphere knot is a mod-two homology sphere by the true branch transfer chain sequence, as proved in the cited roster §1; this does not use any homology of \(Q\). Thus for the actual finite \(P\), the [Boyer–Zhang finite group table, §2, printed pp.93–94/physical pp.7–8](https://www.nsm.buffalo.edu/~xinzhang/finite-conjecture.pdf#page=7) rules out D, O and Q types because of their mod-two homology. The I type is \(I_{120}\times C_j\) with perfect first factor and \(\gcd(30,j)=1\), hence admits no actual quotient \(C_3\). In the cyclic row, surjectivity to \(C_3\) gives \(P=C_{3m}\) with \(m\) odd and \(L=C_m\). In the T row it gives
\[
 P=(Q_8\rtimes \langle z\rangle)\times C_j,\quad
 |z|=3^k,\quad k\ge1,\quad \gcd(6,j)=1,\quad
 L=Q_8\times\langle z^3\rangle\times C_j .
\]
The cyclic generator \(z\) acts on the two quaternion generators by \(z x z^{-1}=y,\ z y z^{-1}=xy\), an order-three action. Its cube centralizes \(Q_8\); the genuine \(C_3\) quotient kills \(Q_8\) and \(C_j\) by their orders and sends \(z\) to a generator, proving exactly the displayed kernel.

## 2. Compute the actual ordinary-source quotient

In both remaining rows the actual odd-order abelianization \(P_{\rm ab}\) is cyclic (respectively \(C_{3m}\) or \(C_{3^k j}\)). Let \(\alpha=\operatorname{Ad}_T\); on that actual cyclic group it acts as a unit \(e\) whose square is one. The genuine group \(\mathcal G\) is the downstairs knot exterior group with the actual meridian square imposed, hence its abelianization is \(C_2\). Abelianizing the displayed split extension thus forces the coinvariant quotient \(P_{\rm ab}/(\alpha-1)P_{\rm ab}\) to vanish. If the cyclic order is \(s\), this says \(\gcd(e-1,s)=1\), and \(e^2=1\) modulo \(s\) then gives \(e=-1\) modulo \(s\). Consequently \(\alpha\) acts by inversion on the true \(P_{\rm ab}\).

For cyclic \(P\), actual \(L=C_m\) is odd cyclic and \(\alpha\) is inversion, so imposing \(\alpha(\ell)=\ell\) kills it. Thus \(\pi_1Q=1\), and this now supplies the mod-two premise of the previous genuine finite-closure theorem, proving the asserted actual two-bridge and standard-source conclusions in this row.

In the T type, write \(L=Q_8\times Z\) where \(Z=C_{3^{k-1}j}\) is odd cyclic. The \(Q_8\) factor is characteristic as the unique Sylow-two subgroup and \(Z\) is characteristic since it consists of precisely the odd-order elements of \(L\). The automorphism \(\alpha\) preserves each. The inclusion of \(Z=\langle z^3\rangle\times C_j\) in \(P_{\rm ab}=C_{3^k j}\) is injective (the table projection kills exactly \(Q_8\)); hence the inversion action already proved on \(P_{\rm ab}\) makes \(\alpha|_Z\) actual inversion. This odd cyclic factor is therefore killed in the source quotient.

It remains to compute the quaternion quotient. Let \(V=(Q_8)_{\rm ab}=C_2^2\); conjugation by \(z\) on \(V\) is the three-cycle \(c\) permuting its three nonzero elements. The automorphism \(\alpha\) of \(P\) sends \(z\) to an element whose image in \(P_{\rm ab}\) is that of \(z^{-1}\). Accordingly conjugation by \(\alpha(z)\) on \(V\) is \(c^{-1}\): the quaternion factor acts trivially on its own abelianization, the odd central \(C_j\) is trivial there, and the actual \(z\)-exponent is \(-1\) modulo three. It follows that \(\alpha_* c \alpha_*^{-1}=c^{-1}\) on \(V\). Since \(\operatorname{Aut}(V)=GL_2(\mathbb F_2)\cong S_3\), the actual induced automorphism \(\alpha_*\) is a transposition of its three nonzero vectors (it belongs to the noncentralizer coset of that three-cycle). Its coinvariants are therefore \(C_2\): in dimension two, a transposition identifies two nonzero vectors and fixes their sum.

The quotient of \(Q_8\) by the normal subgroup generated by \(\alpha(q)q^{-1}\) is already abelian: that subgroup is nontrivial because \(\alpha_*\ne1\), and every nontrivial subgroup of \(Q_8\) contains its central element of order two. Killing that central element kills the whole commutator subgroup of \(Q_8\). The quotient is consequently exactly the coinvariant quotient of \(V\), namely \(C_2\), not merely a group surjecting \(C_2\). Since \(\alpha\) preserves both direct factors of \(L\), the true relations \(\alpha(\ell)=\ell\) impose exactly the separate coinvariants on those factors (the mixed relations are their consequences). Combining with the vanished odd factor and the actual orbifold meridian quotient gives \(\pi_1Q=C_2\). This completes the stated real finite-cover group register. \(\square\)
