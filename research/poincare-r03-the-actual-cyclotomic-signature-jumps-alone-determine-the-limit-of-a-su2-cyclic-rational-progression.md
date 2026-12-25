# The actual cyclotomic signature jumps alone determine the limit of an SU(2)-cyclic rational progression

Supply an actual oriented Casson-zero integral homology sphere and an actual knot with normalized Alexander polynomial \(\Delta\). In genuine preferred coordinates, suppose some \(r>1\) rational, \(A>0\) integral, and \(\delta=\pm1\) give actual \(SU(2)\)-cyclic fillings at \(r+\delta/(kA)\) for all sufficiently large positive integers \(k\). Let \(D=\Delta''(1)/2\), and write each distinct upper unit-circle root as \(z_i=e^{2\pi i u_i}\), \(0<u_i<1/2\), with actual signed half-signature jump \(c_i\).

The following is an exact necessary identity:
\[
        \frac{4|D|}{r}
          =\left|\sum_{\substack{i:\ z_i\ \text{is a root of unity}}}
                                  c_i(1-2u_i)\right|.
\]
Thus for \(D\ne0\), a genuine root-of-unity zero with nonzero actual signature jump is necessary, and the actual limit is the explicitly rational value obtained by division by this cyclotomic jump sum. Every class of the noncyclotomic unit roots related by a rational power up to roots of unity also has the separate exact phase identity
\[
      \sum_{i\in\mathcal C}c_i(1-2u_i)=0,\qquad
      \prod_{i\in\mathcal C}z_i^{c_i}=(-1)^{\sum_{i\in\mathcal C}c_i}.
\]
Here a class is as in the [genuine Fourier cancellation, §§1--2](poincare-r03-an-actual-su2-cyclic-rational-progression-forces-an-exact-fourier-cancellation-of-its-signature-jumps.md). A supplied limit less than \(-1\) changes signs by actual reflection and has the same absolute formula. No arbitrary existence of such a progression or sufficiency of these equalities is asserted.

Use the actual root-regular odd numerator subsequence and connected torus \(H\) constructed in the cited Fourier argument. It shows that its actual signed fractional-part function \(\sum_i c_i\{x_i+\delta u_i\}\) is almost everywhere constant on \(H\). For an irrational class \(\mathcal C\), let
\[
                             F_{\mathcal C}(x)=\sum_{i\in\mathcal C}
                                      c_i\{x_i+\delta u_i\}.
\]
The Fourier support of \(F_{\mathcal C}\) outside zero is on that one rational character line. Distinct lines have disjoint nonzero frequencies; cyclotomic coordinates have trivial character on this \(H\) and contribute only constants. Therefore every nonzero Fourier coefficient of this \(F_{\mathcal C}\) is zero. Density of trigonometric polynomials in \(L^2(H)\) makes \(F_{\mathcal C}\) equal to its mean almost everywhere. All its coordinate characters are nontrivial and map Haar measure to uniform circle measure, so the mean is \(\tfrac12\sum_{i\in\mathcal C}c_i\).

At the torus identity each fractional-part summand is continuous because \(\delta u_i\) is not integral. Therefore there the value of \(F_{\mathcal C}\) is the same as its mean (every neighborhood of the identity has positive Haar measure). Its value at that point is \(\sum_{i\in\mathcal C}c_i u_i\) for \(\delta=+1\), and \(\sum_{i\in\mathcal C}c_i(1-u_i)\) for \(\delta=-1\). In both cases equality gives \(\sum_{i\in\mathcal C} c_i u_i=\tfrac12\sum_{i\in\mathcal C}c_i\), which proves each phase identity. This uses no simplicity or conjugacy hypothesis on roots and permits all signs of jumps.

Finally, the [genuine signed signature limit, §1](poincare-r03-an-actual-rational-accumulation-of-su2-cyclic-surgeries-forces-a-root-of-unity-signature-phase.md#1-exact-normalized-signature-limit-for-a-genuine-sequence) is \(4|D|/r=\left|\sum_i c_i(1-2u_i)\right|\) on this genuine sequence. Every noncyclotomic class contributes zero by the identity just proved, leaving exactly the stated rational sum. In particular, even when noncyclotomic roots have complicated multiplicative relations, they cannot change this actual slope limit. This conclusion is stronger than merely requiring the full signed signature phase to be torsion.
