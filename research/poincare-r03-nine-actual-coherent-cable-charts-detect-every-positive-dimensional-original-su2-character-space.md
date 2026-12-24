# Nine actual coherent cable charts detect every positive-dimensional original SU(2) character space

Let \(M=A\cup_S B\) be a supplied genuine strongly irreducible genus-three splitting of an integral homology sphere. Start with one actual marked free basis \(x_1,x_2,x_3\) in the old bank \(A\), and use its images in \(G=\pi_1(M)\). There is a roster of just **nine genuine coherent cable chart choices** such that, if the original \(SU(2)\) character space has positive dimension (equivalently, infinitely many conjugacy classes), at least one chart has a nondegenerate interval of actual noncommuting near traces. On that **one** chart every sufficiently large coherent order has linearly many distinct dense honest characters killing the true inverse core, of each sign of the common near fibre. The chart can be chosen once, not separately for successive orders or signs. Nothing asserts that the character space of an arbitrary supplied original has positive dimension.

## 1. The finite genuine chart roster and the original trace coordinates

Write a chart's actual two reference near basis words in the order \((a_0,b_0)\), with \(b_0^n\) the common near fibre at order \(n\). Take the six ordered choices \((x_j,x_i)\) for \(i\ne j\), and the three choices \((x_i,x_ix_j)\) for \(i<j\). A pair in the first list is part of the original actual free basis up to permutation. In the second list replace the actual generator \(x_j\) by \(x_i x_j\) by a single genuine handle slide and take the unused third generator as its complementary old handle. Equivalently use the [actual genus-three Nielsen realization](poincare-r03-every-finite-binary-icosahedral-original-character-admits-a-genuine-quaternionic-near-disk-choice.md#2-realize-the-basis-changes-inside-the-genuine-old-bank). In each case take the real co-core of the complementary old handle, transfer that actual disk, and **rebuild** the genuine coherent cable family in the resulting marked genus-two cut, using the physical [order-family construction](poincare-r03-the-actual-near-cable-orders-give-a-single-three-torus-marked-far-parent.md) and the labelled old scars. These are chart choices made on the supplied original, not arbitrary substitutions in one fixed chart. Carry a common access, so simultaneous inner conjugacy has no effect on traces or on the actual power commutator. The original splitting and group do not change.

The old \(A\) maps onto \(G\). Thus a representative of an original character is determined by its actual triple \(X_i=\rho(x_i)=s_i+v_i\) of unit quaternions, with scalar \(s_i\) and vector \(v_i\in\mathbb R^3\), and conjugacy is exactly simultaneous rotation of the three vectors. The six honest traces of \(x_i\) and \(x_i x_j\) for \(i<j\) determine all \(s_i\) and the Gram matrix:
\[
   \operatorname{tr}X_i=2 s_i,\qquad
   \operatorname{tr}(X_iX_j)=2(s_i s_j-\langle v_i,v_j\rangle),\qquad
   \|v_i\|^2=1-s_i^2.
\]
Two vector triples with the same Gram matrix are related by an orthogonal map, by the isometry of their spans defined by corresponding vectors. If the span has rank less than three, the map extends to a rotation, correcting its determinant on the nonzero orthogonal complement if necessary. If the rank is three, there are at most two rotation classes, distinguished by the sign of \(\det(v_1,v_2,v_3)\). The seventh trace \(\operatorname{tr}(X_1X_2X_3)\) determines this signed determinant, because the scalar part of the product is
\[
 s_1s_2s_3-s_3\langle v_1,v_2\rangle
              -s_1\langle v_2,v_3\rangle
              -s_2\langle v_1,v_3\rangle-\langle v_1\times v_2,v_3\rangle.
\]
Consequently seven traces separate full \(SU(2)\) orbits, including all rank-degenerate triples, while the six short traces alone are finite-to-one with at most two classes per value.

The seven-coordinate image of the original character space is compact and semialgebraic: use quaternion coordinates and the polynomial relators of an actual finite presentation, followed by these polynomial traces and real quantifier elimination. The original compact quotient maps homeomorphically onto this image by separation. This also makes the equivalence of positive dimension and infinitely many classes precise. For each of the nine genuinely marked charts, the trace of \(b_0\) on the open condition \([\rho(b_0),\rho(a_0)]\ne I\) is likewise semialgebraic.

## 2. One of the nine charts must have an interval

Suppose all nine noncommuting trace images are finite. For a fixed \(i\), an original character with \(X_i\) noncentral must have \([X_i,X_j]\ne I\) for at least one \(j\ne i\). Otherwise every entry of the generating triple would lie in the same circle centralizer of \(X_i\); the image would be abelian, hence trivial because \(G\) is perfect, contrary to \(X_i\) being noncentral. Therefore the full trace image of \(x_i\) is contained in the two finite noncommuting images for the appropriate ordered choices, together with \(\{2,-2\}\).

For \(i<j\), the product \(X_i X_j\) commutes with \(X_i\) if and only if \(X_j\) commutes with \(X_i\), by cancelling \(X_i\) in the group equality. Thus on the noncommuting locus the trace of \(x_i x_j\) is in the finite image of its designated product chart. On the commuting locus the two matrices are simultaneously diagonalizable, including the central cases. For each pair of scalar traces from the already finite single-generator lists, their product trace is one of
\[
                    2\cos(\theta_i+\theta_j),\qquad
                    2\cos(\theta_i-\theta_j),
      \qquad 0\le\theta_r=\arccos(\operatorname{tr}X_r/2)\le\pi .
\]
It too is finite. All six short trace images would consequently be finite; the finite-to-one Gram calculation would force finitely many original characters. This contradicts positive dimension. At least one of the nine charts therefore has an infinite semialgebraic trace image on its own true noncommuting locus, and hence contains a nondegenerate interval.

Apply the [actual coherent signed angle grid](poincare-r03-the-entire-actual-coherent-cable-core-match-spectrum-is-one-fixed-locus-and-an-exact-angle-grid.md) to that chosen family. In its noncommuting locus the old core-killing quotient is precisely \([\rho(b_0)^n,\rho(a_0)]=I\), and the trace at angle \(j\pi/n\) has genuine fibre sign \((-I)^j\). Any closed angular subinterval of positive length \(\ell\) in the selected trace interval contains \(\ell n/(2\pi)+O(1)\) grid angles of each parity. Deleting the finitely many binary icosahedral traces, independently of \(n\), leaves that same linear lower bound up to its constant error. Each remaining trace comes from a dense original character and hence from a dense character of the actual preferred zero killing the true inverse core. This uses exact marked quotient identifications, not approximation to a root of unity or a claim that far-compatible points always match. Distinct traces supply distinct characters. Nothing is inferred for a finite original character space, or for a preassigned old co-core outside this roster.