# The actual minus-one Alexander primary has a canonical graded Jordan sign-pairing register

**R569 — genuine determinant-prime residual, without assuming realizability of any row.** Let \(K\) be an actual knot in an integral homology sphere with a supplied smooth orientation-reversing involution free on the actual knot, with genuine meridian \(t\) and actual involutive infinite-cover lift \(U\) inverting \(t\). For any odd prime \(\ell\), put \(k=\mathbb F_\ell\) and let \(M\) be the actual \(t+1\)-primary submodule of its genuine Alexander module \(A_\ell=H_1(\widetilde E;k)\). Write \(w=t-t^{-1}\), a nilpotent operator on \(M\). For \(n\ge1\) define the canonical actual vector space with induced \(U\)-action
\[
       J_n=\ker(w^n)\big/
          \bigl(\ker(w^{n-1})+w\ker(w^{n+1})\bigr),
              \qquad j_n^\pm=\dim_k J_n^\pm .
\]
The denominator is contained in the numerator and invariant under the genuine \(U\). Then the following exact graded constraints hold:
\[
 \begin{array}{ll}
 n\text{ odd}:& j_n^+,\,j_n^-\text{ are both even},\\
 n\text{ even}:&j_n^+=j_n^-,\\
 &\displaystyle\sum_{n\text{ odd}} j_n^+
                 =\sum_{n\text{ odd}} j_n^- .
 \end{array}
\]
There is an actual decomposition into homogeneous cyclic Jordan generators paired orthogonally in blocks of two equal lengths, with equal generator signs at odd length and opposite generator signs at even length. The displayed dimensions are independent of the choices of such blocks.

For the actual real variable \(s=t+t^{-1}\), a cyclic generator of length \(n\) and sign \(\epsilon\) contributes one cyclic \(s+2\)-chain of length \(\lceil n/2\rceil\) to the \(U\)-sign \(\epsilon\) module and one of length \(\lfloor n/2\rfloor\) to the opposite sign (omit length zero). For the actual full cyclic degree-\(m\) branch, the \(t+1\)-primary part of \(H_1(W_m;k)\) vanishes if \(m\) is odd. If \(m\) is even, set \(q=\ell^{v_\ell(m)}\); its genuine \(U\)-sign dimensions are exactly
\[
 \begin{split}
 d_m^+&=\sum_n
       \left(j_n^+\left\lceil\frac{\min(n,q)}2\right\rceil
             +j_n^-\left\lfloor\frac{\min(n,q)}2\right\rfloor\right),\\
 d_m^-&=\sum_n
       \left(j_n^-\left\lceil\frac{\min(n,q)}2\right\rceil
             +j_n^+\left\lfloor\frac{\min(n,q)}2\right\rfloor\right).
 \end{split}
\]
In particular they are equal, with the exact graded register distinguishing the possible individual chain lengths. No assumption of an odd-unit determinant is made, and no assertion of a fourfold integral minus-one module or realization of prescribed Jordan data is made.

## 1. Actual alternating local form with its involution sign

Use the genuine prime-field alternating Blanchfield transform of the [actual characteristic-two and odd-prime coefficient proof](poincare-r03-a-genuine-strong-positive-knot-action-doubles-the-alexander-module-over-every-prime-field.md):
\[
          C(x,y)=\mathcal B_\ell(x,Uy)\in
                          k(t)/k[t,t^{-1}].
\]
It is perfect alternating and Laurent-bilinear on the actual \(A_\ell\). Moreover the actual orientation/deck identity gives
\[
                       C(Ux,Uy)=-\overline{C(x,y)} .
\]
Localize \(k[t,t^{-1}]\) at the prime ideal \((t+1)\), obtaining the discrete valuation ring \(\mathcal O=k[t,t^{-1}]_{(t+1)}\). The localization of \(A_\ell\) is precisely its finite \(t+1\)-primary component \(M\), since all other primary components are killed by inverted elements. The pairing localizes to a perfect alternating \(\mathcal O\)-bilinear form on \(M\) with values in \(k(t)/\mathcal O\); exactness and perfection follow from finite presentation over the Laurent PID, and localization commutes with the conjugation since this prime is invariant. The genuine \(U\) remains involutive and anti-semilinear. Because \(\ell\) is odd, \(t-1\) is a unit of \(\mathcal O\); thus \(w=t^{-1}(t-1)(t+1)\) is an actual uniformizer of \(\mathcal O\). Conjugation sends \(w\) to \(-w\) and fixes the residue field \(k\) (in particular \(t=-1\) in the residue). These are the precise local parameters used in the next argument.

Choose a cyclic vector \(x\) of maximal order \(w^n\) in a nonzero remaining local module. Since \(2\) is invertible, one of its two actual sign components under \(U\) also has order \(w^n\); replace \(x\) by that component and let \(Ux=\epsilon x\), \(\epsilon=\pm1\). Perfection supplies a partner with pairing of exact order \(w^n\). Decompose that partner into its two sign components; at least one still has exact-order pairing, since otherwise their sum would have smaller order. Call it \(y\) with \(Uy=\eta y\). Its order must also be \(w^n\) by exactness of the pairing and maximality of \(n\). The pairing value is \(C(x,y)=a/w^n\bmod\mathcal O\) with \(a\) a unit of \(\mathcal O\). The genuine sign identity becomes
\[
       \epsilon\eta\,\frac{a}{w^n}
           =-\frac{\bar a}{(-w)^n}\quad\bmod\mathcal O.
\]
Comparing the leading pole residue, which is nonzero and fixed by conjugation on \(k\), gives the exact condition
\[
                              \epsilon\eta=(-1)^{n+1}.
\]
In particular the two homogeneous partners have equal signs if \(n\) is odd and opposite signs if \(n\) is even.

The submodule \(\mathcal O x+\mathcal O y\) is a direct sum of two cyclic order-\(w^n\) modules: pairing any proposed relation with \(x\) and \(y\) forces both coefficients to be divisible by \(w^n\). Its alternating form is perfect by the exact order of the off-diagonal value. It splits orthogonally from the actual remaining module: all values of pairings with \(x,y\) are killed by \(w^n\) and are multiples of their exact-order generator in \(k(t)/\mathcal O\); subtracting the appropriate multiples of \(x,y\) produces the orthogonal representative. The paired block is \(U\)-stable by homogeneity, and its orthogonal complement is also \(U\)-stable by the genuine sign identity. Repeating in the smaller finite module proves the homogeneous paired decomposition. This uses the exact alternating diagonal of the actual prime-field pairing, not an assumed semisimple deck action at a ramified prime.

## 2. Canonical generator signs and the real subring

For each \(n\), the displayed quotient \(J_n\) is annihilated by \(w\), and both its numerator and denominator are \(U\)-stable since \(Uw=-wU\). On a single cyclic chain of length \(h\) it vanishes unless \(h=n\): if \(h<n\) the term \(\ker(w^{n-1})\) is already the entire chain; if \(h>n\), \(w\ker(w^{n+1})=\ker(w^n)\). If \(h=n\), the quotient is one-dimensional and represented by its homogeneous cyclic generator. The actual \(U\)-sign on that generator therefore gives precisely its contribution to \(J_n^\pm\). This proves canonicity of the \(j_n^\pm\) and the first two sign constraints from the paired-block proof.

For a homogeneous order-\(w^n\) generator \(x\), the chain \(x,wx,\ldots,w^{n-1}x\) is a \(k\)-basis of its \(\mathcal O\)-cyclic summand: expand local coefficients successively by their residue in \(k\) along powers of the uniformizer \(w\). Its signs are \(\epsilon(-1)^j\). The genuine relation \(s+2=w^2/(s-2)\) holds with \(s-2\) an invariant unit of \(\mathcal O\), since its residue at \(t=-1\) is \(-4\). Thus multiplication by \(s+2\) moves along the even or odd parity subsequence by two steps at a time, with invertible leading coefficient. Each parity subsequence is one cyclic real-variable chain, with the indicated exact length: its successive \(s+2\) powers span by the triangular leading-power expansion and terminate precisely when the \(w\)-order is exhausted. This proves the asserted real-module register at the determinant prime, independently of any unramified scalar extension.

## 3. Actual marked branch truncations and the balance equation

The genuine branch homology is \(H_1(W_m;k)=A_\ell/(t^m-1)A_\ell\) with its true deck mark and actual descended \(U\). On the indicated local primary, \(t^m-1\) is a unit if \(m\) is odd, since it evaluates to \(-2\) at \(t=-1\). If \(m\) is even, write \(m=\ell^v m'\) with \(m'\) even and prime to \(\ell\). In \(k[t,t^{-1}]\),
\[
                         t^m-1=(t^{m'}-1)^{\ell^v}.
\]
The factor \(t^{m'}-1\) has a simple root \(-1\), by its derivative, hence has valuation one at the actual uniformizer \(w\). The true local quotient is therefore \(M/w^qM\) for \(q=\ell^v\). Each homogeneous chain truncates to length \(\min(n,q)\), with its unchanged generator sign. Its even and odd basis powers give exactly the two sign counts in the theorem.

For \(m=2\), the true quotient has just this local component, because the actual \(t-1\) is invertible on the Alexander module by \(\Delta(1)=1\). The actual \(H_1(W_2;\mathbb Z)\) is finite of odd order since the determinant is nonzero. Its \(\ell\)-primary torsion linking form is nonsingular, anti-preserved by the actual \(U\); the two sign modules are isotropic and perfectly cross-paired, exactly as in the [actual odd determinant linking split](poincare-r03-an-actual-isolated-negative-knot-action-splits-its-odd-determinant-linking-form-and-counts-all-fixed-dihedral-characters.md). This linking argument does not require isolated original fixed points: orientation reversal and the genuine involutive lift suffice. It gives isomorphic actual finite sign groups. Reduction to \(k\) commutes with the two sign projections since \(\ell\) is odd, and the actual degree-one universal coefficient theorem identifies this reduction with \(H_1(W_2;k)\). Therefore its two sign dimensions are equal. But \(q=1\) there, so they are exactly \(\sum_n j_n^+\), \(\sum_n j_n^-\). The even-length terms cancel by the second sign constraint; this proves the stated odd-length balance equation.

For every even \(m\), \(q\) is odd. The difference of the two displayed sign dimensions receives zero total contribution from even \(n\) by \(j_n^+=j_n^-\), and exactly \(j_n^+-j_n^-\) from each odd \(n\), since its truncated length remains odd. The balance equation now gives \(d_m^+=d_m^-\) in every such actual covered degree. These are exact homology constraints derived from the supplied marked action, with no arbitrary realization, manifold identification, or forced occurrence of that action. \(\square\)
