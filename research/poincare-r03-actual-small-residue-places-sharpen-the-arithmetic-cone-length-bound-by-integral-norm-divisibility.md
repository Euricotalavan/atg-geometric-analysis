# Actual small-residue places sharpen the arithmetic cone-length bound by integral norm divisibility

**R619 — genuine local-to-archimedean length obstruction.** Retain the actual normalized determinant-three hyperbolic simple-threefold tower of a hypothetical nonstandard simply connected source \(Q\), and assume its genuine closed hyperbolic layers are arithmetic. Keep the actual field \(k\), its number \(r_1\) of real embeddings, the actual preferred-longitude trace \(t\), and \(x=t/2\), an algebraic integer by the R619 half-trace theorem. Write \(\ell+i\theta\) for the actual complex length of the true once-longitude cone geodesic. Let \(D\) be the following explicit positive integer, or any subproduct of it:
\[
      D=
      \prod_{\substack{v\text{ finite}\\ |\kappa_v|=4}}16
      \ \cdot\
      \prod_{\substack{v\text{ finite}\\ |\kappa_v|=5\\
              \text{actual reduced meridional determinant square}}}5 .
\]
Here the second condition is the actual unit squareclass in the genuine invariant lattice of the local holonomy. Distinct places, including distinct places over the same rational prime, each enter as separate factors. There are only finitely many such places. If neither set has any element the product is one. Then
\[
               \sinh^2(\ell/2)>2^{r_1/2}D^{1/4}-\tfrac12 .
\]
In particular, at least one actual residue-four place would imply \(\ell>2\,\operatorname{arsinh}\sqrt{7/2}\simeq2.76865938\); at least one actual residue-five place with square meridional determinant would imply \(\ell>2\,\operatorname{arsinh}\sqrt{2\cdot5^{1/4}-1/2}\simeq2.47473891\). If both occur, the bound is \(\ell>2\,\operatorname{arsinh}\sqrt{2\cdot80^{1/4}-1/2}\simeq3.17319668\). These numerical specializations use just \(r_1\ge2\) and one place of each stated kind, without asserting that such places occur.

For real geometric trace \(t\), so that \(\theta=0\bmod2\pi\), the sharper exact variant is
\[
               s(s+1)>2^{r_1}\sqrt D,\qquad s=\sinh^2(\ell/2).
\]
This is a lower bound for the same actual marked cone-core element only, and conditional on the genuine arithmetic row. It is not a bound for arbitrary arithmetic geodesics, a claim of finite quotient existence at a specified residue field, a volume-minimum argument, or source recognition.

## 1. Actual residues divide the genuine integer norm

In the actual conditional arithmetic row every \(K=\pi_1(X)\) trace is integral at every finite place. By [the actual half-longitude theorem](poincare-r03-every-actual-bounded-finite-place-forces-integral-half-longitude-trace-in-the-normalized-perfect-tower.md), the single number \(x=t/2\) is an algebraic integer. Its associated actual algebraic integer
\[
                             f=x^2(1-x^2)
\]
is nonzero: the actual loxodromic longitude cannot have \(t=0\) or \(t^2=4\).

At an actual residue-four place \(v\), the genuine residue-half-trace theorem [the marked general bounded register, §3](poincare-r03-every-actual-bounded-finite-place-has-an-exact-marked-projective-peripheral-filling-register-including-the-dyadic-half-trace-veto.md) gives exactly \(\bar x=0\) or \(\bar x=1\). This uses the supplied actual \(A_5\) reduction, its genuine binary lower exterior lift, and the exact integral relation \(b=xI+ya_r\); the conclusion is not inferred merely from the vanishing ordinary residue \(\bar t\). If \(\bar x=0\), then \(v(f)\ge2\) because \(v(x)\ge1\) and \(1-x^2\) is integral. If \(\bar x=1\), then both \(1-x\) and \(1+x\) have zero residue in characteristic two, so
\[
                   v(1-x^2)=v(1-x)+v(1+x)\ge2
\]
and again \(v(f)\ge2\). Thus the actual prime ideal of this place divides \((f)\) to exponent at least two, giving a factor \(4^2=16\) in its absolute ideal norm.

At an actual residue-five place in the square meridional determinant row, [the exact finite trace register, §2](poincare-r03-the-actual-bounded-residue-four-and-five-holonomies-have-exact-longitude-trace-and-marked-finite-filling-registers.md) gives \(\bar t=0,2,-2\). Division by two is possible in this residue field, hence \(\bar x=0,1,-1\). In each case \(x^2(1-x^2)\) vanishes modulo the actual prime ideal, so \(v(f)\ge1\) and its ideal norm contributes at least five. In fact the \(x=0\) case has valuation at least two; only the uniform lower contribution five is used here. No valuation bound is asserted for an unmarked nonsquare row with \(\bar t=\pm1\).

Prime-ideal factorization in \(\mathcal O_k\) gives \(|N_{k/\mathbb Q}(f)|=N((f))\), a positive integer equal to the product of all prime ideal norms raised to their respective valuations. All valuations are nonnegative since \(f\) is integral. Thus the distinct actual places just listed give
\[
                             |N_{k/\mathbb Q}(f)|\ge D .
\]
This counts all actual ideal factors even if several lie over one rational prime; it does not assume that they give separate rational prime factors or independently chosen finite representations.

## 2. Strict archimedean estimate and the actual complex length

Exactly as in [the R619 arithmetic norm length theorem](poincare-r03-the-conditional-arithmetic-normalized-tower-has-a-degree-dependent-lower-bound-on-its-actual-cone-core-length.md), \(k\) has one complex place and positive even \(r_1\), and all its real places ramify the actual quaternion algebra. The actual norm-one longitude lift gives \(0<|\sigma(x)|<1\) at each real embedding. Hence every \(\sigma(f)=\sigma(x)^2(1-\sigma(x)^2)\) is strictly between zero and \(1/4\); equality at the upper endpoint would imply \(x^2=1/2\) by the field embedding's injectivity, contradicting integral \(x^2\). For the actual geometric complex embedding \(\iota\), its conjugate is the only other nonreal embedding, so
\[
       D\le |N_{k/\mathbb Q}(f)|
          =|\iota(f)|^2\prod_{\sigma\text{ real}}\sigma(f)
          <|\iota(f)|^2\,4^{-r_1}.
\]
Consequently \(|\iota(f)|>2^{r_1}\sqrt D\).

The geometric trace is \(\iota(x)=\pm\cosh((\ell+i\theta)/2)\). Put \(s=\sinh^2(\ell/2)\), \(a=\sin^2(\theta/2)\). The exact modulus relations of the earlier length theorem are
\[
                  |\iota(f)|=(s+1-a)(s+a)
                        \le (s+\tfrac12)^2.
\]
Combining yields \((s+1/2)^2>2^{r_1}\sqrt D\), or \(s>2^{r_1/2}D^{1/4}-1/2\), as claimed. For actual real geometric trace the loxodromic \(\ell>0\) implies \(a=0\), and the exact product is \(s(s+1)\) instead. All inequalities are strict because the real factors are strictly less than \(1/4\); no rounding was used in either arithmetic conclusion. The approximate length values in the introduction merely evaluate the exact displayed thresholds. \(\square\)
