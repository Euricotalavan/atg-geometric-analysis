# Seven, eleven, and thirteen have exact finite-cap rosters at the listed odd opposite-lid residues

In each row below keep the supplied actual genus-two opposite-lid parent \(P(p,q)\), its specified genuine odd action \(r\), and actual \(r\)-equivariant handlebody caps giving original integral homology spheres. Count marked cap disk sets on the actual old boundary. The finite-original-group count is as follows.

| \(p\) | Actual \(q\) in this row | Complete marked finite-group roster for each listed \(q\) |
|---:|:---|:---|
| 7 | 3, 5 | The known sphere cap and one signed central Poincaré-sphere cap |
| 11 | 3, 4, 7, 8 | Empty |
| 11 | 5, 9 | The known sphere cap only |
| 13 | 4, 10 | The known sphere cap and one signed central Poincaré-sphere cap |
| 13 | 5, 8 | Empty |

These are whole rosters only for the listed genuine equivariant charts. No assertion is made for the other \(q\) in these orders, the unit edge \(q=p-1\), or for arbitrary nonequivariant caps.

## 1. Excluding every higher-charge branch at these residues

For every odd \(7\le p\le15\), use the [critical-charge gate](poincare-r03-a-finite-generic-odd-equivariant-daughter-satisfies-an-exact-critical-charge-and-alexander-gate.md), with its actual two-lens auxiliary and marked hyperbolic drill. Its assumptions are \(2\le q\le p-2\) and both \(q,q-1\) units modulo \(p\). The actual higher opposite charge \(n>1\) of a finite daughter is odd, so \(n\ge3\). Its cable comparator would require \(6n\le p+1\le16\), which is impossible. Thus a necessary condition on the fixed \(q\) is that one of
\[
 q-2,\qquad 2q-1,\qquad (q-1)^2+1,\qquad (q^{-1}-1)^2+1
\]
vanish modulo \(p\). This condition is not a sufficient test for a finite daughter.

The full modular check in this range is the following. The middle column retains only residues satisfying that necessary condition; the right column excludes *all* higher-charge finite daughters.

| \(p\) | Retained \(q\) | Excluded \(q\) |
|---:|:---|:---|
| 7 | 2, 4 | 3, 5 |
| 9 | 2, 5 | none |
| 11 | 2, 6 | 3, 4, 5, 7, 8, 9 |
| 13 | 2, 3, 6, 7, 9, 11 | 4, 5, 8, 10 |
| 15 | 2, 8 | none |

For a direct integer check, enumerate the consecutive integers \(2,\ldots,p-2\), first omit those sharing a prime divisor of \(p\) in either \(q\) or \(q-1\), and then replace \(q^{-1}\) by its least positive residue. At \(p=7,11\), \(-1\) is a nonsquare. At \(p=13\), its roots are \(5,8\), so the two square tests retain \(6,9\) and their inverses \(11,3\), respectively. At \(p=9,15\), the only admissible values are exactly \(2\) and \(2^{-1}\).

## 2. Exact unit branch, not merely an arithmetic screen

The genuine alternate filling and integral homology give a finite positive opposite charge. Thus only \(n=1\) remains for the excluded residues. If such a finite unit-charge cap had an injected actual four-holed interface \(S\), the [generic injected unit-charge theorem](poincare-r03-an-injected-unit-charge-cap-of-an-actual-generic-odd-opposite-lid-parent-needs-a-standard-opposite-auxiliary-in-the-finite-branch.md) would give a known standard-sphere auxiliary \(X_H\). The [actual odd-action dual-knot theorem](poincare-r03-a-genuine-odd-action-on-a-standard-unit-auxiliary-forces-both-marked-dual-knots-to-be-unknots.md) then makes both of its actual named dual knots unknots and forces \(S\) to compress in that same cap, a contradiction. This use needs the actual extension of \(r\), not just its integral lattice action. Every surviving finite unit-charge daughter is therefore governed by the [marked finite compressible-cap roster](poincare-r03-the-actual-compressible-odd-opposite-lid-atlas-has-only-its-central-finite-group-caps.md).

In that roster let \(\tau(q)=q^2-q+1\) and \(\varphi(q)=q^2-3q+1\). A zero of the first polynomial gives exactly the known sphere central cap and its one signed central Poincaré cap. A zero of the second gives exactly the known sphere central cap. If neither vanishes there is no finite cap. They cannot both vanish at these units since their difference is \(2q\). Over the excluded residues, the zeros of \(\tau\) are \(3,5\) modulo 7 and \(4,10\) modulo 13; there is no zero modulo 11. The zeros of \(\varphi\) in the excluded lists are \(5,9\) modulo 11 and none modulo 7 or 13. Substitution gives the displayed roster, with existence and marked uniqueness from the genuine central-cap theorem, not from either arithmetic screen. No unknown simply connected manifold is recognized by assuming Poincaré.
