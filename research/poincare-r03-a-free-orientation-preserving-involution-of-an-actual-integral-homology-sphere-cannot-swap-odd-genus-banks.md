# A free orientation-preserving involution of an actual integral homology sphere cannot swap odd-genus banks

Supply a closed connected oriented integral homology three-sphere \(Q\), an actual connected separating oriented surface \(S\subset Q\) of genus \(g\), and a genuine free orientation-preserving smooth involution \(\tau\) that preserves \(S\) setwise and interchanges its two actual complementary components. In particular \(S\) may be a genuine Heegaard level with the two banks exchanged, but their topology is not needed. Then \(g\) is even. This does not posit that an involution exists or exclude a free bank exchange at even genus.

## 1. The actual one-sided quotient represents precisely the cover character

Write \(L=Q/\tau\) for the genuine oriented smooth quotient and \(F=S/\tau\) for the actual embedded surface in it. The restriction of \(\tau\) to \(S\) reverses its orientation: it preserves the ambient orientation and reverses the orientation of the normal line by exchanging the two sides. Consequently \(F\) is connected and nonorientable, with \(S\to F\) its genuine orientation double cover. Its Euler characteristic is
\[
                          \chi(F)=\tfrac12\chi(S)=1-g .
\]
The quotient \(L\setminus F\) is homeomorphic to the interior of either actual complementary component, since their sheets are exchanged and neither has an internal identification. Let \(x\in H^1(L;\mathbb F_2)\) be the nonzero character of the actual connected twofold cover \(Q\to L\). For any based transverse loop in \(L\) with base outside \(F\), lift it to \(Q\) starting on one chosen side. Its lift crosses the actual separating \(S\) exactly at the preimages of its intersections with \(F\). Each time it crosses, it changes sides. Thus its endpoint is in the other sheet exactly when the mod-two number of its real intersections with \(F\) is one. This proves \(x=\operatorname{PD}_{\mathbb F_2}[F]\) using the actual sheet marking.

The restricted cover with character \(x|_F\) is \(S\to F\), hence \(x|_F=w_1(F)\). Equivalently this is the orientation character of the genuine normal line of \(F\): its pullback has the actual two preferred bank directions which are interchanged by the covering involution, and oriented \(L\) gives \(w_1(\nu F)=w_1(F)\).

## 2. The cubic pairing has two exact readings

The real unbranched cover gives \(1\to\pi_1(Q)\to\pi_1(L)\to C_2\to1\). Its kernel is perfect since \(Q\) is an integral homology sphere, so abelianizing gives exactly \(H_1(L;\mathbb Z)=C_2\). Thus \(H^1(L;\mathbb F_2)=\mathbb F_2 x\). Reduction \(H^1(L;\mathbb Z/4)\to H^1(L;\mathbb F_2)\) is zero, because every homomorphism from \(C_2\) to \(\mathbb Z/4\) has image in the even subgroup. The connecting homomorphism \(\beta\) for \(0\to\mathbb F_2\overset{2}{\longrightarrow}\mathbb Z/4\to\mathbb F_2\to0\) therefore sends \(x\) to a nonzero class of degree two.

Here \(\beta(x)=x^2\). This is the degree-one Bockstein square identity; directly, lift a mod-two degree-one cocycle to the values \(0,1\) in \(\mathbb Z/4\). On the three oriented edges of any singular two-simplex denote these values by \(a=c_{01}\), \(b=c_{12}\), \(d=c_{02}\). The cocycle condition gives \(d\equiv a+b\bmod 2\); hence the lifted coboundary divided by two, modulo two, is \((a+b-d)/2=ab\), the degree-one cup square on that simplex. In the closed oriented \(L\), Poincaré duality gives one-dimensional \(H^2(L;\mathbb F_2)\) and a perfect pairing with \(H^1\). Therefore
\[
                              \langle x^3,[L]\rangle=1 .
\]

On the other hand, use the actual embedded representative of its dual and the actual restriction:
\[
             \langle x^3,[L]\rangle
               = \langle (x|_F)^2,[F]\rangle
               = \langle w_1(F)^2,[F]\rangle
               = \chi(F)\pmod2 .
\]
For the last equality, a closed connected nonorientable surface with \(k\) crosscaps has the diagonal mod-two intersection matrix on the one-sided core classes, with each diagonal entry one. The orientation character evaluates to one on each of those classes, so its square evaluates to \(k\) modulo two, the same as \(2-k=\chi(F)\). Thus \(1=1-g\bmod2\), giving the claimed even genus. No quotient recognition from its group, and no inference about a bank-preserving action, is used.
