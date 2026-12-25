# Exact integral cyclic-cover homology on the actual charge-two pants branch

## 1. The actual cyclic module is integrally cyclic

Supply the genuine rank-one genus-three cuff case with a distinct finite nonmeridional recipient and the actual Seifert pants-cycle alternative. Write \(X\) for its actual outward branch, \(f\) for its genuine degree-two slope, and \(g\ge1\) for the genus of the actual one-boundary preferred fibre supplied by the knot-instanton minimum. Put \(M=2g+1\). Fix a true boundary basis \((\mu,\lambda)\), with \(\mu\) of degree one in \(H_1(X;\mathbb Z)=\mathbb Z\) and \(\lambda\) the preferred longitude. For every genuine primitive slope \(\xi=n\mu+q\lambda\) of nonzero degree and positive divisor \(d\mid |n|\), let \(Y_{\xi,d}\) be the actual ordinary cyclic cover of \(X(\xi)\) induced by reduction of the meridional degree modulo \(d\). Put \(k=\gcd(d,M)\), and let \(C_j=\mathbb Z/j\mathbb Z\) with \(C_1=0\). Then
\[
H_1(Y_{\xi,d};\mathbb Z)\ \cong\
 C_{|n|/d}\ \oplus\
 \begin{cases}
     (C_2)^{k-1},& d\ \text{odd},\\
     \mathbb Z^{k-1}\oplus C_{M/k},& d\ \text{even}.
 \end{cases}
\]
In particular a genuine even-degree filling with \(\gcd(|n|,2g+1)>1\) has infinite group, for any actual denominator. The actual degree-two comparator's unique ordinary double cover has cyclic first homology of order \(2g+1\), not just first homology of that order.

Use the [actual relative genus-two description](poincare-r03-the-actual-charge-two-outward-branch-in-the-finite-cuff-pants-case-has-a-marked-genus-two-splitting.md). Its actual torus-negative compression body is a real torus collar plus one 1-handle. Turning that one handle upside down gives \(X\) up to its boundary collar as its actual other genus-two handlebody with one actual 2-handle attached. Retracting the handlebody to its two loops gives a homotopy-equivalent one-vertex, two-edge, one-2-cell complex. Choose a free basis \(x,y\) with primitive meridional degrees \(1,0\) by integral Euclidean Nielsen changes of the initial free basis: the actual homology map is onto. Over \(\Lambda=\mathbb Z[t,t^{-1}]\), the actual primitive cyclic chain boundary in degree one is \((t-1,0)\). Its kernel is the free line given by the second lifted edge, and the degree-two column lies in that line because successive boundaries compose to zero. Thus the actual integral Alexander module has a one-generator presentation with its order polynomial as its single relation. By the [true charge-two minimum fibre and Alexander calculation](poincare-r03-an-actual-charge-two-knot-instanton-minimal-outward-branch-is-rationally-fibred.md), that relation is, up to a Laurent unit,
\[
                 \Delta_X(t)=\frac{1+t^M}{1+t}.
\]
In particular the actual fibre homology, with its actual monodromy action, is isomorphic as an integral Laurent module to \(\Lambda/(\Delta_X)\). This is more than knowing the monodromy characteristic polynomial.

## 2. True lifted filling and exact reduction over the integers

Let \(X_d\) be the genuine meridional degree-\(d\) cyclic cover of \(X\), a bundle with the same fibre and the \(d\)-th power of its monodromy. Its boundary is connected since the genuine boundary map has degree one on \(\mu\); the true boundary cover lattice is \(\langle d\mu,\lambda\rangle\). Since \(d\mid n\), the actually primitive slope \(\xi\) lifts with degree one to the primitive slope
\[
               (n/d)\widetilde\mu_d+q\widetilde\lambda_d
\]
in that actual lattice basis. Indeed \(\gcd(n,q)=1\) implies primitivity upstairs, and the cover of the curve \(\xi\) itself has no meridional monodromy. A genuine complementary filling longitude to \(\xi\) has degree prime to \(d\) by the slope determinant: if it is \(u\mu+v\lambda\), then \(nv-qu=\pm1\) and \(d\mid n\). Thus the actual covering extends over the filled solid torus as the one connected ordinary cover in its core direction, and fills \(X_d\) along exactly the displayed slope.

In \(H_1(X_d)\) the chosen true loop \(\widetilde\mu_d\) is of degree one on the cover base and can be taken as generator of an integral splitting of the mapping-torus homology sequence. The true \(\widetilde\lambda_d\) is a boundary curve of an actual lifted fibre and is zero in integral homology. This gives the direct sum, not an unspecified torsion extension:
\[
                H_1(Y_{\xi,d})\cong C_{|n|/d}\oplus
                     \Lambda/(\Delta_X,t^d-1).
\]
Here the second factor is precisely fibre homology modulo \(H^d-I\), for the genuine monodromy \(H\). No preferred-longitude shear has been discarded in the filling relation: any fibre-class component of the chosen \(\widetilde\mu_d\) is incorporated by choosing that actual degree-one element as the splitting generator.

For its exact integral evaluation set \(s=-t\). The module relation becomes \(1+s+\cdots+s^{M-1}=0\), hence \(s^M=1\). If \(d\) is even the new relation is \(s^d=1\). The two power relations are equivalent to \(s^k=1\), by integral Euclidean subtraction of exponents in the Laurent ring. Modulo that latter relation the original polynomial is exactly \((M/k)(1+s+\cdots+s^{k-1})\). The integral ring \(\mathbb Z[s]/(s^k-1)\) has the usual free \(k\)-term basis, and multiplication by \(s\) fixes the all-ones sum; hence the remaining ideal is exactly the rank-one subgroup on \((M/k)(1,\ldots,1)\). Its Smith quotient is \(\mathbb Z^{k-1}\oplus C_{M/k}\).

If \(d\) is odd then \(s^d=-1\). Since \(M/k\) is odd,
\[
          1=(s^M)^{d/k}=(s^d)^{M/k}=-1 ,
\]
so \(2=0\) in the quotient. Now \(s^d=1\) over \(\mathbb F_2\), so the same Euclidean reduction gives \(s^k=1\), and the relation \(1+s+\cdots+s^{k-1}=0\) because the multiplier \(M/k\) is odd. This gives exactly \((C_2)^{k-1}\). These reductions are reversible as ideal statements: in the odd case the original ideal contains \(2\), and modulo \(2\) its defining power relation becomes \(s^d-1\).

For the comparator \(n=\pm2,d=2\) one has \(k=1\). The [actual double-cover deck computation](poincare-r03-the-actual-charge-two-comparator-has-a-marked-generalized-dihedral-quotient-from-its-double-cover.md) therefore sharpens in this actual genus-two branch to a quotient by the ordinary dihedral group \(C_M\rtimes_{-1}C_2\). Separately, if \(n\) is even and has a common divisor greater than one with \(M\), take \(d=|n|\); the computed first Betti number of the actual finite cover is \(k-1>0\), which a finite fundamental group cannot have. No claim concerns an arbitrary genus-three chart or the position of the old core.
