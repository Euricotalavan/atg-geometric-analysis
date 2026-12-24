# The actual odd longitudinal zero target has an exact eight-point finite-image screen

Retain the actual lower and upper markings of [the two-circle odd restriction theorem](./poincare-r03-the-actual-odd-longitudinal-zero-target-has-two-circles-over-each-trace-zero-lower-character.md), in particular the genuine primitive $h=\pm\lambda_N$, the genuine lower section $q_0$ generating $H_1(N)$, and odd $J_{21}$. Put $\bar J=J\bmod 2$, acting on the nonzero elements of the upper marked Klein group. Over an actual lower trace-zero projective class, every odd extension has dense image in $SO(3)$ except in the following one case: the lower image is $A_5$ and the actual marked permutation $S_Q\bar J$ of §2 has order three, where $Q$ is the genuine lower section image. In that case exactly eight odd extensions have finite image $A_5$, four on each of its actual two restriction circles. These are characters of the actual zero target, not of an original restoring filling.

## 1. No finite extension of an actual octahedral lower character

Let $K$ denote the image of the fixed lower projective representative and write $H=\rho(h)$, $Q=\rho(q_0)$. The genuine longitude lies in $\pi_1(N)''$ and $H$ is a nontrivial half-turn by the preceding proof. A proper infinite closed subgroup of $SO(3)$ is contained in the normalizer of its identity circle: under the usual cross-product Lie bracket there are no two-dimensional subalgebras, and a nontrivial one-dimensional identity component is a circle. Its normalizer is metabelian, so it cannot contain $K$. By the classical finite rotation classification [Scott, §1, physical PDF pp.12–13 and §4, physical p.53](https://courses.mai.liu.se/GU/TA1022/Scott.pdf#page=12), the remaining finite possibilities for $K$ are the tetrahedral, octahedral and icosahedral groups $A_4,S_4,A_5$. Since $A_4''=1$, only $S_4$ and $A_5$ remain. An infinite image of the full representation is therefore necessarily dense.

If $K=S_4$ and the full image is finite, it must equal this same subgroup $K$: the other Platonic orders cannot contain it and cyclic and dihedral groups cannot contain a nonmetabelian subgroup. Here $H\in K''$ lies in the even Klein four of double transpositions. The actual upper identification gives
$$
THT^{-1}=H^{J_{11}} X_2^{J_{21}},\qquad
TX_1T^{-1}=H^{J_{12}}X_2^{J_{22}}.
$$
Since $J_{21}$ is odd, the parity homomorphism $S_4\to\{\pm1\}$ first forces $X_2$ even and then forces $X_1$ even. Hence $Q=(X_1X_2)^{-1}$ is even. But the composite from $\pi_1(N)$ to $S_4$ and its sign quotient is surjective, and the actual $q_0$ generates $H_1(N)=\mathbb Z$; it must map to the odd sign. This rules out every finite extension here. No presumed parity of the arbitrary upper stable letter was used.

## 2. Exactly eight finite extensions over the icosahedral lower class in the order-three case

If $K=A_5$ then any finite full image again must equal this same $K$. For its half-turn $H$, the centralizer in the actual $K$ is its Klein group $V$. One may label $H=(12)(34)$: a commuting permutation must preserve the fixed point $5$ and the two paired blocks up to permutation; the even such permutations are precisely the four elements of $V$. The normalizer of $V$ fixes the unique common fixed point $5$, and conversely its point stabilizer $A_4$ permutes the three double transpositions. Its conjugation map onto $\operatorname{Aut}(V)$ has kernel $V$ and image $C_3$. These statements about this specific subgroup apply after any identification of the lower $K$ with $A_5$.

As $Q$ is axial and belongs to $C_K(H)$, it is either $1$ or $H$. The only genuine transverse half-turn choices for $X_1$ inside $K$ are the other two nonidentity elements of $V$, and $X_2=X_1Q^{-1}$ is then another such element (possibly equal to $X_1$). The upper torus images on both sides are exactly $V$. Changing from the ordered basis $(H,X_1)$ to $(H,X_2)$ is the identity when $Q=1$, but is the nontrivial shear fixing $H$ and changing $X_1$ to $HX_1$ when $Q=H$. Thus the actual conjugator permutation is represented, in the single source basis, by
$$
S_Q\,\bar J,\qquad
S_Q=\begin{cases}I,&Q=1,\\
\begin{pmatrix}1&1\\0&1\end{pmatrix},&Q=H.
\end{cases}
$$
In particular the finite extension condition is that $S_Q\bar J$ is a 3-cycle, equivalently that it is even (it cannot be the identity since its lower-left entry is odd). The two lower transverse-axis choices give the same test. If the test passes, each has precisely four choices of $T$ in $N_K(V)$, from its kernel $V$; these are genuine finite extensions, since the whole image already contains $K$. If it fails, none is finite. The lower stabilizer is trivial, so no characters in this count are identified. Each of the two restriction circles contains precisely four of the eight when present: it has two points over each of the two finite transverse-axis choices.

Thus the stated eight-point criterion reads **the actual marked permutation $S_Q\bar J$**, not an unmarked choice of an upper torus basis. In particular for $Q=1$ the criterion is exactly order three for $\bar J$, whereas for $Q=H$ it is exactly order two for $\bar J$ (the shear is a transposition, and the odd lower-left entry still rules out the identity for the product). No condition on $\bar J$ alone is asserted uniformly across the two possible lower axial values.
