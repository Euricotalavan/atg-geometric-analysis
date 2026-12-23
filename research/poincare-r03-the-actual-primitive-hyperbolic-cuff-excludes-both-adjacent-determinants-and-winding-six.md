# The actual primitive hyperbolic cuff excludes both adjacent determinants and winding six

In the supplied genus-two distance-at-least-three simply connected primitive hyperbolic cuff branch, let \(q=|r|\) and \(p=|s|\) be the actual coprime Klein winding and determinant. For every \(q\ge3\), both \(p=2q-1\) and \(p=2q+1\) are impossible. In particular \(q=6\) is impossible, and with the previous actual exclusions the branch has \(q\ge7\). This concerns only this marked cuff branch.

## 1. The two adjacent actual determinants

By the [actual primitive mixed-rim obstruction](poincare-r03-the-actual-mixed-klein-ribbon-rim-is-primitive-in-the-original-twisted-bank.md), the genuine fibre genus \(G\) satisfies \(G\ge q+2\). The [actual coherent polynomial](poincare-r03-coherent-instanton-polynomials-exclude-the-actual-four-framed-cuff-and-rigidify-eight.md) has increasing positive exponents \(1\le n_1<\cdots<n_k=G\) with alternating signs ending in \(+\), and \(p\le2k+1\). Let \(A=\Delta_b''(1)/2\). When \(k\ge2\), because \(n_{k-1}\le G-1\), the top pair contributes at least \(2G-1\). In each lower adjacent pair indexed \(j,j+1\), its positive square difference is at least \(2j+1\) since \(n_j\ge j\) and \(n_{j+1}\ge n_j+1\). The leftover \(n_1^2\), if present, is at least one. Thus the lower part contributes at least the alternating squares for consecutive exponents \(1,\dots,k-2\), namely \((k-2)(k-1)/2\). Hence
\[
                 A\ge 2G-1+\frac{(k-2)(k-1)}2 .
\]

The [actual marked Casson calculation](poincare-r03-the-actual-primitive-klein-cap-determines-the-casson-alexander-coefficient-and-excludes-odd-large-winding-at-breadth-two.md) gives
\[
 A=\frac{(4q-1)(2q-1)}{12}+\epsilon\left(\frac p4-2q\,s(p,q)\right),\qquad \epsilon\in\{+1,-1\},
\]
with \(s(p,q)\) the Dedekind sum. Use \(s(1,q)=(q-1)(q-2)/(12q)\) and \(s(-1,q)=-s(1,q)\). For \(p=2q-1\) the signed bracket before \(\epsilon\) is \((2q^2+1)/12\); \(\epsilon=-1\) yields \(A=q(q-1)/2\), and the other sign gives \((5q^2-3q+1)/6\), nonintegral since its numerator is odd. For \(p=2q+1\) the bracket is \((-2q^2+12q-1)/12\); \(\epsilon=+1\) gives \(A=q(q+1)/2\), and the other sign gives \((5q^2-9q+1)/6\), again nonintegral.

But if \(p=2q-1\), the actual chain has \(k\ge q-1\ge2\), so the lower bound above gives \(A\ge q(q-1)/2+6\). If \(p=2q+1\), it has \(k\ge q\), giving \(A\ge q(q+1)/2+4\). Both contradict the associated actual integer Casson coefficient.

## 2. The actual order-twenty-four cap

For \(q=6\), the same coherent bound \(k^2\le(5q^2-6q+4)/3=148/3\) gives \(k\le7\) and \(p\le15\). Every unit square mod \(24\) is \(1\), since an odd square is \(1\bmod8\) and a unit square is \(1\bmod3\). The [true Klein-cap linking condition](poincare-r03-the-actual-primitive-klein-cap-forces-a-square-linking-residue-modulo-four-r.md) therefore gives \(2r+s\equiv\pm1\bmod24\). Here \(2r\equiv12\bmod24\) for either sign, so \(|s|=p\le15\) must be \(11\) or \(13\). These are exactly \(2q-1,2q+1\), already excluded. The [actual exclusions through winding five](poincare-r03-the-actual-primitive-hyperbolic-cuff-cannot-have-twenty-surface-framing.md) now leave \(q\ge7\) in the stated branch.
