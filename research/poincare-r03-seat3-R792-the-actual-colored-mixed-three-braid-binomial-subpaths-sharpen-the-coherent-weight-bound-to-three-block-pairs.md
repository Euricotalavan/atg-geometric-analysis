# The actual colored mixed three-braid binomial subpaths sharpen the coherent-weight bound to three block pairs

Supply the exact actual mixed word, actual coherent nonzero character weights (same 2-adic valuation), and the positive colored two-state transfer of the R792 companion @18:18:33.981596Z8022B. Then the number k of positive/negative Murasugi block pairs is at most THREE, improving the preliminary bound six. This is a real necessary word restriction under the supplied coherent-weight guard; it neither forces coherent weights nor bounds the lengths of the remaining blocks.

In the exact proof of that companion, each actual top-left block entry has the nonnegative coefficient contributions 1 and at least one of U,V. Select one of the latter for each block (if both occur choose either). If h selected occurrences are U and j=k−h are V, the actual formal trace coefficientwise dominates

    P(U,V)=(1+U)^h (1+V)^j.

Indeed this product is obtained by retaining just the indicated two choices in each actual top-left block, staying in that state between blocks. Every other trace term is nonnegative. Under the actual coherent phase substitution (both colors negative, as in the companion), this remains a genuine coefficientwise domination of Laurent polynomials with nonnegative coefficients after U=x^D,V=x^{x_B} (including when different monomials collide). Multiplication by x^{x_A} merely shifts exponents.

For the actual one-variable trace coefficient T at any shifted exponent, the genuine torsion F=1−t^{x_A}tr−t^W and its coefficient bound two show that every coefficient T≤2 unless the explicit monomial 1 or −t^W occurs at that same shifted position. If W=0 those TWO explicit terms cancel exactly, so every T≤2. If W≠0 their support positions are distinct, and T≤3 at each of at most two positions. Thus in all cases the trace has no coefficient greater than three, and the total of the positive coefficient excesses over two, summed over positions, is at most two. This remains true with the complex phase scalar in the actual coherent specialization, by the same triangle inequality as before.

If k≥4, select any four of the actual blocks and retain just their indicated binomials, replacing all remaining blocks by their indicated constant. Thus we need only rule out the five possibilities (h,j) summing to four, independently of the other actual contributions.

* h=4,j=0 (or vice versa): the middle coefficient of (1+U)^4 is six, impossible.
* h=2,j=2: the UV coefficient is four, impossible.
* h=3,j=1 (or vice versa): there are four distinct formal monomials U,U²,UV,U²V, each with coefficient three. After specializing, either two of these collide, giving coefficient at least six (impossible), or all four remain at distinct actual exponent positions, giving total excess over two at least four (also impossible).

Any additional collisions or other trace terms only increase the corresponding coefficients. The weights being nonzero ensures the literal one-variable monomials are well-defined; even if two weights coincide, the collision argument covers it. Thus no four blocks can occur. Consequently k≤3. In the odd-weight subcase x_A odd (all explicit F(-x) terms nonnegative) one can also immediately exclude the h=3,j=0 or reverse choice among three blocks, because its coefficient three cannot be canceled; a 2+1 choice remains possible. No arbitrary real colored word has been inferred from its trace, and the alternative parity slices are untouched.
