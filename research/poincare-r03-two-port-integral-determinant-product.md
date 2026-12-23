# Integral multiplication of genuine two-port determinants

Let \(N\) be a closed oriented connected \(3\)-manifold with \(H_1(N;\mathbb Z)=\mathbb Z\), and suppose a collection of disjoint actual tori has cyclic dual graph: each vertex piece has exactly two true torus boundary ports, with both physical incidences retained for a loop. The pieces may already include whole attached subtrees of a refined torus decomposition, so long as the chosen collection itself has this genuine cyclic graph. Fix a named actual seam \(T\) on that cycle and cut along it, giving the connected chain \(W\). For each constituent piece \(V_i\), write \(d_i\) for the **absolute** determinant of either real boundary inclusion \(H_1(T_{i,\pm};\mathbb Z)\to H_1(V_i;\mathbb Z)\). Then both port maps \(H_1(T)\to H_1(W)\) have absolute determinant
\[
                              \prod_i d_i .
\]
This includes singular ports. If \(T\) caps a genuine once-holed-torus Seifert surface in zero surgery, the product is the absolute determinant of its real Seifert form. This does not turn an integral homology filling into a standard sphere.

## 1. The actual integral chain and the block determinant

By the [integral graph Mayer–Vietoris calculation](poincare-r03-nonseparating-torus-integral-diagonal-and-seifert-form.md), §1, each genuine two-port group \(H_1(V_i;\mathbb Z)\) is free of rank two. The difference map from the direct sum of *all* actual edge lattices to the direct sum of vertex lattices is an integral isomorphism. Its restriction to the edge summands of a proper chain has primitive image; the quotient of the corresponding vertex sublattices is again free of rank two (else their direct sum with unused lattices would give torsion, or wrong rank, in that full integral quotient by the same restricted edge summands). By the actual tree Mayer–Vietoris sequence this smaller quotient is exactly the \(H_1\) of that physically glued chain. Thus every partial interval used below has the right true integral lattice, independently of whether a port is singular.

For a single step, let \(U,V\) be two such two-port pieces (a previously joined interval is allowed), with exact internal common seam lattice \(E\). Set \(A=H_1(U)\), \(B=H_1(V)\), with all three lattices free of rank two. The actual two signed comparison maps \(i:E\to A\), \(j:E\to B\) give
\[
  H=H_1(U\cup_E V)=(A\oplus B)/K(E),\qquad
  K e=(i e,-j e) .
\]
Here the subscript on the union denotes the genuine torus whose homology lattice is \(E\). The actual \(K\) is injective with primitive image and \(H\) is free of rank two by the preceding calculation. Fix ordered bases of \(E,A,B,H\), and choose lifts \(\widetilde h_1,\widetilde h_2\) of the \(H\) basis. The ordered columns \(K e_1,K e_2,\widetilde h_1,\widetilde h_2\) are an integral basis of \(A\oplus B\); let its determinant in the given vertex bases be \(\varepsilon=\pm1\). For the inclusion \(\iota_A:A\to H\), the determinant of the four columns \(K e_1,K e_2,a_1,a_2\) is \(\varepsilon\det \iota_A\) by projecting in this exact basis. The same columns in the given vertex basis form
\[
                       \begin{pmatrix}i&I\\-j&0\end{pmatrix}.
\]
Their determinant is \(\det j\) (interchange the two square blocks of columns, an even permutation). Consequently \(\det\iota_A=\varepsilon\,\det j\). Likewise for \(\iota_B:B\to H\) the matrix \(\begin{pmatrix}i&0\\-j&I\end{pmatrix}\) gives \(\det\iota_B=\varepsilon\,\det i\) in these ordered conventions. These identities hold also when an inclusion has rank less than two. When nonsingular, they also give the true cokernel index of each inclusion; in the singular case neither index is asserted finite.

The oriented boundary fundamental class and the cup pairing of any two classes of \(H^1\) give equality of the two absolute port determinants of each actual two-port piece. This applies both before and after gluing a partial interval. Take a first outer port of \(U\): its new map to \(H\) is the composite of its old actual map with \(\iota_A\), hence its absolute determinant is multiplied by \(|\det j|\), the incoming actual determinant at \(V\). Induction gives the stated product at the first outer port of \(W\); either repeat in reverse or use its actual boundary pairing for the second. For a single vertex with a loop this is just its two real ports; no induction or additional edge is required.

## 2. The one-annular pants application and a Seifert vertex check

In the [one-annular pants transfer](poincare-r03-one-annular-pants-lid-gives-genus-one-zero-surgery-chart.md), use the actual two-piece cap \(A'[r]\cup D[r]\) with seams \(\widehat Q^*,\widehat R_A\). Its genuine two-edge two-vertex graph is cyclic and the original cap core has \(H_1(N)=\mathbb Z\). Cut at the actual \(\widehat Q^*\), leaving the two named pieces still joined along the real \(\widehat R_A\). By the actual Seifert framing interpretation of the integral diagonal form, the signed \(d\) of that form is the determinant of a real Seifert matrix \(V_{Q^*}\). Thus
\[
 |\det V_{Q^*}|=
 \left|\det\!\left(H_1(\widehat R_A)\longrightarrow H_1(A'[r])\right)\right|
 \left|\det\!\left(H_1(\widehat R_A)\longrightarrow H_1(D[r])\right)\right|.
\]
In particular a zero factor gives a unit *homological* diagonal class by the \(d=0\) case of that earlier note, not a standard diagonal filling.

For comparison, if an actual two-port piece has a genuine Seifert base annulus with exceptional orders \(\alpha_i\), then its port determinant is precisely \(\prod_i\alpha_i\). Indeed kill the fibre and the base-boundary class at that actual port in its integral abelianization. The one planar base relation eliminates the other real boundary class, leaving exactly the independent cone torsion groups \(\bigoplus_i\mathbb Z/\alpha_i\); relation coefficients involving the fibre have disappeared. This is the actual cokernel of the port map, so gives the claimed determinant, including the empty-product value one for a product piece. This calculation does not assume that the two actual one-annular cap vertices are Seifert, that either factor is one, or that a unit norm recognizes the original filling.
