# Two actual lens coefficients sharpen the universal torus local factor guard to thirty-two times radius plus eight

Supply the genuine rank-minimal preferred integer knot surgery over a framed-rank-one integral homology sphere with coprime orders \(p>q>1\), a genuine marked larger lens of order \(p\), and complementary rank-minimal rational homology sphere of order \(q\). Keep its actual normalized nonflat local Alexander polynomial \(P\) of Laurent radius \(d\). Then
\[
                              p>32d+8
\]
already forces \(P\) to be one ordinary normalized torus-knot polynomial. The same four necessary oriented marking and order rays follow, with no assumption on the topology of the smaller factor beyond the supplied rank and order. This is an exact sufficient guard, independent of cyclotomicity, a scan, or any guessed knot realization.

## 1. The two actual coefficients give independent short relation rows

Use the [actual squared torsion identity of the torsion-free lattice proof](poincare-r03-a-linear-order-bound-forces-an-actual-marked-larger-lens-port-to-have-a-torus-local-factor.md#1-lift-the-actual-finite-cyclic-identity-to-a-torsion-free-exponent-lattice):
\[
                         P(x)^2 U_a U_b=U_1 U_c\quad\bmod(x^p-1),
             \qquad U_j=2-x^j-x^{-j},
\]
where \(a,b,c\) are the true unit marks and \(c=q^{-1}\bmod p\). As there, form the ordinary Laurent difference in four formal exponents \((t,\alpha,\beta,\gamma)\) mapping to \((1,a,b,c)\). Let \(R\) be the rational span of differences between its retained support exponents that agree cyclically. Its projected identity holds in \(\mathbb C[\mathbb Z^4/(R\cap\mathbb Z^4)]\), since each actual cyclic coefficient class has sum zero. We give a sharper bound on a basis minor of \(R\).

Use coefficients of the two genuine cyclic Laurent expressions. The central packet on the left contributes \(4\sum_j c_j^2\ge12\) to the coefficient of zero, where the \(c_j\) are the genuine reciprocal coefficients of \(P\). They include both nonzero extremes and the nonzero central coefficient, since \(P(1)=1\) and the noncentral terms pair. The packet does not wrap to zero from any other exponent since \(2d<p\). The right coefficient of zero is at most six: it is four unless \(c=\pm1\bmod p\), in which case \(U_1U_c=U_1^2\) has constant coefficient six (here \(p>4\)). Thus a genuine noncentral left packet contributes at zero. Its support exponent has coordinates
\[
            (i,u,v,0),\qquad |i|\le2d,\quad |u|,|v|\le1,\quad (u,v)\ne(0,0).
\]
This is retained in the four-variable difference because the noncentral \((u,v)\) leaves no opposing right exponent at that formal position. The formal exponent \(0\) also is retained: its coefficient in the formal difference is \(4\sum c_j^2-4\ne0\). Their actual collision gives the first short row \(r_0=(i,u,v,0)\) of \(R\).

Next the actual cyclic coefficient at \(c\) of the right expression is nonzero. If \(c\ne\pm1\bmod p\), this coefficient is
\[
                 -2-(U_1)_{2c},
\]
where \((U_1)_{2c}\in\{0,-1\}\), since \(2c\ne0\) for the true unit \(c\) and \(p>4\). This formula means the integer coefficient after collecting terms, not reduction of the integer coefficient modulo \(p\). If \(c=\pm1\), the corresponding coefficient of \(U_1^2\) is \(-4\). Hence the left has a retained formal exponent \((i',u',v',0)\) mapping to the genuine residue \(c\), with \(|i'|\le2d\), \(|u'|,|v'|\le1\). If \((u',v')=(0,0)\), its left coefficient is a nonzero multiple of four; possible formal right overlap in the \(\gamma=0\) layer only at \(i'=0,\pm1\) has absolute coefficient four or two. The \(i'=0\) case cannot map to the unit \(c\), and at \(i'=\pm1\) the absolute coefficient two cannot cancel a nonzero multiple of four. Thus the exponent is retained in all cases. The formal exponent \(\gamma=(0,0,0,1)\) has nonzero coefficient in the right expression and none in the left, so it is retained as well. Their actual collision gives the second short row
\[
                         r_1=(i',u',v',-1).
\]
These two actual rows are linearly independent by their last coordinates.

## 2. Every needed basis minor lies within the claimed linear bound

The nonflat radius-one case is already \(P=x+x^{-1}-1\) by symmetry, outer signs and augmentation. Assume \(d\ge2\) below. The actual local factor theorem gives \(2d\le\lceil p/q\rceil\), so \(p>3q\). All formal support lies in the union of the two genuine support boxes
\[
       L=\{(i,u,v,0):|i|\le2d,\ |u|,|v|\le1\},\qquad
       H=\{(i,0,0,w):|i|,|w|\le1\}.
\]
For any support in their intersection choose either box when taking a difference. Every actual relation row is a difference of two support exponents. For an \(H-H\) row \((h,0,0,z)\), its actual cyclic congruence gives \(qh+z\equiv0\bmod p\). Since \(|h|,|z|\le2\) and \(2q+2<p\) under the present hypotheses (also when \(q=2\) by our order guard), the ordinary equality \(qh+z=0\) follows. If \(q\ge3\) this row is zero. If \(q=2\) a nonzero such row has \(|h|=1\), \(|z|=2\).

Choose independent actual collision rows spanning \(R\) that include \(r_0,r_1\). For a minor with rank at most three, divide each chosen column by the corresponding bound from \((4d,2,2,2)\). The first two selected rows \(r_0,r_1\) have entries bounded by \(1/2\) after this normalization; each other selected row has entries bounded by one. For \(2\times2\) the unit cube determinant bound is two; for \(3\times3\) it is four. The latter follows by taking the extrema at a sign matrix, where row subtraction shows divisibility by four and Hadamard gives a magnitude less than eight. Consequently all these unnormalized minors are bounded by \(16d\).

For rank four, use the last entry \(-1\) of \(r_1\) to clear the last column of the two remaining rows. The other unchanged row \(r_0\) has bounds \((2d,1,1)\) in the first three columns. Each cleared row is a vector with column bounds \((4d,2,2)\) plus a perturbation of absolute value at most one in its first coordinate only. In detail, a row with last entry zero already has the bounds. A mixed \(L-H\) or \(H-L\) row with nonzero last entry has magnitude one there. Clearing subtracts a signed copy of the left part \((i',u',v')\), up to the sign convention of the row, leaving a sum or difference of two \(L\) parts and just the single \(H\) first-coordinate term. An \(H-H\) row with nonzero last entry occurs only in the \(q=2\) case just checked; clearing uses twice a signed copy of \((i',u',v')\), and the \(H-H\) first-coordinate term has magnitude one. This proves the bounds in every case.

Expand the four-by-four determinant on the last column. The base three-by-three matrix has its first row in a half cube after column scaling by \((4d,2,2)\) and the other two in full cubes, so its determinant is at most \(16d\cdot(4/2)=32d\). The two first-column perturbations add terms with cofactors of magnitude at most four, because each such two-by-two cofactor uses the \(r_0\) row bounded by \((1,1)\) and another row bounded by \((2,2)\). There is no mixed perturbation term in one column. The absolute four-by-four determinant is at most \(32d+8\).

## 3. Use the exact rank-one lift and ordinary normalization

If one of the four coordinate vectors belongs to \(R\), choose a nonzero basis minor just bounded. Cramer's rule implies its determinant times that coordinate vector is an integral combination of actual collision rows. As each true residue \(1,a,b,c\) is a unit, this would force \(p\) to divide the nonzero determinant. The strict bound rules this out. Therefore all four formal exponent images in the true torsion-free quotient are nonzero.

Now apply the [rank-one direction argument and least-Taylor-coefficient argument, §§2–3](poincare-r03-a-linear-order-bound-forces-an-actual-marked-larger-lens-port-to-have-a-torus-local-factor.md#2-the-exact-laurent-identity-has-only-one-exponent-direction). These require only the exact ordinary Laurent identity in the torsion-free quotient, the four nonzero exponent images just proved, and the actual nonconstant reciprocal normalized \(P\). Irreducible binomial direction factors first force rank one. Ordinary augmentation then gives the exact exponent product. The least nondivisible Taylor exponent forces integer multiples of the ordinary \(t\) direction, and the quotient's actual polynomiality excludes a shared prime divisor of the two nonunit indices. Thus \(P\) is exactly \(T_{A,B,\mathrm{sym}}\) for some coprime \(A,B>1\). The [genuine all-ratio torus-form marked classification](poincare-r03-an-actual-larger-lens-port-with-torus-shaped-local-factor-has-one-universal-ray-and-three-poincare-rays.md) gives the four actual rays under the original surgery and marking hypotheses. Nothing below the new order guard, no arbitrary knot recognition, and no occurrence of a mark is asserted.
