# An actual binary-icosahedral cover witness gives a finite rotating quotient of the original torus-knot splice group

**R604 — genuine finite quotient in the characterized supplied splice row.** In the actual known-torus-knot fibre–meridian splice \(P\), write \(G=\pi_1(P)\), \(K=\pi_1(P_h)\), and \(g\in G\) for the genuine deck generator represented by the actual old right meridian. Supply a prime \(o\in\{2,3,5\}\) satisfying the exact [finite-image criterion](poincare-r03-actual-binary-icosahedral-characters-in-the-torus-knot-splice-tower-have-an-exact-cone-prime-criterion.md) at some actual ordinary degree \(d\mid h\) (in particular \(o\mid d\)). Then the actual \(G\) has a finite quotient fitting the precise real deck extension
\[
       (2I)^o\rtimes C_h ,
\]
where \(C_h\) acts by the \(o\)-cycle of the \(2I\) factors. Its order is \(120^o h\). In this quotient the actual commutator \(K\) maps onto the whole displayed product. The actual meridian \(g\) has image of order \(h\) or \(2h\) according to the chosen actual left fibre sign \(e_L\); the splitting element may require multiplying the actual image of \(g\) by the diagonal central element. In the stated witness construction \(e_L=0\) when \(o=2\), while \(h\) is odd when \(o=3,5\). In particular the finite quotient really is split in these supplied rows, rather than being deduced from a mere cyclic quotient. No infinite-order or arbitrary finite image inference is made.

**Proof.** Take the actual upstairs \(2I\)-representation \(\rho:K\to2I\) constructed in the finite-image proof, with its genuine full image \(2I\) on the lifted left bank. Its nontrivial actual deck orbit has size \(o\). Write
\[
   \rho_j=\rho\circ\operatorname{Ad}(g^j),\qquad
   \varphi_j=\operatorname{Ad}\rho_j:K\to A_5,\qquad 0\le j<o .
\]
The deck-bending proof gives literal equality of actual representations \(\rho\circ\operatorname{Ad}(g^o)=\rho\), and conjugation by \(g\) fixes the actual left bank pointwise. Thus the \(\rho_j\) are genuinely distinct on \(K\), but they all agree with \(\rho\) and surject onto \(2I\) on the left bank.

The adjoint kernels \(\ker\varphi_j\) are pairwise distinct. Otherwise the two surjections to \(A_5\) differ by an automorphism of \(A_5\), and the actual onto left-bank restriction, identical in the two maps, forces that automorphism to be the identity. Equality of the two adjoint maps then says the lifts \(\rho_i,\rho_j\) differ by a central sign homomorphism on \(K\). The actual universal abelian-cover group \(K\) is perfect, so that sign homomorphism is trivial, contradicting the actual distinct orbit.

The simultaneous map \(K\to A_5^o\) is onto. For completeness, a subdirect product of finitely many copies of the nonabelian simple group \(A_5\) with all coordinate kernels distinct is the full product. Induct on the number of factors: projection onto the preceding factors is onto by induction. The image of its kernel in the last factor is normal because the last-coordinate map is onto, hence is trivial or the full simple group. If full, the whole image is the full product. If trivial, the last coordinate factors as a surjection from \(A_5^{o-1}\) onto \(A_5\). The images of the source direct factors there are normal; at most one can be the nonabelian whole group because they mutually commute. Thus that map is an automorphism of just one factor, contradicting distinct kernels. This proves the claim without a possible diagonal identification.

Let \(D=(2I)^o\) and let \(\Phi=(\rho_0,\ldots,\rho_{o-1}):K\to D\). The proved adjoint surjectivity means \(D=\Phi(K)Z(D)\). The group \(2I\) is perfect here because it is itself an actual quotient of the perfect \(K\) via \(\rho\); hence \(D\) is perfect. Taking commutators of this equality with the second factor central gives \(D=D'=\Phi(K)'\subseteq\Phi(K)\). Therefore \(\Phi\) is onto \(D\). Its kernel \(N\) is normal not only in \(K\) but in \(G\): conjugation by the genuine \(g\) cycles the coordinates (using the literal equality after \(o\) iterations), and \(K,g\) generate the actual \(G\). Thus \(G/N\) is an actual finite quotient with normal subgroup \(D\), quotient \(C_h=G/K\), and actual rotation action of \(g\) on those coordinates.

Finally the real upstairs left fibre marking gives \(g^h\) equal on the left to the genuine lifted fibre up to orientation; each coordinate evaluates it to \((-I)^{e_L}\). Hence in \(G/N\)
\[
      [g]^h = z^{e_L},\qquad z=(-I,\ldots,-I)\in Z(D).
\]
The diagonal \(z\) is fixed by rotation. If \(e_L=0\), the projected order \(h\) shows \([g]\) itself has exact order \(h\). If \(e_L=1\), then \(h\) is odd in the actual finite-image construction; \(z[g]\) has exact order \(h\), with the same rotation action, while \([g]\) itself has order \(2h\). This gives the claimed marked splitting with no orientation sign ambiguity (inverting the actual generator simply inverts the cyclic rotation). The resulting quotient is a representation of the original spliced group into a finite product-extension, not a nonabelian representation of that original group into \(SU(2)\) itself. \(\square\)
