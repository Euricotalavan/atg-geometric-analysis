# An actual essential rational longitude in a toroidal cyclic-order-four manifold forces an irreducible \(SU(2)\) representation

Let \(Y\) be a closed connected orientable irreducible three-manifold with \(H_1(Y;\mathbb Z)=C_4\), and supply an actual incompressible torus \(T\). It separates. Write \(Y=U\cup_T B\) according to the real pieces. Suppose the true rational longitude \(\lambda_B\) of \(B\) is not integrally nullhomologous in \(B\). Then \(Y\) has an irreducible \(SU(2)\) representation. In particular this covers the order-two knot alternative of the [actual genus-two cyclic-order-four reduction](poincare-r03-a-toroidal-genus-two-cyclic-order-four-manifold-reduces-to-one-actual-reciprocal-lens-space-surgery.md) without requiring the separate explicit cover calculation.

This is a direct compact-image specialization of the pinching and Klein-bottle analysis of Ghosh–Sivek–Zentner. It does not assert that every toroidal cyclic-order-four manifold has such a marked longitude, or apply the known global \(SL(2,\mathbb C)\) theorem as though it were a compact result.

## 1. Actual order two and genuine degree-one gluing

A nonseparating oriented torus in a closed orientable manifold would give a primitive free cohomology class, so the actual \(T\) separates. Each real side is irreducible: a sphere in its interior bounds a ball in \(Y\), and that ball cannot contain the actual \(T\) since this \(T\) injects a nontrivial group in \(Y\). Each side inherits its incompressible torus boundary. Write \(t_U,t_B\) for the orders of the homology torsion and \(d_U,d_B\) for the respective orders of the true rational longitudes in integral homology. These are also the free boundary degrees, and \(d_i\mid t_i\), as follows by comparing the true integral boundary cokernel and its torsion kernel in the [torus determinant argument](poincare-r03-a-toroidal-genus-two-cyclic-order-four-manifold-reduces-to-one-actual-reciprocal-lens-space-surgery.md#1-genuine-torus-arithmetic-without-primitive-boundary-assumptions). That argument uses only the rational homology sphere, the separating torus, and Mayer–Vietoris and applies regardless of genus. It gives
\[
                 4=t_Ut_Bd_Ud_B\,\Delta(\lambda_U,\lambda_B).
\]
The positive integer \(d_B>1\) divides \(t_B\), so \(d_B=t_B=2\), \(d_U=t_U=1\), and \(\Delta(\lambda_U,\lambda_B)=1\). In particular \(H_1(U;\mathbb Z)=\mathbb Z\).

Apply [Ghosh–Sivek–Zentner, Proposition 4.5 (also Proposition 1.9), printed pp. 19–21](https://www.maths.dur.ac.uk/users/raphael.zentner/homology-rp3.pdf#page=19) to the real compact orientable \(B\). Its true \([\lambda_B]\) has exact order two, so there is a proper relative degree-one map \(B\to N\), where \(N\) is the actual orientable twisted interval bundle over the Klein bottle. Its boundary homeomorphism sends the true \(\lambda_B\) to the true rational longitude of \(N\), up to sign. Use that supplied homeomorphism to glue \(U\) to \(N\); the map then assembles with the identity on \(U\) to give degree one
\[
                     Y \longrightarrow Y'=U\cup_{\partial N}N.
\]
One sees the degree on a small open ball in the interior of the unchanged \(U\). The map is onto on fundamental groups: otherwise lift to the cover of the target for its image; an infinite-sheeted connected cover has zero top-dimensional ordinary homology, and a finite-sheeted lift forces the degree to be divisible by that index. Both are incompatible with degree one unless the index is one.

Use the genuine \(N\) presentation and its actual peripheral basis from [Ghosh–Sivek–Zentner, *Homology lens spaces and* \(SL(2,\mathbb C)\), Lemma 4.1, printed pp. 10–11](https://maths.dur.ac.uk/users/raphael.zentner/homology4.pdf#page=10):
\[
   \pi_1(N)=\langle x,z\mid xzx^{-1}=z^{-1}\rangle,\qquad
   (\sigma,\ell)=(x^2,z).
\]
Here \(\sigma\) is the actual peripheral fibre of the disk-base fibration with two order-two cones, and \(\ell\) the actual rational longitude of the bundle. These are primitive torus basis slopes; the actual former \(U\)-longitude therefore attaches to \(\sigma\ell^n\) for some signed \(n\), up to taking the whole slope inverse, because it meets the image of \(\lambda_B\) once. No unprovided meridian shear for the pinch is assumed. Since \(\lambda_U\) is integrally zero, the actual solid-torus pinch of \(U\) along \(\lambda_U\) (Ghosh–Sivek–Zentner's Proposition 4.2) gives degree one \(Y'\to N(\sigma\ell^n)\), or equivalently the same actual quotient on group abelianizations. In the true basis
\[
      H_1\bigl(N(\sigma\ell^n);\mathbb Z\bigr)
      =(\mathbb Z[x]\oplus C_2[z])/\langle2[x]+n[z]\rangle.
\]
Its order is four for every \(n\); it is cyclic precisely for odd \(n\). As a quotient of the original \(C_4\), it must be cyclic. This is the exact reason \(n\) is odd, even though the true boundary shear itself is not fixed.

## 2. Both signed odd slopes

If \(|n|\ge3\), set \(x\mapsto j\) and \(z\mapsto e^{i\pi/|n|}\) in the unit quaternions. These elements satisfy both the inversion relation and the genuine fill relation \(x^2z^n=1\); \(j\) does not commute with the specified noncentral circle element. Thus the genuine \(N(\sigma\ell^n)\) has nonabelian image, and the two surjective group maps above transfer that same image to \(Y\).

In the remaining cases \(n=\pm1\), the unoriented actual \(U\)-longitude is \(\sigma^{\pm1}\ell\). Apply [*Homology lens spaces and* \(SL(2,\mathbb C)\), Proposition 4.3, printed pp. 11–13](https://maths.dur.ac.uk/users/raphael.zentner/homology4.pdf#page=11) directly to the marked \(U\cup N\). Here \(H_1(U)=\mathbb Z\), the actual \(U\) is irreducible with injected torus boundary, and \(H_1(Y')\) is cyclic finite as a quotient of \(C_4\) (in fact it is \(C_4\) by the genuine cap quotient just computed). Its exact slope requirement is the displayed \(\sigma^{\pm1}\ell\). Hence \(Y'\) has a nonabelian \(SU(2)\) representation, pulled back along the genuine degree-one group surjection from \(Y\). The source proposition obtains this compact representation by the genuine twisted-bundle character and an essential curve in a cut-open pillowcase, not by recognizing any unknown closed group or assuming that a complex representation is compact.

This gives all allowed signed odd values of \(n\). In the genus-two residual, the genuine \(B\) longitude has order two precisely when the supplied old lens knot has homological order two. Thus this route alone resolves that branch; the independent cover-based construction retains exact homology and in that actual reciprocal chart can additionally exhibit the binary-dihedral image in the actual unpinched cap.