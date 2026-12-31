# Actual zero-surgery sphere-product double has at most two branch components; exact two-component mod-two Alexander register

Supply an actual integral homology sphere Q and genuine knot K, its true preferred zero surgery Y, and an actual connected ordinary double \(Y\to S^2\times S^1\) of the known sphere product with nonempty branch link \(B=B_1\sqcup\cdots\sqcup B_c\). Write \(w_i\) for signed algebraic winding of each actual component. Then \(c\le2\), every \(w_i\ne0\), and the complete possibilities are:
* \(c=1\): \(|w_1|\equiv2\pmod4\).
* \(c=2\): \(|w_1|,|w_2|\) are both ODD.

In the two-component case put \(n_i=|w_i|\), \(R=\mathbb F_2[t,t^{-1}]\). The actual knot Alexander module is exactly
\[
 H_1(E_{K,\infty};\mathbb F_2)
 \cong R/\left(\frac{t^{n_1}-1}{t-1}\right)
 \oplus R/\left(\frac{t^{n_2}-1}{t-1}\right).
\]
Consequently \(n_1+n_2-2\le2g(K)\). For genuine genus ≤1 the only two-component magnitude rows are (1,1), (1,3), (3,1). The first has zero mod-two Alexander module and unit mod-two Alexander polynomial. The latter two have exact cyclic mod-two module \(R/(t^2+t+1)\), and normalized polynomial \(t+t^{-1}+1\). These are genuine necessary winding and Alexander constraints, no assertion of existence, braid, rank or recognition.

## Proof by actual lifted branch components

Use the self-contained actual chain-level transfer and Seifert module proof of
 research/poincare-r03-seat3-R820-an-actual-knot-zero-surgery-which-is-a-double-of-the-known-sphere-product-has-an-exact-mod-two-alexander-module-determined-by-the-branch-winding.md.
Every step preceding its final one-component count applies verbatim to a nonempty genuine link: lower loop lifting corrected by an actual meridian of ANY branch component gives surjection on ambient H1, identifying the true connected infinite cyclic pullback to S²×R. The actual lifted cellular sequence with branch relative chains is exact over F2, with its genuine t action. It gives H1(Y_\infty) as quotient of the augmentation kernel of H0(B_\infty)→F2 by image δ of the one-dimensional trivial H2(S²×R). The genuine original Seifert-matrix proof gives finite dimension ≤2g(K) and t−1 invertible on this H1; zero cap does not change its Alexander module. All these actual facts are independent of branch component count.

For each branch component with winding zero, its genuine infinite cyclic lift has an infinite free orbit of circle components, contributing a free R summand to H0(B_\infty). Any nonzero winding of magnitude n contributes cyclic module R/(t^n−1), since t permutes its n genuine line components cyclically. Thus any zero-winding component gives positive R-rank to the augmentation kernel (the target augmentation is torsion), and quotienting by the image of one trivial torsion module cannot remove free rank. This contradicts finiteness. Hence every n_i=|w_i|>0.

Let \(\ell_i=2^{v_2(n_i)}\), the multiplicity of t−1 in \(t^{n_i}-1\) in characteristic two. The direct sum of every component module has t−1 primary multiplicity \(\sum_i\ell_i\). Its exact augmentation onto R/(t−1) subtracts precisely one from that multiplicity, by finite-length additivity of localization at (t−1). Quotient by image δ subtracts at most one more, because its domain is the one-dimensional trivial R/(t−1). As t−1 acts invertibly on actual H1(Y_\infty), its multiplicity there is zero. Thus \(\sum_i\ell_i\le2\). Since each \(\ell_i\ge1\), c≤2. For c=1 actual branch winding is even by monodromy on a lower meridian sphere, so \(\ell_1=2\) and the earlier exact one-component formula applies. For c=2 both \(\ell_i=1\), so both wind oddly. In either permitted case δ must have nonzero one-dimensional image, exactly removing the remaining t−1 part.

For c=2, because n_i odd, factor \(t^{n_i}-1=(t-1)F_i\) with \(F_i=(t^{n_i}-1)/(t-1)\) relatively prime to t−1. By the actual R-module Chinese remainder theorem, each component module splits R/(t−1)⊕R/(F_i). Augmentation is identity on its one-dimensional trivial summand (up to the unique nonzero scalar) and zero on its other summand, which has no t−1 primary part. Hence the augmentation kernel is one trivial R/(t−1) from the sum of the TWO trivial components plus the full two summands R/(F_i). The nonzero δ image is precisely its one trivial summand, since any map from the trivial module vanishes on the other two. Quotient gives exactly the direct-sum presentation asserted. Dimension n_1+n_2−2 gives the stated genus bound, and all genus≤1 polynomial cases follow by positive odd magnitudes and Laurent units normalized symmetric. This uses no rank or ambient known-sphere assumption.
