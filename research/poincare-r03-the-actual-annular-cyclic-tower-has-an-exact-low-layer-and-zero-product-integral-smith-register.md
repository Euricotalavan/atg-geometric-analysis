# The actual annular cyclic tower has an exact low-layer and zero-product integral Smith register

**R591 — exact integral refinements of the actual annular Laurent matrix.** In the genuine situation of the [annular Laurent theorem](poincare-r03-the-actual-annular-slit-ordinary-cyclic-tower-has-an-exact-quadratic-alexander-matrix-and-betti-register.md), write \(W_n\) for the actual \(n\)-fold ordinary cyclic layer of \(W_{\mathrm a}\) dual to its marked seam. In particular \(W_1=W_{\mathrm a}\) and \(W_3=N\). Then
\[
 H_1(W_1;\mathbb Z)\cong H_1(W_3;\mathbb Z)
     \cong \mathbb Z\oplus C_2\oplus C_{|2-3tp|},
\]
and the actual covering \(W_3\to W_1\) induces an isomorphism on the torsion groups. In the entire actual \(tp=0\) row put \(\kappa=p\) if \(t=0\), and \(\kappa=2t\) if \(p=0\); both definitions give zero at their intersection. Then the exact groups for all actual \(n\) are
\[
 H_1(W_n;\mathbb Z)\cong
 \begin{cases}
       \mathbb Z\oplus C_2^2 & n\text{ odd},\\
       \mathbb Z^2\oplus C_{|n\kappa|} & n\text{ even},
 \end{cases}
\]
where \(C_0\) denotes \(\mathbb Z\). The known identifications are of these actual homology groups, not of the closed manifolds.

## 1. The actual layers one and three

The genuine cyclic quotient \(N\to W_{\mathrm a}\) is the marked \(3\)-layer: the three actual copies of the connected bank and product strip alternate cyclically, and the real \(C_3\)-map simply identifies those copies; a real seam passage is the graph generator modulo three. The Laurent theorem presents the bank contribution as the cokernel of \(M(z)\), with the additional actual integral incidence cycle \(\mathbb Z\). For \(z=1\), its entries are \(p,2d,d+1,-2t(2d+1)\). These are all even and
\(\gcd(2d,d+1)=2\) because \(d\) is odd. The determinant has absolute value \(|3d+1|=2|2-3tp|\), which is nonzero and divisible by four since \(p\) is even. The actual first Smith entry is therefore \(2\) and the second is \(|2-3tp|\).

For the actual third cyclic layer, the true bank map downstairs sends the three copies of the two-port lattice to their sum in the single bank, hence is precisely the evaluation \(z\mapsto1\) on the presented cokernels. This evaluation fits into the integral exact sequence
\[
 0\longrightarrow \Lambda/(z^2+z+1)
       \xrightarrow{\;\cdot(z-1)\;} \Lambda/(z^3-1)
       \xrightarrow{\;z\mapsto1\;} \Lambda/(z-1)\longrightarrow0 .
\]
Exactness follows by cancellation of \(z-1\) in the integral Laurent polynomial domain and divisibility for evaluation. On the left coefficient ring, the exact determinant of \(M(z)\) is \(-z\), a unit, so the true left matrix is invertible. Apply the same sequence to the two columns and rows with the vertical map \(M(z)\); the snake lemma gives an isomorphism of the middle and right cokernels, by that actual evaluation. These are finite here, so they are exactly the torsion groups of the corresponding physical closed layers, separated from the actual free incidence cycle. The latter winds with real graph degree three downstairs. This verifies the actual torsion pushforward, not only equality of its order.

## 2. Exact integral shears when the product is zero

Here \(d=1\); write \(s=z+1\). If \(t=0\), the true \(M(z)\) presents \(s e=0\) and \(p e+s f=0\). Hence its cokernel is free as an abelian group on \(e,f\), with \(s(e)=0\) and \(s(f)=-p e\). There are no extra integral relations: these prescriptions give a \(\Lambda\)-module on the free abelian basis, since \(z=-1+s\) is invertible for this shear with \(s^2=0\), and the two presentations map inversely to one another on the two generators. If \(p=0\), the real relations instead are \(s f=0\), \(s e-2t(2s-1)f=0\), equivalently \(s(e)=-2t f\) and \(s(f)=0\). The same explicit free abelian model works, and interchanging the two named generators gives exactly the former shear description with coefficient \(2t\). In either case \(s^2=0\) and the shear coefficient is the actual even integer \(\kappa\).

Specialization to the physical \(n\)-layer quotients this module by \((z^n-1)\). Because \(z=-1+s\) with \(s^2=0\), for even \(n\) this operator is \(-n s\); it gives the single relation \(n\kappa e=0\) in a suitable ordered free basis, leaving the bank group \(\mathbb Z\oplus C_{|n\kappa|}\). For odd \(n\) the operator is \(-2+n s\) and gives \(2e=0,\ 2f+n\kappa e=0\). Since \(\kappa\) is even this is exactly \(C_2^2\), with no hidden extension. Add the actual free integral incidence summand in each case to obtain the stated registers. No finite occurrence of a particular \(t,p\) is used or inferred. \(\square\)