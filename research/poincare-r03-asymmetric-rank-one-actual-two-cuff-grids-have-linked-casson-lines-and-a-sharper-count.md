# Asymmetric rank-one two-cuff grids cannot be Casson-blind on both homology lines

Let \(M\) be an actual oriented integral homology sphere, with two genuinely framed cuffs as in [the integral twist-grid Casson theorem](poincare-r03-actual-twist-grid-casson-is-multiaffine-on-homology-signature-strata.md). Use the actual filled meridians \(\mu_1+m\lambda_1,\mu_2+n\lambda_2\). Assume that its actual framed matrix \(\bigl(\begin{smallmatrix}a&\ell\\ \ell&b\end{smallmatrix}\bigr)\) has rank one, \(\ell\ne0\), and \(a\ne b\). If both signed homology lines contain integers, their two actual Casson polynomials cannot both be identically zero. If additionally this same two-cuff exterior is the actual hyperbolic parent of the [one-far drill theorem](poincare-r03-one-far-bank-hyperbolizes-arbitrary-bilateral-diskbusting-multicuff-drills.md), the following sharpen its generic count. Write \((|a|,|b|)=d(u^2,v^2)\) where \(d=\gcd(|a|,|b|)>0\) and \(u,v\) are coprime positive integers. If the mixed term below is nonzero there are at most four simply connected outputs. Otherwise there are at most
\[
                       1+\lceil12/u^2\rceil+\lceil12/v^2\rceil
\]
such outputs, at most sixteen in this asymmetric case and at most six when both \(u,v\ge2\).

## 1. Both signs share a single polynomial numerator

Keep the same integral linking matrix \(B(m,n)\) of the fixed actual diagram from the cited Casson theorem, not a separate surgery presentation per sign. Homology means \(am+bn=\epsilon-1\) with \(\epsilon=\pm1\). Let \(\sigma_\epsilon\) be the constant signature on the corresponding real affine line. In the degree-one Gaussian proof of that theorem every nonconstant term, before the explicit theta normalization, is a constant times one inverse minor. Each inverse minor has its total denominator \(\det B=\kappa\epsilon\), with the same \(\kappa=\det(P)\) for two cuffs. The degree-one constant can be included in that numerator by multiplying it by \(\det B\), which is itself multiaffine. Thus there is **one** multiaffine polynomial \(S(m,n)=s_0+s_1m+s_2n+s_{12}mn\), and one nonzero fixed invariant normalization \(c\), such that on the actual integral points of either line
\[
 \lambda_{\rm Casson}(M_{m,n})
   =c\bigl(3\sigma_\epsilon-\operatorname{tr}B(m,n)+\epsilon S(m,n)\bigr).
\]
Here the sign of the trace comes from [Bar–Natan–Lawrence Eq. (23)](https://www.math.toronto.edu/~drorbn/papers/RationalSurgery/RationalSurgery.pdf#page=15), and \(\operatorname{tr}B(m,n)=T_0-m-n\) from the actual \(-m,-n\) meridional framings. In particular the polynomial numerator did not vary with the inertia stratum; only the explicit signature term did.

The signed homology lines have common primitive step \((b/d,-a/d)\). Both coordinates are nonzero, since \(\ell^2=ab>0\). If \(s_{12}\ne0\), its product with the two step coordinates gives a nonzero quadratic coefficient on each line, with just the displayed sign and normalization; thus each line has at most two actual zeros. If \(s_{12}=0\), both are affine in the genuine integer line parameter. The sum of their two slopes, with these same oriented parameters, is
\[
                           2c\,(b-a)/d\ne0 .
\]
At least one line is nonconstant, and hence at most one line can have identically zero polynomial. Neither mere Casson vanishing nor the identically zero case is interpreted as simple connectivity.

## 2. The lattice step improves the simultaneous 6-theorem count

The rank-one equality \(\ell^2=ab\) gives \(d\mid\ell\) prime by prime. After removing \(d\) the two absolute diagonal factors are coprime and their product is a square, hence they are the stated coprime squares. Along either line with actual integral points, the absolute steps in the respective twist exponents are therefore \(v^2,u^2\). The sign of the common step does not affect the count.

On the fixed actual hyperbolic parent take simultaneous embedded systole-one horotori as in [the true two-cuff 6-theorem count](poincare-r03-an-actual-far-two-cuff-heegaard-multitwist-grid-has-at-most-twenty-four-simply-connected-members.md). The argument there uses no near-bank geometry after hyperbolization. A simply connected filling must have slope length at most six at one of the two true cusps. At cusp \(i\), the vectors in the actual twist progression lie on the flat affine line \(\mu_i+\mathbb R\lambda_i\), which has *positive* distance from zero because \((\mu_i,\lambda_i)\) is a genuine torus basis. Its intersection with the radius-six closed disk has length strictly less than \(12\), if nonempty. Since \(\ell(\lambda_i)\ge1\) and the homology-line step is \(u^2\) or \(v^2\), it contains at most \(\lceil12/u^2\rceil\) or \(\lceil12/v^2\rceil\) integral parameter values respectively. This is valid also when \(12/u^2\) or \(12/v^2\) is integral; the geometric strict inequality removes the extra endpoint case. Taking the union bounds any single homology line, including a line on which the Casson polynomial is identically zero. If both lines are present and \(s_{12}=0\), §1 leaves at most one point on at least one of them and the geometric bound on the other. If one signed line has no integral points, the other alone has this geometric bound. For \(a\ne b\) the coprime squares are unequal, so one is at least \(4\), giving the claimed maximum sixteen after the extra point; if both \(u,v\ge2\), the smaller pair is \(2,3\), giving at most six. This uses the actual common parent once, not a different horotorus for each point.
