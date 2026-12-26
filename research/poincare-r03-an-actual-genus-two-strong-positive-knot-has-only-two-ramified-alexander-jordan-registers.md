# An actual genus-two strong-positive knot has only two ramified Alexander Jordan registers

**R569/R570 — actual supplied symmetry, no occurrence claim.** Let \(K\) be an actual knot of Seifert genus two in an oriented integral homology sphere with a supplied smooth orientation-reversing involution preserving and acting freely on \(K\). Use the true meridional deck operator \(t\) and actual involutive anti-semilinear lift \(U\). Either the genuine integral Alexander module is zero, or its normalized polynomial has the exact form
\[
 \Delta(t)=\bigl(1+a(t+t^{-1}-2)\bigr)^2,\qquad a\in\mathbb Z\setminus\{0\},
 \qquad |\Delta(-1)|=(1-4a)^2.
\]
In the latter case write \(d=|\Delta(-1)|\). At each odd prime \(\ell\mid d\), the actual ordinary mod-\(\ell\) Alexander module is entirely \(t+1\)-primary and has exactly one of these two canonical graded registers:
\[
\begin{array}{c|c|c|c}
\text{row}&\text{cyclic }(t+1)\text{-chain lengths}&
 \text{generator signs under }U&\dim_{\mathbb F_\ell}H_1(W_2;\mathbb F_\ell)\\ \hline
 \mathrm{I}&2,2&+,-&2\\
 \mathrm{II}&1,1,1,1&+,+,-,-&4.
\end{array}
\]
Here \(W_m\) is the true full cyclic branched cover of degree \(m\). If \(v_\ell(1-4a)=1\), only row I is possible. For every actual odd \(m\), \(H_1(W_m;\mathbb F_\ell)=0\). For every actual even \(m\) prime to \(\ell\), the dimension is the corresponding last-column value; for every even \(m\) divisible by \(\ell\), it is four in either row. In each nonzero group the two actual \(U\)-eigenspaces have equal dimensions. These are constraints on genuine marked data, not an existence claim for either row.

## 1. Polynomial and canonical Jordan possibilities

The [actual rational Hartley–Kawauchi analogue](poincare-r03-an-actual-strong-positive-knot-involution-over-an-integral-homology-sphere-doubles-the-rational-alexander-module.md#3-integral-alexander-normalization-and-the-genus-one-actual-branch) proves that the genuine normalized \(\Delta\) is the square of an integral symmetric Laurent polynomial of value one at one. Its genuine genus-two Alexander presentation has breadth at most four, so the root's breadth is at most two. It is either the constant one or \(a(t+t^{-1})+b\) with \(a\ne0\), \(b+2a=1\), giving the formula above. In the constant row the actual square integral Alexander presentation has unit determinant and hence zero cokernel. No claim that every genus-two knot has nonconstant Alexander polynomial is used.

At \(\ell\mid d\), the prime is odd and \(4a\equiv1\pmod\ell\), in particular \(a\) is a unit modulo \(\ell\). With the actual Laurent variable,
\[
 1+a(t+t^{-1}-2)=a t^{-1}(t+1)^2+(1-4a).
\]
Thus the true mod-\(\ell\) Alexander order is the unit \(a^2t^{-2}\) times \((t+1)^4\). Reduction of the genuine square presentation, or ordinary degree-one universal coefficients on the actual infinite cyclic cover, gives that actual Alexander module over \(\mathbb F_\ell[t^{\pm1}]\). Its determinant is nonzero, so the module is torsion with exactly this order, hence total \(\mathbb F_\ell\)-dimension four and only the \(t+1\)-primary.

Apply the [actual graded Jordan sign-pairing theorem](poincare-r03-the-actual-minus-one-alexander-primary-has-a-canonical-graded-jordan-sign-pairing-register.md). Every chain comes in a pair of equal lengths. The only partitions of four into such chains are \(2,2\) and \(1,1,1,1\). The length-two partners have opposite generator signs. In length one both signs occur with even multiplicity, and their two total multiplicities are equal by the exact balance equation from the genuine odd determinant linking form of \(W_2\). Thus each has multiplicity two. The same real variable \(s=t+t^{-1}\) gives in either row exactly two length-one \(s+2\)-chains in each sign before branch truncation: a length-two Laurent chain contributes one to each sign, while a length-one Laurent chain contributes one to its own sign. There is no unramified half-module assumption here.

## 2. Actual branch ranks and the determinant valuation veto

The actual branch formula is \(H_1(W_m;\mathbb F_\ell)=A_\ell/(t^m-1)A_\ell\). At \(t=-1\) the filling polynomial is a unit for odd \(m\). For even \(m\), its valuation in the true local ring at \(t+1\) is \(q=\ell^{v_\ell(m)}\), so each Jordan length \(n\) truncates to \(\min(n,q)\), with the canonical homogeneous sign from the preceding theorem. If \(\ell\nmid m\), \(q=1\), giving the last column and equal signs. If \(\ell\mid m\), \(q\ge3\) leaves both rows unchanged at dimension four, with two of each sign (in row I every length-two chain contributes one of each sign).

Finally the actual \(W_2\) has finite integral first homology of order \(d\). Explicitly its homology is the genuine integral Alexander quotient by \(t^2-1\); multiplication by \(t-1\) is invertible by \(\Delta(1)=1\), so this is the quotient by \(t+1\). Substitute \(t=-1\) in the genuine square Seifert presentation to obtain an integral square presentation of nonzero determinant of magnitude \(d\). If \(v_\ell(1-4a)=1\), the actual \(\ell\)-primary group has order \(\ell^2\) and mod-\(\ell\) dimension at most two, which excludes row II. More generally the two sign groups of this actual finite linking form are isomorphic and have order \(\ell^{v_\ell(1-4a)}\), so row I gives one cyclic factor in each sign and row II gives precisely two in each sign, without specifying their exponents. No realization of the remaining algebraic rows, minimum invariant Seifert surface, or ambient recognition is asserted. \(\square\)
