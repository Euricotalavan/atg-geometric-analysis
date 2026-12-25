# Every actual native quotient has an integral half-Alexander norm without a cyclic Fox presentation

Supply an actual knot exterior \(E\) in an actual oriented integral homology sphere \(Q\) and an actual free orientation-reversing involution \(\tau\) of \(E\) preserving the genuine unoriented meridian \(\mu\). Let \(M=E/\tau\), the genuine nonorientable quotient with its actual Klein-bottle boundary. No Heegaard chart, fibredness, cyclic Fox presentation, irreducibility or \(SU(2)\)-cyclicity hypothesis is assumed. In the actual preferred longitude coordinates let \(\Delta_E(s)\) be the symmetrically normalized Alexander polynomial of the genuine knot, with \(\Delta_E(1)=1\).

There is a normalized integral half-Alexander polynomial \(D(t)\), the centered order of the actual infinite cyclic Alexander module of \(M\), with \(D(1)=1\), and a unique integral polynomial \(P(z)\) with \(P(0)=1\), such that
\[
 D(t)=D(-t^{-1})=P(t-t^{-1}),\qquad
 \Delta_E(t^2)=D(t)D(-t).
\]
In particular the actual ordinary Alexander determinant satisfies
\[
             \Delta_E(-1)=|D(i)|^2>0 .
\]
It is an odd sum of two squares, and every prime congruent to \(3\bmod4\) has even valuation in it. The usual known-sphere form is the half-Alexander factorization for strongly negative amphicheiral knots of [Hartley–Kawauchi, *Polynomials of Amphicheiral Knots*, 1979, printed pp. 66–67](https://gdz.sub.uni-goettingen.de/download/pdf/PPN235181684_0243/PPN235181684_0243.pdf#page=73) and [Boyle–Chen, Theorem 4.2](https://ems.press/content/serial-article-files/47105?nt=1#page=12). Here the argument proves the result for the supplied arbitrary native ambient and quotient, in particular for the genuine exteriors produced by the equivariant JSJ replacements and leaf extraction. It does not assert arbitrary occurrence of an involution.

## 1. The actual common infinite cyclic cover

The true exterior has \(H_1(E;\mathbb Z)=\mathbb Z[\mu]\), \(H_2(E;\mathbb Z)=0\). The free Lefschetz calculation and actual boundary orientation give \(\tau_* = +1\) on \(H_1(E)\), and \(\operatorname{diag}(1,-1)\) on the real \((\mu,\lambda)\) boundary basis, as in the [native equivariant JSJ theorem, §1](poincare-r03-an-actual-toroidal-native-exterior-admits-a-marked-equivariant-jsj-orbit-extraction-or-longitude-replacement.md#1-genuine-disjoint-equivariant-tori-without-assuming-an-invariant-drawing). The actual quotient boundary is a Klein bottle whose orientation double is this actual boundary torus, conjugate to the glide in those slope coordinates. In particular the fundamental group of the genuine Klein-bottle boundary has generators \(a,b\) with \(aba^{-1}=b^{-1}\), and the orientation-double peripheral lifts have marked classes \(a^2=\mu^{\pm1}\), \(b=\lambda^{\pm1}\) (take the base path and orientation signs using this actual boundary parametrization).

In the actual regular orientation cover \(E\to M\), the extension of fundamental groups gives the integral group homology five-term sequence. The group \(C_2\) has \(H_2(C_2;\mathbb Z)=0\); its action on the actual \(H_1(E)=\mathbb Z\) is trivial. Hence
\[
 0\longrightarrow\mathbb Z[\mu]\longrightarrow H_1(M;\mathbb Z)
                    \longrightarrow C_2\longrightarrow0.
\]
The true boundary class \([a]\) maps to the nonzero orientation deck class, and \(2[a]\) is the image of \([\mu]\) up to sign. It follows that \(H_1(M;\mathbb Z)=\mathbb Z[a]\) with the orientation character precisely its reduction modulo two. This does not presume a group presentation of \(M\).

Let \(X\to M\) be the true infinite cyclic cover with deck generator \(t\) for the primitive degree \([a]\mapsto1\). The orientation cover is \(E=X/\langle t^2\rangle\): the actual degree of \(\mu\) in \(M\) is two, and that of \(\lambda\) is zero. Thus \(X\) is simultaneously the actual infinite cyclic cover of the genuine knot exterior, using the generator \(s=t^2\) (or its inverse if the actual meridian orientation is reversed, which does not change the symmetric \(\Delta_E\)). Write \(A=H_1(X;\mathbb Z)\) as a finitely presented \(\Lambda=\mathbb Z[t,t^{-1}]\)-module. Its restriction to \(\mathbb Z[s,s^{-1}]\) is the genuine knot Alexander module, without any additional summand.

The ordinary cellular cyclic-cover long exact sequence for quotienting by \(t^2\) has
\[
 A\xrightarrow{t^2-1}A\longrightarrow H_1(E;\mathbb Z)
       \longrightarrow H_0(X;\mathbb Z)\xrightarrow{0}H_0(X;\mathbb Z).
\]
The third arrow is an isomorphism because the two indicated groups are each \(\mathbb Z\) and it is surjective. Consequently \(t^2-1\) acts surjectively on \(A\), so each of \(t-1,t+1\) does also. Each is an automorphism: a surjective endomorphism of a finitely generated module over the Noetherian \(\Lambda\) is injective, by stabilization of the ascending kernels of its powers and surjectivity. This implies in particular that \(A_\mathbb Q=A\otimes\mathbb Q\) is torsion over \(R=\mathbb Q[t,t^{-1}]\), since otherwise its nonzero free part over that PID would contradict the surjectivity of \(t-1\).

Let the integer order of \(A\) be the greatest common divisor of the maximal presentation minors defining its zeroth Fitting ideal (order \(1\) if \(A=0\)). It exists and is nonzero because of this torsion property. Since \(A/(t\pm1)A=0\), specialization of the presentation matrix at either sign gives a surjection of free integral groups onto its target. Its maximal minors therefore generate the ideal \((1)\) over \(\mathbb Z\). As the order divides each such minor in \(\Lambda\), its evaluations at \(1\) and at \(-1\) are both units. Thus this integral order is primitive and is also the order of the \(R\)-torsion module \(A_\mathbb Q\), up to a rational Laurent unit.

## 2. Twisted duality of the actual quotient module

The actual infinite cyclic cover of the boundary is connected because its real generator \(a\) has degree one, and it is a cylinder \(S^1\times\mathbb R\) with core \(b\); the true \(t\)-action reverses that core. Therefore \(H_1(\partial X;\mathbb Z)=\Lambda/(t+1)\). Its map into \(A\) is zero since \(t+1\) is injective on \(A\). Both \(X\) and its boundary are connected. The genuine pair exact sequence gives
\[
                 H_1(X,\partial X;\mathbb Z)\cong A .
\]

For the rational chain calculation, the actual compact \(M\) has nonempty boundary and a finite two-dimensional spine; the corresponding cyclic-cover chain complex is therefore chain homotopy equivalent to a finite free \(R\)-complex in degrees 0 through 2. Its Euler characteristic is zero (the actual orientation double has Euler characteristic zero). Both \(H_0(X;\mathbb Q)=R/(t-1)\) and \(A_\mathbb Q\) are torsion. Thus \(H_2(X;\mathbb Q)\) has rank zero over \(R\); it is a submodule of a free top chain module in the spine model, and hence zero.

For the actual compact manifold pair \(M,\partial M\), twisted Poincaré–Lefschetz duality on the cyclic cover uses the deck-ring involution \(\bar t=-t^{-1}\). This is exactly the orientation character times group inversion; the cellular intersection pairing on primal and relative dual lifts is the one in the [actual skew Fox proof, §1](poincare-r03-the-actual-nonorientable-native-quotient-has-an-integral-skew-reciprocal-fox-polynomial.md#1-integral-absolute-and-relative-modules-and-the-actual-duality-convention), which does not require cyclicity of the Alexander module for the chain duality. See also [Ranicki, *An introduction to algebraic surgery*, Definition 1.5](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/ranicki.pdf#page=10). The genuine pair identification above therefore gives
\[
 A_\mathbb Q \cong
       \overline{H^2(\operatorname{Hom}_R(C_*(X;\mathbb Q),R))},
\]
where the bar indicates twisting the \(R\)-module structure by the displayed involution and the homology/cohomology is calculated by this finite free equivariant chain complex. Over the PID \(R\), the usual universal coefficient sequence for this dual chain complex identifies that degree-two cohomology with \(\operatorname{Ext}_R^1(A_\mathbb Q,R)\), since the \(H_2\) term is zero. A finite direct sum of cyclic torsion \(R\)-modules has the same order polynomial as its \(\operatorname{Ext}^1_R(-,R)\): for each summand \(R/(f)\) this follows from the actual presentation multiplication by \(f\). No assertion is made that the integral \(A\) itself is cyclic.

Consequently the integer order is associate to its substitution \(t\mapsto -t^{-1}\) over \(R\). Both Laurent polynomials are primitive over \(\mathbb Z\), so the proportionality rational Laurent unit has coefficient \(\pm1\) by Gauss's lemma. Move the lowest exponent to zero and normalize its value at one to one, giving a polynomial \(F\) of degree \(d\) and nonzero constant coefficient. Support comparison gives \(F(t)=c t^d F(-t^{-1})\), \(c=\pm1\). Applying the identity twice shows \((-1)^d=1\), so \(d=2e\) is even. Its centered representative \(D=t^{-e}F\) now satisfies \(D(t)=\pm D(-t^{-1})\). The sign is positive: \(i=-i^{-1}\), and the integral Laurent evaluation \(D(i)\) cannot be zero because reduction modulo the Gaussian prime \(1+i\) is \(D(1)=1\) modulo that prime. This gives the asserted unique centered normalization and exact skew identity. The fixed Laurent ring is \(\mathbb Z[t-t^{-1}]\), since \(t^j+(-t^{-1})^j\) satisfies the recurrence \(U_{j+1}=zU_j+U_{j-1}\) for \(z=t-t^{-1}\), \(U_0=2,U_1=z\); pairing coefficients gives the full fixed ring. Its highest Laurent exponent ensures uniqueness of the integral \(P\). Evaluation at \(t=1\) gives \(P(0)=1\).

## 3. Exact norm under the real degree-two change of deck generator

Put \(S=\mathbb Q[s,s^{-1}]\), \(s=t^2\). The ring \(R\) is genuinely free over \(S\) in basis \(1,t\). For any nonzero Laurent polynomial \(f\in R\), multiplication by \(f(t)\) on this rank-two free \(S\)-module has \(S\)-determinant \(f(t)f(-t)\): after extension of scalars to the rational fraction field of \(R\), the two conjugate embeddings of the quadratic extension \(s=t^2\) diagonalize it. Thus the cyclic \(R\)-module \(R/(f)\), restricted to \(S\), has the indicated norm order. Applying the PID decomposition to \(A_\mathbb Q\) and multiplying these determinants proves that the actual order of the genuine \(E\) module under its genuine \(s\)-action is, up to rational Laurent unit, \(D(t)D(-t)\). The product lies in \(\mathbb Z[s,s^{-1}]\), has value \(1\) at \(s=1\) since the skew identity gives \(D(-1)=D(1)=1\), and is symmetric under \(s\mapsto s^{-1}\) by the same identity. The actual normalized symmetric \(\Delta_E(s)\) is likewise the integral primitive order of that module, so the two coincide exactly (their symmetry fixes the Laurent shift and their values at one fix the rational scalar).

Setting \(t=i\) yields the asserted determinant formula, with \(D(-i)=\overline{D(i)}\). Its integer value is odd by the reduction modulo \(1+i\), and positive by the nonzero Gaussian evaluation already established. The elementary sum-of-squares divisibility condition follows since, if a prime \(p\equiv3\bmod4\) divides a sum of two integer squares, \(-1\) is not a square modulo \(p\), so both summands are divisible by \(p\); iterating proves the valuation is even. This conclusion uses the true quotient and its primitive mark, not the special old genus-two one-relator presentation or identification of the actual ambient with the known sphere.
