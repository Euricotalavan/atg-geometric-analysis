# The actual independent six-turn old rim fills have four exact cyclotomic slope rows per port

## 1. The genuine slope register and finite cyclic homology

Keep the two actual independently filled old rim cusps of [the true rational old-slope family](poincare-r03-each-actual-nonmeridional-six-turn-old-rim-filling-contributes-exactly-three-to-native-seifert-genus.md). The genuine primitive slope at port \(i\) is \(A_i\mu_i+B_i\ell_i\) with \(A_i\ne0\), in that exact old framing. Use \(\eta_c=\epsilon,\eta_d=-\epsilon\) so the true diagonal Laurent entry is
\[
       F_i(t)=A_i+6\eta_i B_i A(t),\qquad A(t)=t^3+t^{-3}-t^2-t^{-2}.
\]
For the genuine native \(m\)-fold full cyclic branched cap, \(b_1\) is the sum of the following contributions from the two actual ports:
\[
\begin{array}{c|c|c}
 \text{actual signed old slope }A_i/B_i&
 \text{root-of-unity orders of its true entry}&
 \text{contribution to }b_1\\ \hline
 24\eta_i & 2\ (\text{double}) & {\bf1}_{2\mid m}\\
 -18\eta_i & 3\ (\text{simple}) &2{\bf1}_{3\mid m}\\
 -12\eta_i & 4\ (\text{simple}) &2{\bf1}_{4\mid m}\\
 6\eta_i & 6,\ 12\ (\text{simple}) &2{\bf1}_{6\mid m}+4{\bf1}_{12\mid m}\\
 \text{all other slopes, including meridional} & \text{none} &0 .
\end{array}
\]
In particular there are exactly four possible integral slope values at either true old port that can contribute positive rational homology rank in some native branch degree. This is a calculation for the actual capped native knot, with the rational-ambient and nonzero old numerator assumptions maintained; no metric or action is needed.

The actual infinite cyclic exterior is the same one for every ordinary degree-\(m\) cover, with covered step \(t^m\). The exact sequence of multiplication by \(t^m-1\) on its rational cellular chains gives the two true module coinvariants as the kernel of \(H_1(E_m;\mathbf Q)\to H_0(\widetilde E;\mathbf Q)=\mathbf Q\). The actual lifted native meridian \(\mu^m\) maps to a generator: its path in the infinite cyclic space joins an actual point to its \(t^m\)-translate. The genuine full-branch cap kills exactly its class, leaving the two module coinvariants. Over \(\mathbf C\), \(t^m-1\) is square-free, so each diagonal entry contributes the count of distinct common roots with \(t^m-1\); the dimensions are the same over \(\mathbf Q\). This explains both the sum and why a double root at \(-1\) counts only once per actual port.

## 2. Complete symbolic root-of-unity reduction

If \(B_i=0\) the true entry is a nonzero constant. Otherwise let \(\zeta\) be a root of unity and put \(x=\zeta+\zeta^{-1}\). Then
\[
 A(\zeta)=x^3-x^2-3x+2.
\]
For \(F_i(\zeta)=0\) this value must be the rational number \(\kappa=-A_i/(6\eta_i B_i)\). It is an algebraic integer, hence an integer; the primitive old slope then has \(|B_i|=1\). Moreover \(\kappa\ne0\) because \(A_i\ne0\). We can still keep the zero row in the arithmetic reduction to show exactly where it is discarded.

For primitive order \(n\ge3\), \(x\) generates the real cyclotomic field of degree \(\varphi(n)/2\): \(\zeta\) solves \(T^2-xT+1=0\), is not real, and complex conjugation fixes \(x\). The cubic equation for \(x\) gives \(\varphi(n)\le6\). Since \(\varphi\) is multiplicative, prime factors are only \(2,3,5,7\) with exponents at most \(3,2,1,1\), and retain only products with totient at most six. With \(n=1,2\) included the complete list is the left column:
\[
\begin{array}{c|c|c}
 n & \text{minimal polynomial of }x & A(\zeta)\text{ reduced in }x\\ \hline
 1 & x-2 &0\\
 2 & x+2 &-4\\
 3 & x+1 &3\\
 4 & x &2\\
 5 & x^2+x-1 &0\\
 6 & x-1 &-1\\
 7 & x^3+x^2-2x-1 &-2x^2-x+3\\
 8 & x^2-2 &-x\\
 9 & x^3-3x+1 &1-x^2\\
 10 & x^2-x-1 &2-2x\\
 12 & x^2-3 &-1\\
 14 & x^3-x^2-2x+1 &1-x\\
 18 & x^3-3x-1 &3-x^2
\end{array}
\]
The polynomials at orders \(5,7\) follow by pairing inverses in the sum of all powers of \(\zeta\); those at \(8,12\) follow from \(x^2-2=\zeta^2+\zeta^{-2}\), and those at \(9,18\) from \(x^3-3x=\zeta^3+\zeta^{-3}\). At orders \(10,14\) replace \(\zeta\) by \(-\zeta\) in the order-\(5,7\) equations, respectively. Each displayed candidate is monic of the correct real field degree, hence minimal. Reduction yields the third column. Every nonconstant entry there has degree strictly less than its actual minimal polynomial, so cannot be rational. Thus the only possible nonzero integer values are the four used above, and converting \(\kappa\) back to the marked old slope gives exactly \(-6\eta_i\kappa\).

Finally the derivative of \(x^3-x^2-3x+2\) is \(3x^2-2x-3\); it is nonzero at \(x=-2,-1,0,1,\pm\sqrt3\) of the four retained rows. The change \(t\mapsto t+t^{-1}\) has nonzero derivative off \(t=\pm1\) and a simple derivative zero at \(t=-1\) (with \(t+t^{-1}+2=(t+1)^2/t\)). Hence the order-two root is exactly double in its Laurent entry, and all retained higher-order roots are simple. All of them occur as common roots precisely when their actual orders divide \(m\).