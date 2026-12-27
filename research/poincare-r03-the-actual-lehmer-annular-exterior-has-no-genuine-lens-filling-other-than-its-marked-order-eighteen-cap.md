# The actual Lehmer annular exterior has no genuine lens filling other than its marked order-eighteen cap

**R614 — exact 36-case torsion check on a supplied annular exterior.** Retain the actual nonstandard simply connected source and actual opposite two-linking primitive scar row of [the exact Lehmer annular theorem](poincare-r03-the-oppositely-signed-two-linking-primitive-third-bank-row-forces-the-exact-lehmer-monodromy-polynomial.md). In the original preferred coordinates the marked actual lens filling has signed coefficient \(f=-18s\). It is the only filling of this actual hyperbolic exterior which gives a genuine lens space. In particular no identification of an arbitrary cyclic fundamental group with a genuine lens is used or asserted.

By [the full Culler–Gordon–Luecke–Shalen Cyclic Surgery Theorem, printed p.237/PDF p.2](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=2), any additional genuine lens slope is at distance at most one from each of the actual simply connected meridian and the actual cyclic annular lens slope. The theorem applies to the genuine compact orientable irreducible knot exterior \(E\) with one torus boundary and hyperbolic interior, independently of the original closed source's irreducibility. The meridional cap itself is not a genuine lens, since it is the supplied nonstandard simply connected \(Q\). Distance one from the meridian makes any other candidate \(h\mu+\lambda\) for an integer \(h\). Its distance to \(f\mu+\lambda\) is \(|h-f|\); excluding \(f\) leaves \(h=f-1,f+1\), of absolute orders 17 and 19. Order 19 contradicts the [same-source actual genus upper range](poincare-r03-every-actual-lens-surgery-over-a-nonstandard-simply-connected-source-must-have-a-hyperbolic-fibred-exterior-and-integral-middle-range.md), since the actual fibre genus is five and \(4g-2=18\).

Suppose the actual order-17 cap were a genuine lens. Use the common character variable \(T\) whose class is the **actual** original meridian, hence the actual new core generator by distance one. In any actual genus-one Heegaard chart of this genuine lens both solid-torus core classes are generators, so their classes are \(T^i,T^j\) for units \(i,j\bmod17\). No further restriction on their marked signs is required. The uniform torsion computation of [the genuine lens torsion argument, §1](poincare-r03-an-actual-primitive-third-bank-scar-cannot-have-aligned-linking-two-by-its-marked-lens-torsion.md) uses the ordinary knot exterior and any supplied real genus-one description of its cap. It gives a single signed monomial across the nontrivial character fields. In the integral group ring \(\mathbb Z[T,T^{-1}]/(T^{17}-1)\), this forces
\[
     \tag{1}
        \Delta_a(T)(T^i-1)(T^j-1)=\pm T^u(T-1)^2 .
\]
Indeed the difference vanishes at all nontrivial 17th roots by the actual cut-and-cap torsion identity. Its coefficients in the cyclic basis are all equal, since the only residual field is the augmentation component. Both sides of (1) have augmentation zero, so that common coefficient is zero. Reversing either core exponent multiplies its factor by a signed monomial, and interchanging the cores changes nothing. Thus it suffices to test all 36 pairs \(1\le i\le j\le8\), with no assumption about which pairs could actually occur.

For clarity the exact cyclic basis vector \(b_a\) of the actual \(\Delta_a(T)\) modulo \(T^{17}-1\) has \(b_0=1\), \(b_{\pm1}=-1\), \(b_{\pm2}=1\), \(b_{\pm4}=-1\), \(b_{\pm5}=1\), and zero elsewhere. The matrix below gives the number of nonzero coefficients in the left side of (1). Every entry is obtained simply by counting \(a=0,\ldots,16\) with
\[
                       b_a-b_{a-i}-b_{a-j}+b_{a-i-j}\ne0
                       \quad\text{(subscripts modulo 17).}
\]

| \(i\backslash j\) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 11 | 10 | 11 | 16 | 15 | 17 | 17 | 17 |
| 2 | | 12 | 14 | 17 | 17 | 13 | 11 | 9 |
| 3 | | | 15 | 13 | 6 | 11 | 10 | 14 |
| 4 | | | | 13 | 9 | 17 | 14 | 13 |
| 5 | | | | | 16 | 10 | 9 | 13 |
| 6 | | | | | | 15 | 13 | 15 |
| 7 | | | | | | | 13 | 9 |
| 8 | | | | | | | | 13 |

A short independent replay of the full triangular table is:
~~~text
b = [0]*17
b[0] = 1
for (e,c) in [(1,-1),(2,1),(4,-1),(5,1)]:
    b[e] = b[17-e] = c
for i in range(1,9):
    print([sum(b[a]-b[(a-i)%17]-b[(a-j)%17]+b[(a-i-j)%17] != 0
               for a in range(17)) for j in range(i,9)])
~~~
The support-size histogram is \(6:1,9:4,10:3,11:4,12:1,13:8,14:3,15:4,16:2,17:6\), with total 36. A signed shifted \((T-1)^2\) in this same group ring has exactly three nonzero coefficients since its three residues are distinct. No entry has support three. This contradicts (1), excludes the order-17 actual lens, and leaves exactly the already supplied marked order-18 lens. \(\square\)
