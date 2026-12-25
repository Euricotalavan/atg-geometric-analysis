# The actual binary tetrahedral filling register of any integral-homology-sphere knot is exactly its mod-two factor and numerator parity

**R558 — genuine knot and genuine slope.** Let \(K\) be any actual knot in an oriented integral homology sphere, with its genuine preferred meridian and longitude. Put \(Q_0(t)=t^2+t+1\), and let \(m\ge0\) be its exact multiplicity in the actual normalized Alexander polynomial reduced in \(\mathbb F_2[t,t^{-1}]\). Then an actual reduced filling of numerator \(n\), including \(n=0\), has a representation onto the full binary tetrahedral group \(2T\subset SU(2)\) **if and only if**
\[
   3\mid n,\qquad
   \begin{cases}
      m\ge1,&n\text{ odd},\\
      m\ge2,&n\text{ even}.
   \end{cases}
\]
The denominator is coprime to \(n\), and for preferred zero it is one. Its actual filling group has a quotient onto the rotational tetrahedral group \(A_4\subset SO(3)\) **if and only if** \(3\mid n\) and \(m\ge1\), with no parity condition. The former refers specifically to full \(2T\) images, the latter to full \(A_4\) images; neither is an equivalence for arbitrary irreducible compact representations or for general cyclicity of the filled group.

## 1. Exact projective tetrahedral images on the actual marked exterior

Write \(G=\pi_1(E(K))\) and choose an actual Seifert surface \(F\). Its true integral Alexander module is \(\mathcal A=G'/G''\), with meridian deck generator \(t\) and metabelian quotient \(\mathcal A\rtimes\mathbb Z\) split by the actual \(\mu\). The actual \(\lambda\) lies in \(G''\): its single-boundary Seifert surface lifts to the genuine infinite cyclic cover, since every loop on that surface has meridian degree zero. The lifted boundary is therefore zero in the abelianization of the cover group \(G'\). (Base access changes only conjugacy.)

Every full tetrahedral epimorphism \(G\to A_4\) maps \(G'\) onto \(A_4'=V_4\) and kills \(G''\), since \(V_4\) is abelian. The image of the actual meridian generates \(A_4/V_4=C_3\) and thus is an element of order three in one of the two nonidentity cosets. Its conjugation on \(V_4\cong\mathbb F_2^2\) cyclically permutes the three nonzero elements. Consequently the induced map of \(\mathcal A\) is exactly a surjective linear module quotient of \(\mathcal A/2\mathcal A\) onto the irreducible two-dimensional \(t\)-module with characteristic polynomial \(Q_0\). Conversely any such actual module quotient, and the true meridian sent to the appropriate element of order three, gives a surjection onto the semidirect product \(V_4\rtimes C_3=A_4\). It kills \(\lambda\) projectively by the true relation above, and descends to precisely the slopes whose numerator is divisible by three.

Use the [actual Fitting theorem for the entire possibly singular Seifert pencil](poincare-r03-an-actual-repeated-mod-two-tetrahedral-alexander-factor-forces-binary-tetrahedral-filling-images-without-a-leading-coefficient-guard.md#1-actual-fitting-splitting-of-the-possibly-singular-seifert-pencil). It identifies the genuine module \(\mathcal A/2\mathcal A\) with a nondegenerate symplectic summand \(U\subset H_1(F;\mathbb F_2)\), with its actual true first-face map equal to projection onto \(U\). Its deck action \(T\) has \(Q_0\)-multiplicity exactly \(m\). Duality identifies a module quotient of this kind with an invariant irreducible two-plane \(I\subset U^*\), with action \(S=T^*\). Such a plane exists exactly when \(m\ge1\): when \(m>0\), the primary subspace has nonzero kernel of \(Q_0(S)\), and any nonzero vector there spans such a plane together with its image under \(S\). When \(m=0\) no such plane can exist. This gives the asserted exact projective filling characterization.

## 2. Exact binary lifting and meridian parity on the actual filling

Every one of these actual exterior projective maps lifts to \(SU(2)\), because \(H^2(G;\mathbb F_2)\) injects into the zero group \(H^2(E(K);\mathbb F_2)\), as in the actual earlier theorem. Every lift has full \(2T\) image: its image projects onto \(A_4\) and contains the central \(-1\) by squaring a preimage of a nontrivial element of \(V_4\). Its meridian has order three or six. The corresponding actual true surface characters \(\ell_1,\ell_2\) are obtained by extending the basis of \(I\) by zero on the complementary Fitting summand. This preserves the true cup form, by the actual marked Fitting proof.

The preferred longitude in every such lift has *exactly* the sign
\[
                       \rho(\lambda)=(-1)^{\langle\ell_1,\ell_2\rangle};
\]
indeed the surface loops lie in \(Q_8\), and the product of commutators of a genuine symplectic basis of its based loops gives this cup pairing sign, as in the [prior marked lifting calculation](poincare-r03-an-actual-seifert-matrix-with-odd-determinant-and-repeated-mod-two-tetrahedral-factor-forces-binary-tetrahedral-filling-images.md#2-the-actual-binary-tetrahedral-lift-kills-the-marked-longitude). No choice of lift changes this longitude sign. Multiplying by the actual meridian parity character changes the lift of \(\mu\) by \(-1\) and leaves \(\lambda\) unchanged.

When \(3\mid n\) and \(n\) is odd, a lift has \(\rho(\mu)^n\in\{\pm1\}\), and the above parity character reverses that sign. Since the actual \(\rho(\lambda)^q\) is central, choose the meridian sign so the actual relation is killed. This produces a full \(2T\) filling representation for every \(m\ge1\). Conversely if the filling has a full binary tetrahedral image, pulling it back to \(G\) gives a full \(A_4\) projection and hence the already necessary \(3\mid n,m\ge1\).

When \(n\) is even and divisible by three (including \(n=0\)), both possible lift orders divide \(n\) in the sense that \(\rho(\mu)^n=1\). Coprimeness forces odd \(q\), so the filling relation can hold exactly when the genuine \(\lambda\) sign is \(+1\). This is exactly isotropy of the invariant plane \(I\). If \(m\ge2\), such an actual plane exists by the proven symplectic primary argument of the previous theorem. If \(m=1\), the full \(Q_0\)-primary subspace of \(U^*\) is itself two-dimensional, and is the unique possible \(I\): the irreducible action forces every such plane into \(\ker Q_0(S)\). It is nondegenerate for the actual symplectic form, because the reciprocal-primary summands are orthogonal to the others, as proved in that argument. Hence the cup pairing of any basis of \(I\) is the unique nonzero scalar, and \(\lambda=-1\) in every full \(2T\) lift. No even numerator filling relation is then possible. The case \(m=0\) has no full projective map at all.

These necessity arguments apply to any full binary tetrahedral representation of the genuine filling, since its projection onto the rotational tetrahedral group is full and pulling it back through the genuine filling quotient changes neither meridian nor longitude. They do not assume that a general irreducible representation is metabelian. The classification is complete for the two specified finite images only.
