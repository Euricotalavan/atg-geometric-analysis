# The two actual odd negative branched-cap metabolizers are compatible under every finite divisor cover

**R612 — marked naturality, degree-scaled linking and an exact prime-to-degree residual.** Retain the supplied simply connected source \(Q\), actual strong negative invariant knot, and its genuine ordinary cyclic branched tower. Let \(d\mid n\) with \(d,n\) odd, and suppose both actual branched recipients \(Q_d,Q_n\) have finite integral first homology \(H_d,H_n\). Write \(m=n/d\) for the actual degree and \(f:Q_n\to Q_d\) for the real divisor branched map. Each level has its actual negative involution \(I_j\), integral nonsingular torsion linking pairing \(\ell_j\), half-module mark
\[
             H_j=A/(s^{2j}-1)A ,
\]
and two actual metabolizers \(P_j=\ker(1-I_{j*})=\operatorname{im}(1+I_{j*})\), \(M_j=\ker(1+I_{j*})=\operatorname{im}(1-I_{j*})\), as in [the actual two-metabolizer theorem](poincare-r03-every-actual-finite-odd-branched-cap-of-a-negative-invariant-knot-has-two-marked-integral-metabolizers-and-an-exact-two-primary-defect.md).

The ordinary homology push-forward \(f_*:H_n\to H_d\) is the actual half-module quotient and maps \(P_n\) onto \(P_d\) and \(M_n\) onto \(M_d\). Define the homological wrong-way map on this oriented branched **degree map** by
\[
             f^!:H_d\to H_n,\qquad f^!=\operatorname{PD}_n^{-1}\, f^*\,\operatorname{PD}_d ,
\]
where \(\operatorname{PD}_j:H_1(Q_j;\mathbb Z)\to H^2(Q_j;\mathbb Z)\) denotes ordinary oriented duality. It carries the two corresponding lower metabolizers into the two upper ones. The actual maps satisfy
\[
      f_*f^!=m\,\mathrm{id}_{H_d},\qquad
      \ell_n(f^!x,y)=\ell_d(x,f_*y).
\]
For each prime \(\ell\) not dividing \(m\), put \(K_\ell=\ker(f_*:H_{n,(\ell)}\to H_{d,(\ell)})\), where \((\ell)\) denotes the \(\ell\)-primary subgroup. There is an actual orthogonal direct decomposition
\[
 H_{n,(\ell)}= f^! H_{d,(\ell)}\ \perp\ K_\ell ,
 \qquad
 \ell_n(f^!x,f^!y)=m\,\ell_d(x,y).
\]
The genuine upper and lower metabolizers split compatibly:
\[
 \begin{split}
 P_{n,(\ell)}&=f^!P_{d,(\ell)}\oplus(P_n\cap K_\ell),\\
 M_{n,(\ell)}&=f^!M_{d,(\ell)}\oplus(M_n\cap K_\ell).
 \end{split}
\]
The two indicated intersections are each actual metabolizers of the genuine residual linking module \(K_\ell\), and are respectively its full fixed/anti-fixed subgroups and norm/anti-norm images for \(I_{n*}|_{K_\ell}\). In particular all these statements include the prime \(2\), because \(m\) is odd, although a common orthogonal splitting is not asserted at primes dividing \(m\).

## Proof

Use the genuine cyclic branched cap construction: the ordinary exterior quotient between levels is the based cyclic cover map from time \(s^{2n}\) to time \(s^{2d}\) in the same actual infinite cyclic cover. On the marked meridian solid tori the map extends by the real local model \((u,z)\mapsto(u,z^{m})\) with the longitudinal identification retained, so the result is the true oriented degree-\(m\) branched map, not an abstract map between homology modules. The cellular cyclic-cover quotient of the genuine exterior module and its actual marked meridional cap quotient give \(f_*\) on \(H_1\) exactly the reduction \(A/(s^{2n}-1)A\to A/(s^{2d}-1)A\); the invariant time generator is discarded on both actual caps. In particular it is onto. The actual negative involutions in the genuine branched tower descend correctly: their exterior times are \(s^n,s^d\), and \(n=dm\) with \(m\) odd gives \(s^n\equiv s^d\bmod(s^{2d}-1)\). More geometrically in the true finite cyclic covering group of the lower degree exterior the element of order two is the image of that in the higher degree group, since the quotient degree is odd. The actual branched local models extend this same equivariance across the meridian solid tori. Thus \(f I_n=I_d f\). Since the two corresponding upper and lower subgroups are the images of the actual norm \(1+I_*\) and anti-norm \(1-I_*\), equivariance and surjectivity give
\[
   f_*(P_n)=P_d,\qquad f_*(M_n)=M_d.
\]

The definition of \(f^!\) above uses ordinary duality of the genuine oriented closed manifolds; in particular it does not presuppose an unbranched covering transfer on their singularly branched cores. For an integral cohomology class \(\xi\in H^2(Q_d;\mathbb Z)\), naturality of cap products and the actual ordinary degree identity \(f_*[Q_n]=m[Q_d]\) give
\[
 f_*\bigl([Q_n]\cap f^*\xi\bigr)
    =f_*[Q_n]\cap \xi=m[Q_d]\cap\xi .
\]
This proves the displayed degree identity, including torsion. For linking, fix the usual common convention that for a torsion element \(x\in H_d\) its linking against \(z\in H_d\) is computed by evaluation \(\langle \beta,z\rangle\), where \(\beta\in H^1(Q_d;\mathbb Q/\mathbb Z)\) has Bockstein \(\operatorname{PD}_d(x)\). Such a lift exists by the rational homology sphere property. Pulling back this lift to \(Q_n\), its Bockstein is \(f^*\operatorname{PD}_d(x)=\operatorname{PD}_n(f^!x)\), again by the genuine pair-independent ordinary Bockstein sequence. Hence
\[
   \ell_n(f^!x,y)=\langle f^*\beta,y\rangle
       =\langle\beta,f_*y\rangle=\ell_d(x,f_*y).
\]
An opposite overall sign convention for both linking forms gives the identical adjunction. In particular substituting \(y=f^!z\) gives the announced scaling.

The duality definition also implies \(I_{n*}f^!=f^!I_{d*}\): in either oriented recipient \(I_j^*\operatorname{PD}_j=-\operatorname{PD}_j I_{j*}\), and the two negative signs cancel upon using the actual equivariance of \(f^*\). Thus \(f^!\) respects the fixed/anti-fixed subgroup definitions, and proves the desired inclusions on the two lower metabolizers integrally, even at primes dividing \(m\).

Now fix a prime \(\ell\nmid m\). Multiplication by \(m\) on a finite \(\ell\)-primary group is invertible. The identity \(f_*f^!=m\) therefore makes the actual \(f^!\) injective on \(H_{d,(\ell)}\). For \(y\in H_{n,(\ell)}\), the ordinary sum
\[
       y=f^!(m^{-1}f_*y)+\bigl(y-f^!(m^{-1}f_*y)\bigr)
\]
splits it with the second summand in the genuine \(K_\ell\). Here \(m^{-1}\) denotes the inverse multiplication on the finite primary group, not a choice of nonintegral slope. Their intersection is zero by the same degree identity. The two summands are orthogonal by the already checked linking adjunction. The true restricted form on the first is \(m\ell_d\), nonsingular on that primary part; nonsingularity on the whole primary linking form then implies nonsingularity also on the residual \(K_\ell\).

Both summands are invariant under the genuine \(I_{n*}\) by equivariance of both maps, and its action on the first is that of \(I_{d*}\) under \(f^!\). In an invariant direct sum, images and kernels of \(1\pm I_*\) split componentwise. This proves both asserted splittings of the actual metabolizers and shows that \(P_n\cap K_\ell\), \(M_n\cap K_\ell\) retain both the fixed/anti-fixed and the image descriptions in the residual module. The lower primary metabolizers are self-annihilating in \(\ell_d\) and therefore in the rescaled form \(m\ell_d\). The upper primary metabolizers are self-annihilating in \(\ell_n\). Orthogonality and the exact displayed splitting now imply that the actual residual intersections are self-annihilating in \(K_\ell\) as well. This includes their exact square-root order and the zero norm/anti-norm Tate quotients on that residual. No coprimality assumption on the original homology orders or actual branch knots was used; the prime-to-\(m\) restriction is only for this splitting conclusion.

This proves genuine marked compatibility across finite odd levels without comparing abstractly unrelated linking forms, and without applying an unbranched transfer across the actual branch. No conclusion about a level of infinite first homology, the full fundamental groups, or original source recognition is deduced. \(\square\)
