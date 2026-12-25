# An actual Kobayashi case-three splitting with first homology of order two has an irreducible SU(2) representation

Let \(L=P\cup_T B\) be an actual [Kobayashi case (iii) torus decomposition](https://ir.library.osaka-u.ac.jp/repo/ouka/all/6170/ojm21_02_14.pdf#page=2) of a closed orientable irreducible manifold with \(H_1(L)=C_2\). Thus \(T\) is incompressible, \(P\) is the actual disk-base Seifert piece with two or three true old cone orders \(a_1,\dots,a_k\), and \(B\) is the exterior of the supplied actual two-bridge knot \(K\) in the known \(S^3\); the actual regular fibre \(h_P\) is identified with the true meridian \(\mu\) of \(K\). Then \(\pi_1(L)\) has an irreducible \(SU(2)\) representation. No rank assumption or recognition of an unknown closed knot ambient is used.

## 1. Actual null-cap slope

The actual \(B\)-boundary row in \((\mu,\lambda)\), with \(\lambda\) its genuine preferred longitude, is \((1,0)\). For the actual free row of \(P\) on the same torus, write \((H,b)\), orienting its free generator so that \(H>0\). As in the integral Mayer–Vietoris and boundary calculation in the [actual case (i) theorem, §1](poincare-r03-an-actual-kobayashi-case-one-splitting-with-first-homology-of-order-two-has-an-irreducible-su2-representation.md#1-true-integral-peripheral-images-and-representation-extension), the two free boundary rows are primitive, and
\[
              t_P|b|=2,\qquad t_P=|\operatorname{Tor}H_1(P)|.
\]
In particular \(b\ne0\) and the genuine primitive \(P\)-null slope is
\[
                            \lambda_P=b\mu-H\lambda .
\]

For completeness the genuine actual Seifert relation rows give
\[
                    H=\operatorname{lcm}(a_1,\dots,a_k)\ge2.
\]
Indeed in the integral abelianization with \(k\) actual cone generators \(x_i\) and a true fibre generator \(h_P\), the only rows are \(a_i x_i+\beta_i h_P=0\), with \(\gcd(a_i,\beta_i)=1\). Each \(a_i\) must divide the free degree of \(h_P\). Conversely their least common multiple gives integer coordinates for every \(x_i\), and the resulting vector of values is primitive: for each prime dividing that common multiple, choose an order attaining the maximal valuation, so that \(x_i\)'s value is not divisible by that prime. Hence the least common multiple is the exact positive free degree. The actual cap slope is a nonzero reduced fraction \(b/(-H)\) with \(0<|b/H|\le1\).

## 2. Actual representation and extension

The true \(B\)-boundary is incompressible, as it comes from the genuine incompressible torus of the actual decomposition. Its exterior is irreducible, being a torus side in the actual irreducible \(L\), and the true two-bridge knot is not the unknot because the unknot exterior is a solid torus. The known \(S^3\) is \(SU(2)\)-abelian and its homology is annihilated by two, while the actual knot is nullhomologous in it. [Ghosh–Sivek–Zentner, Theorem 3.5, printed pp. 14–15](https://www.maths.dur.ac.uk/users/raphael.zentner/homology-rp3.pdf#page=14) supplies an actual irreducible \(SU(2)\) representation of the genuine \(B(\lambda_P)\) surgery. One can equally apply [Kronheimer–Mrowka, *Dehn Surgery, the Fundamental Group and SU(2)*, Theorem 1](https://people.math.harvard.edu/~kronheim/hrpthree.pdf#page=1): the theorem gives a noncyclic image, and the actual cap abelianization has order \(2/t_P\), so a noncyclic image cannot be abelian. The argument uses the actual \(b\mu-H\lambda\) slope, not a knot-type replacement with freely chosen longitudes.

Restrict the cap representation to \(B\). Since it kills the true \(\lambda_P\), its actual torus restriction factors through the primitive true \(P\)-degree. Extend it over \(P\) as that abelian degree character and match the true torus restrictions. The glued representation is nonabelian on \(B\) and hence irreducible on \(L\). This proves the case (iii) assertion alone. It does not transfer to an arbitrary surgery on \(L\) or assert that any other chart has this case.
