# Every actual odd-degree branched cap of a negative invariant knot has square finite homology and paired odd-primary linking summands

**R611 — genuine branched Alexander order and orientation-negative linking pairing.** Retain the actual negative-invariant knot in an integral homology sphere with its actual marked cyclic exterior and [integral normalized half-Alexander norm](poincare-r03-every-actual-negative-invariant-knot-in-an-integral-homology-sphere-has-a-marked-integral-half-alexander-norm-and-sum-of-squares-determinant.md). Use its true \(n\)-fold cyclic branched cover \(Q_n\) and actual lifting action as in [the genuine negative branched tower](poincare-r03-a-genuine-negative-invariant-knot-over-a-simply-connected-source-has-a-marked-cyclic-branched-tower-with-exact-lift-parity-and-fixed-loci.md). In particular the upstairs meridian is the actual primitive slope mapping to \(n\mu\).

For odd \(n\), if the actual \(\Delta_K(t)\) has no \(n\)-th root-of-unity zero, then \(H_1(Q_n;\mathbb Z)\) is finite and
\[
         |H_1(Q_n;\mathbb Z)|
         = \left(\prod_{\zeta^n=1}P(\zeta)\right)^2,
\]
where \(P(s)\) is the actual normalized downstairs polynomial of the half-Alexander norm and the bracket is an integer. Furthermore at each odd prime \(\ell\), the \(\ell\)-primary component of the actual finite group \(H_1(Q_n;\mathbb Z)\) splits into two summands that are mutually Pontryagin-dual, both totally isotropic for its actual nonsingular linking form. More explicitly they are the positive and negative eigensubgroups of the genuine orientation-negative involutive lift \(R_n^n\). In particular the group at each odd prime is isomorphic to \(B_\ell\oplus B_\ell\) for a suitable finite abelian \(\ell\)-group. There is no claim that the analogous integral splitting holds at the prime two. The square order is weaker than such a group splitting and is stated separately. If \(\Delta_K\) has an \(n\)-th root-of-unity zero, the actual first homology is infinite, and none of the finite-total-order or finite-full-group statements is asserted.

## 1. Actual meridian filling and cyclic Alexander module

Let \(\Lambda=\mathbb Z[t,t^{-1}]\), with \(t\) the exact ordinary meridional covering transformation of the real knot exterior \(E\). Let \(C_*\) be the cellular chain complex of its actual infinite cyclic cover \(E_\infty\), using a finite CW decomposition on the compact exterior. Its groups \(C_j\) are finite-rank free \(\Lambda\)-modules. Write \(A=H_1(C_*)\), its actual Alexander module, with the ordinary Seifert-matrix presentation \(V-tV^T\) obtained in the integral homology sphere.

The actual ordinary \(n\)-fold cyclic exterior cover \(E_n\) has cellular complex \(C_*/(t^n-1)C_*\), by the actual deck quotient. Since multiplication by \(t^n-1\) is injective on the free chain groups, the actual long exact sequence from this quotient gives
\[
      0\longrightarrow A/(t^n-1)A
      \longrightarrow H_1(E_n;\mathbb Z)
      \xrightarrow{\partial} \mathbb Z
      \longrightarrow0.
\]
Indeed \(H_0(E_\infty;\mathbb Z)=\mathbb Z\) with trivial deck action, since the real infinite cyclic cover is connected; its kernel for multiplication by \(t^n-1\) is all of \(\mathbb Z\). The connecting map here sends the genuine primitive lifted meridian \(\mu_n\) to one up to the natural orientation sign: lift its actual loop to \(E_\infty\), starting at the real chosen basepoint. Its endpoint is the \(t^n\)-translate of that point, since its genuine projection is the original meridian traversed \(n\) times. Its chain boundary is therefore \((t^n-1)\) times that point. Dividing by the actual chain multiplication gives the indicated generator of \(H_0\). This verifies the \(\mathbb Z\)-splitting by the actual meridian, not an unspecified homology generator.

The true cyclic branched cover \(Q_n\) is the actual solid-torus meridional filling of this ordinary \(E_n\) along that particular \(\mu_n\). The ordinary integral Mayer–Vietoris sequence for that filling gives \(H_1(Q_n)=H_1(E_n)/\langle[\mu_n]\rangle\): the actual other primitive boundary direction identifies with the attached solid-torus generator, and the indicated actual meridian vanishes. Thus
\[
                         H_1(Q_n;\mathbb Z)
                              \cong A/(t^n-1)A.
\]
This is precisely the marked branched cap homology, not a conjectural exterior-to-closed transfer.

The square presentation of \(A\) now gives a square finite integral presentation matrix for this group: use \(V-tV^T\) on the free \(\mathbb Z[t]/(t^n-1)\) coefficient module of rank \(n\) over \(\mathbb Z\). Over \(\mathbb C\) the latter diagonalizes by evaluation at the distinct \(n\)-th roots of unity, so the determinant of the resulting integral presentation is
\[
                              \prod_{\zeta^n=1}\det(V-\zeta V^T).
\]
Each factor differs from the actual normalized \(\Delta_K(\zeta)\) only by the evaluation of an integral Laurent unit. Their product has absolute value unaffected by those units. Therefore if any factor vanishes the integral matrix has rank deficit, giving infinite first homology, and otherwise its absolute nonzero determinant is the exact finite group order
\[
                    |H_1(Q_n;\mathbb Z)|
                               =\left|\prod_{\zeta^n=1}\Delta_K(\zeta)\right|.
\]
The factor at \(1\) is exactly one for the normalized Alexander polynomial. All these arguments apply to the knot in the actual integral homology sphere; no homology of an unrecognized cap was assumed.

## 2. Integral square from the genuine half-Alexander polynomial when \(n\) is odd

The actual normalized polynomial \(P(s)\) has \(P(s)=P(-s^{-1})\), \(P(1)=P(-1)=1\) and
\[
                              \Delta_K(s^2)=P(s)P(-s).
\]
For odd \(n\), squaring permutes the actual set of \(n\)-th roots of unity. Consequently
\[
 \prod_{\zeta^n=1}\Delta_K(\zeta)
    =\prod_{\xi^n=1}P(\xi)P(-\xi)
    =\prod_{\xi^n=1}P(\xi)P(\xi^{-1})
    =\left(\prod_{\xi^n=1}P(\xi)\right)^2.
\]
The product in parentheses is an integer: it is a Galois-invariant product of algebraic integers, since all powers, including negative powers, of a root of unity are algebraic integers and \(P\) has integral Laurent coefficients. Thus it is a rational algebraic integer. If the actual Alexander factors are nonzero the displayed square is a positive integer; combined with §1 it is the exact finite group order. If any factor vanishes, it is a zero resultant indicating the infinite-homology case and is not a finite homology order.

## 3. The genuine odd-primary linking splitting in the finite case

For odd \(n\) the actual negative branched tower supplies the unique lifting involution \(I=R_n^n\) of the original negative symmetry. It is a genuine orientation-reversing homeomorphism of the actual closed oriented \(Q_n\). In the finite homology case \(Q_n\) is a rational homology sphere by ordinary oriented Poincaré duality; its torsion linking form
\[
          \lambda:H_1(Q_n;\mathbb Z)\times H_1(Q_n;\mathbb Z)
                          \ \longrightarrow\ \mathbb Q/\mathbb Z
\]
is nonsingular and symmetric. Naturality for the actual \(I\), whose orientation degree is \(-1\), gives \(\lambda(I_*x,I_*y)=-\lambda(x,y)\). This follows directly from its usual bounding-chain definition: transport both cycles and a multiple-bounding chain under the homeomorphism, and the oriented intersection number changes by the ambient orientation sign.

On the actual \(\ell\)-primary component \(A_\ell\) for an odd prime \(\ell\), multiplication by two is invertible. The form on this primary component is nonsingular (different primary components pair to zero, since every value is killed by both respective orders). The two actual idempotent endomorphisms
\[
                         (1+I_*)/2,\qquad (1-I_*)/2
\]
therefore yield a genuine direct sum \(A_\ell=A_\ell^+\oplus A_\ell^-\), with \(I_*\) acting respectively by \(+1,-1\). The two divisions by two are unambiguous inverse multiplications in this finite odd-primary group. On either same-sign summand the anti-isometry relation says that twice its pairing vanishes, hence the pairing vanishes itself since all its values have \(\ell\)-power order and \(\ell\) is odd. Thus both summands are totally isotropic. The cross-pairing \(A_\ell^+\times A_\ell^-\to\mathbb Q/\mathbb Z\) has trivial kernel on each factor: an element pairing trivially with the opposite factor already pairs trivially with its own factor and hence with the full nonsingular \(A_\ell\). It follows that the maps of each factor to the Pontryagin dual of the other are injective; finite cardinalities then force these maps to be isomorphisms. This proves the exact dual splitting in the finite case. Any finite abelian group is abstractly isomorphic to its finite character dual, by its usual cyclic factor decomposition, so \(A_\ell\cong B_\ell\oplus B_\ell\) as asserted.

No division by two at the prime two has been used. The order-square assertion of §2 still includes any two-primary order in the finite case, but does not on its own prove a corresponding two-primary group splitting or metabolic linking form. All results above are for this actual negatively invariant knot and its true cyclic branched meridian; neither existence of a negative involution on an arbitrary source nor finite or simply connected branched homology is a premise or consequence beyond the explicitly tested actual Alexander norm. \(\square\)
