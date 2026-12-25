# The actual native half-Alexander norm forces even unit-circle multiplicities and a sharp central coefficient register

For an actual integral-homology-sphere knot exterior with a genuine free orientation-reversing involution preserving its genuine unoriented meridian, use the [arbitrary native half-Alexander theorem](poincare-r03-every-actual-native-quotient-has-an-integral-half-alexander-norm-without-a-cyclic-fox-presentation.md). It supplies the exact integral centered polynomial \(D(t)=\sum_j a_jt^j\), with \(D(1)=1\) and \(D(-t^{-1})=D(t)\), and the actual symmetrically normalized knot polynomial
\[
               \Delta_E(t^2)=D(t)D(-t)=D(t)D(t^{-1}).
\]
No fibredness, cyclicity of the module, or recognition of the actual ambient is assumed.

Then every actual unit-circle zero of \(\Delta_E\) has even multiplicity; the actual central Laurent coefficient \(c_0=[s^0]\Delta_E(s)\) is a positive odd integer with
\[
                         c_0=\sum_j a_j^2.
\]
In particular \(c_0=1\) holds exactly for \(\Delta_E=1\), and any nontrivial actual alternating Alexander polynomial with nonzero coefficients in \(\{1,-1\}\) is impossible on these marks.

The first possible nontrivial central coefficient \(c_0=3\) has precisely the following necessary polynomial forms:
\[
 \begin{array}{ll}
 3-s^m-s^{-m}, & m>0\ \text{odd},\\[2pt]
 (s^k+s^{-k}-1)^2, & k>0 .
 \end{array}
\]
This is an exact algebraic roster for the stated norm, not a claim that arbitrary polynomial rows occur in a supplied native exterior.

## 1. The true constant coefficient and all unit-circle roots

The skew identity gives \(D(-t)=D(t^{-1})\). For \(s=e^{i\theta}\), choose \(t=e^{i\theta/2}\) and get
\[
                  \Delta_E(e^{i\theta})=|D(e^{i\theta/2})|^2\ge0 .
\]
The identity is independent of the choice of square root, as it is the true integral norm in \(s\). If \(\Delta_E\) vanishes at \(s_0\) on the unit circle, its zero multiplicity in the actual Laurent polynomial equals the order of its vanishing under the analytic angle parametrization near \(s_0\), since that parametrization has nonzero derivative. The real analytic nonnegative function above has an even vanishing order there. It is not identically zero, by \(\Delta_E(1)=1\).

In the product \(D(t)D(t^{-1})\), the constant coefficient is exactly \(\sum_j a_j^2\), and is also the coefficient of \(s^0\). The reduction modulo two of this sum equals \(\sum_j a_j=D(1)=1\) modulo two. Thus \(c_0\) is positive odd. If \(c_0=1\), \(D\) has a single signed unit coefficient; its augmentation selects sign \(+\), and centered support selects exponent zero. Hence \(D=1\), \(\Delta_E=1\). The converse follows either from the same norm or by degree: if the centered maximal exponent of \(D\) is \(e>0\), the coefficient of \(t^{2e}\) in \(D(t)D(-t)\) is \((-1)^e a_e^2\ne0\), so \(\Delta_E\) is not constant. Therefore a nontrivial norm has \(c_0\ge3\); in particular it cannot have every coefficient in \(\{0,1,-1\}\).

If \(c_0=3\) there are exactly three nonzero \(a_j\), each \(\pm1\). The actual skew identity pairs the coefficient at each positive \(j\) with \(a_{-j}=(-1)^j a_j\); the augmentation is odd, so the center is present. There is exactly one pair at \(\pm m\), \(m>0\). If \(m\) is odd, its signs cancel and the center is \(+1\). Thus \(D(t)=1+\varepsilon(t^m-t^{-m})\), \(\varepsilon=\pm1\), and its norm is \(3-s^m-s^{-m}\). If \(m\) is even, its signs agree, and augmentation one forces both pair coefficients \(+1\) and the center \(-1\). Write \(m=2k\). Then \(D(t)=-1+s^k+s^{-k}\), even in \(t\), so its norm is the indicated square. Conversely both displayed forms arise as norms of the indicated skew Laurent polynomials; only the algebraic converse is asserted.

## 2. Exact restriction on possible cyclic root degeneracy

Write \(d\) for the actual maximal Laurent exponent of \(\Delta_E\); if it is constant use \(d=0\). If a primitive \(m\)-th root of unity is a zero, then \(\Phi_m(s)\) divides \(s^d\Delta_E(s)\) to an even positive exponent, by the unit-circle multiplicity argument and the irreducibility of the rational cyclotomic polynomial. Therefore
\[
                              \varphi(m)\le d .
\]
Moreover \(m\ne1\) and \(m\) is not a prime power, since \(\Delta_E(1)=1\) whereas \(\Phi_1(1)=0\) and \(\Phi_{p^r}(1)=p\). These are true normalized integral divisibility tests, not an assumption that the actual knot is fibred.

In particular, in degree \(d\le1\) there are no root-of-unity zeros. In degree \(d=2,3\) the only possible cyclotomic divisor is \(\Phi_6\), of exponent at least two: the only \(m>1\) with \(\varphi(m)\le3\) are \(2,3,4,6\), and the first three are prime powers. In degree exactly two this even divisor fills the whole polynomial, forcing the actual centered \(\Delta_E(s)=(s+s^{-1}-1)^2\). In degree \(d=4,5\) the only possible cyclotomic divisors are \(\Phi_6,\Phi_{10},\Phi_{12}\), each of even exponent: the additional numbers of totient at most five are \(5,8,10,12\), and \(5,8\) are prime powers. The finite lists follow from multiplicativity of Euler's totient and \(\varphi(p^r)=p^{r-1}(p-1)\). For any actual integer \(N>0\), nonvanishing at every \(N\)-th root is therefore guaranteed if \(N\) is not divisible by any non-prime-power \(m>1\) of totient at most \(d\). It remains a necessary-root screen, not a general filling-recognition claim.
