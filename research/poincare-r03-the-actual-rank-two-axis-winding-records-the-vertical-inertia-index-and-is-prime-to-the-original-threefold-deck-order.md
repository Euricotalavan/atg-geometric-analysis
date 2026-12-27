# The actual rank-two axis winding records the vertical inertia index and is prime to the original threefold deck order

**R622 — true exterior axis winding without a fibering assumption.** Retain a genuine one-cusp upper dihedral-axis parent \(P=\widetilde M\) with full actual odd cusp translations \(T\) and a supplied actual rank-two prime translation subgroup. By [the full rank-two inertia register](poincare-r03-a-rank-two-prime-translation-subgroup-forces-all-interior-inertia-onto-one-actual-axis-and-an-exact-cyclic-quotient-register.md), all true nontrivial exterior stabilizers are the same cyclic \(U\) along one actual geodesic circle \(C\). Let \(V\le T\) be the actual vertical subgroup, \(k=[T:V]\), and \(D=|P/T|\) the true ordinary underlier. Then \(U\le V\) and, putting \(d=[V:U]\),
\[
             \operatorname{Tor}H_1(D;\mathbb Z)\cong V/U\cong C_d.
\]
If \(\ell\) is the genuine meridional coordinate of the oriented \(C\) in \(P\) and \(\ell_D\) the primitive free coordinate of its actual oriented image \(C/T\) in \(D\), then
\[
                  \ell=d\ell_D,\qquad
                  \gcd(\ell_D,k)=1,\qquad
                  3\nmid d .
\]
In particular \(3\nmid\ell\), regardless of the prime of the supplied rank-two subgroup and without a fibering assumption. If the actual parent fibres, then \(U=V\) and \(\gcd(\ell,|T|)=1\). The ranks and inertia used here are necessary conditions, not occurrence assertions.

The [actual nonfibred cusp homology theorem](poincare-r03-the-actual-dihedral-axis-orbifold-translation-quotient-homology-is-its-marked-cusp-lattice-modulo-the-upstairs-longitude.md) applies to the genuine \(S=T\): it identifies all local stabilizers in the actual vertical torsion, with ordinary underlier torsion the vertical group modulo the actual inertia-generated subgroup. The latter equals \(U\) in the supplied rank-two case. This gives \(U\le V\), the torsion statement, and the normalized primitive free character \(\phi_D\) whose actual pullback to \(P\) is \(k\phi_P\), where \(\phi_P(\widetilde\mu)=1\) and \(\phi_P(\widetilde\lambda)=0\).

Every stabilizer lies in \(U\), so \(T/U\) acts freely on the true ordinary quotient \(|P/U|\): if \(tU\) fixes an orbit, then \(t x=u x\) for some \(u\in U\), and the actual point stabilizer condition forces \(t\in U\). Thus \(|P/U|\to D\) is the genuine ordinary regular covering of degree \(kd\). It is cyclic, as follows also from the actual positive action of the odd group \(T\) on its invariant circle \(C\) with pointwise kernel exactly \(U\). The full preimage of the branch image \(C/T\) in this ordinary covering is one actual circle, the image of \(C\), on which the covering has genuine degree \(kd\); indeed \(U\) fixes \(C\) pointwise and the whole \(T\)-orbit of \(C\) was just \(C\). Orient the quotient circle compatibly with the genuine orientation of \(C\), which is permitted because the odd circle action is positive. Consequently the actual meridional/free-coordinate comparison gives
\[
           k\ell=\phi_D\bigl((P\longrightarrow D)_*[C]\bigr)
                   =kd\,\ell_D.
\]
This proves the signed division identity even if some original vertical translations act freely away from the known inertia.

The genuine ordinary connected circle preimage also shows that the monodromy image of the actual \(C/T\)-loop generates \(T/U\). Its further projection generates \(T/V\), the group of actual horizontal displacements. In the true cusp \(\Lambda_D\), the natural deck character \(T\to T/V\) is \(x\widetilde\mu+y\widetilde\lambda\mapsto x\bmod1\), or equivalently \(\phi_D\bmod k\) using the normalized primitive character from the actual cusp lattice. This equality holds on the whole underlier \(H_1(D)\): its genuine cusp map was proved surjective by the nonfibred theorem, and the character to \(T/V\) kills the true inertia. Thus \(\ell_D\bmod k\) generates \(C_k\), as claimed.

The original genuine \(r\) has horizontal displacement \(\pm\widetilde\mu/3\); its true image in the cyclic \(T/U\) is an element of order three outside \(V/U\). Hence \(3\mid k\), but \(3\nmid d\): otherwise the unique order-three subgroup of a cyclic group would lie inside the subgroup \(V/U\) of order \(d\). The signed identity and the coprimality with \(k\) now give \(3\nmid\ell\), and in particular \(\ell\ne0\). Finally in the supplied fibred case the genuine equivariant fibre relation gives \(I=V\), so here \(U=V\) and \(d=1\). The [actual rank-two fibre winding equation](poincare-r03-the-actual-fibred-dihedral-axis-translation-quotients-have-integral-meridian-homology-and-a-rank-two-fibre-winding-equation.md) has \(\gcd(\ell,|V|)=1\) from the true transverse branch-meridian sum. Together with the already proved coprimality to \(k\) this proves the full fibred \(\gcd(\ell,|T|)=1\). No connectedness of a putative different drilled branch cover has been used. \(\square\)
