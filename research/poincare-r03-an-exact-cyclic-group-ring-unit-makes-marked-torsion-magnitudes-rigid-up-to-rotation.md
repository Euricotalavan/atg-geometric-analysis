# An exact cyclic group-ring unit makes marked torsion magnitudes rigid up to rotation

Let \(p\ge2\), let \(R=\mathbb Z[t,t^{-1}]/(t^p-1)\), and let \(\alpha,\beta,\gamma,\delta\) be units modulo \(p\) satisfying \(\alpha\beta=\gamma\delta\bmod p\). Take \(1\le u,v<p\) representing respectively \(\alpha\gamma^{-1}\) and \(\beta\delta^{-1}\); put \(J_p=\sum_{i=0}^{p-1}t^i\). Then the integral cyclic comparison
\[
 Q(t)=
 \left(\sum_{i=0}^{u-1}t^{i\gamma}\right)
 \left(\sum_{j=0}^{v-1}t^{j\delta}\right)
       -\frac{uv-1}{p}J_p
\]
has augmentation one and is a unit of \(R\). If an integral cyclic polynomial \(B\) has augmentation one and, for every \(\zeta^p=1\), \(\zeta\ne1\), has
\[
             |B(\zeta)|=
             \left|\frac{(1-\zeta^\alpha)(1-\zeta^\beta)}
               {(1-\zeta^\gamma)(1-\zeta^\delta)}\right|,
\]
then \(B=t^\ell Q\) in \(R\) for some \(\ell\bmod p\). Thus the entire integral coefficient register is determined up to a cyclic rotation, with no separate choices of signs at conjugate roots. This is arithmetic only; an actual application must separately justify all of its genuine torsion markings and the magnitudes at the same characters.

## 1. Determinant one and exact coefficient rigidity

All character evaluations are defined on \(R\). The hypothesis gives \(uv\equiv1\bmod p\), so the subtracted coefficient is integral and \(Q(1)=1\). At a nontrivial \(p\)-th root \(\zeta\), its \(J_p\) term vanishes, both geometric-sum denominators are nonzero by the unit hypotheses, and its value is exactly the displayed ratio, without absolute values.

Use the actual integral coefficient basis \(1,t,\ldots,t^{p-1}\) of \(R\). Multiplication by \(Q\) is an integral circulant matrix. Over \(\mathbb C\), evaluation at all \(p\) roots identifies the complexified ring with the product of \(p\) copies of \(\mathbb C\); its eigenvalues for this multiplication operator are the \(Q(\zeta)\). Thus its determinant, including the augmentation eigenvalue, is
\[
       \prod_{\zeta^p=1}Q(\zeta)
          =1\cdot\prod_{\substack{\zeta^p=1\\\zeta\ne1}}
            \frac{(1-\zeta^\alpha)(1-\zeta^\beta)}
                 {(1-\zeta^\gamma)(1-\zeta^\delta)}
          =1,
\]
since each unit exponent permutes the complete set of nontrivial roots, including roots of proper divisor orders. Consequently the inverse multiplication matrix is integral by the adjugate formula. Applying that matrix to the basis vector \(1\) gives the genuine cyclic integral inverse of \(Q\).

Now form \(C=BQ^{-1}=\sum_{i=0}^{p-1}c_it^i\) in \(R\). The \(c_i\) are integral; \(C(1)=1\) and every other \(C(\zeta)\) has absolute value one. Finite Fourier orthogonality gives
\[
                  \sum_{i=0}^{p-1}c_i^2
                       =\frac1p\sum_{\zeta^p=1}|C(\zeta)|^2=1.
\]
Exactly one coefficient is \(1\) or \(-1\), and augmentation one selects \(1\). Thus \(C=t^\ell\) and \(B=t^\ell Q\), as asserted. This proof also applies to any chosen comparison \(Q_0\) of augmentation one known separately to have determinant of absolute value one and the same nontrivial root magnitudes.

## 2. Symmetric comparison and the old order-twelve check

If \(B\) and \(Q_0\) are both symmetric under \(t\mapsto t^{-1}\), then \(B=t^\ell Q_0=t^{-\ell}Q_0\). Since \(Q_0\) is a unit, this means \(2\ell=0\bmod p\). At odd \(p\) there is no ambiguity; at even \(p\) the only possible second choice is the half-turn shift.

For the [actual order-twelve torsion residue](poincare-r03-an-actual-lens-order-twelve-filling-with-core-five-forces-a-constant-three-alexander-residue.md), take its symmetric \(Q_0=G(t)G(t^{-1})-2J_{12}\) with \(G=1+t^5+t^{10}+t^{15}+t^{20}\). Its augmentation is one, and its nontrivial root evaluations are the product of two unit exponent ratios, so the determinant is one by the same calculation. Its constant residue is \(3\). The half-turn shift would put that odd \(3\) in residue six, but residue six of any actual symmetric Laurent polynomial is even: its exponents occur in distinct opposite pairs with equal coefficients. Hence that shift is impossible, recovering the full prior residue without distinguishing separate real signs. No new knot or surgery hypothesis is introduced by this algebraic check.