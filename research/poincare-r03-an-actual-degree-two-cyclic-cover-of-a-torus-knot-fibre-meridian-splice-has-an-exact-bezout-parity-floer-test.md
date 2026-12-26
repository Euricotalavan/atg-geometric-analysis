# An actual degree-two cyclic cover of a torus-knot fibre–meridian splice has an exact Bezout-parity Floer test

**R604 — closed form for the first nontrivial even-homology cover.** Supply the actual oriented known-torus-knot fibre–meridian splice \(P\) of the [ordinary cyclic-cover theorem](poincare-r03-an-actual-two-torus-knot-fibre-meridian-splice-has-cyclic-homology-in-every-ordinary-cyclic-cover-and-is-automatically-cyclically-finite.md), with even \(h=|LU-1|\), so the actual connected ordinary degree-two cover \(P_2\) exists. Both signed products \(L,U\) are odd, hence all their actual positive cone orders are odd. For each actual bank \(V\in\{L,U\}\), choose its positive cone orders \(p,q\) and the common genuine orientation convention \(\zeta\) from the [actual Floer/order/foliation register, §1](poincare-r03-every-actual-ordinary-cyclic-cover-of-a-two-torus-knot-fibre-meridian-splice-has-an-exact-floer-orderability-and-foliation-register.md), and define \(x_V\) by
\[
          1\le x_V<p,\qquad qx_V\equiv\zeta\,\operatorname{sgn}(V)\pmod p.
\]
Then
\[
 \boxed{\ P_2\text{ is not a Heegaard Floer L-space}
            \quad\Longleftrightarrow\quad x_L\equiv x_U\pmod2 .\ }
\]
The same condition is equivalent to left-orderability of the actual \(\pi_1(P_2)\) and to existence of a co-oriented taut foliation there. It is independent of interchanging the two cone labels within either bank and of switching the common boundary orientation convention. This is a genuine exact description of a supplied ordinary cover, not a surgery existence or instanton-rank theorem.

## Proof

Write \(y=(\zeta\operatorname{sgn}(V)-qx_V)/p\), an integer strictly between \(-q\) and zero because \(1\le x_V<p\) and \(q\ge3\). The actual old coefficients can choose the signed original section data \(y_1=x_V/p\in(0,1)\), \(y_2=y/q\in(-1,0)\), since their sum is \(\zeta/V\) and they have the prescribed true Seifert residue classes as in the actual all-degree theorem. The two integers \(x_V,y\) have opposite parity because \(p,q\) are odd and \(qx_V+py=\pm1\). In the ordinary double of the actual bank choose instead the actual lifted section rims with \(t_1=x_V\bmod2,\ t_2=y\bmod2\) in \(\{0,1\}\). These close upstairs: the actual original homology class of \(h_i+t_i f\) is \(V(y_i+t_i)\), whose parity is the numerator of \(y_i\) plus \(t_i\) since all \(V,p,q\) are odd. They have degree one over the true section base circles, and choose them simultaneously by the same real section extension as in the preceding theorem. Their actual lifted meridians give coefficients
\[
           z_1=(y_1+t_1)/2,\qquad z_2=(y_2+t_2)/2,\qquad
           Z=z_1+z_2=(1+\zeta/V)/2 .
\]
Here \(t_1+t_2=1\). The two new actual coefficients differ from the previous exact \(\delta m y_i\) choices by integers because both satisfy the true congruence given by the actual lifted disk meridian. The outer section changes by the opposite sum of their differences. In slope coordinates, changing coefficients by integers \(s_i\) changes every detected coordinate by \(-s_1-s_2\), either directly by the actual section change or from the floor/ceiling formulas. In particular the centered value \(w+\sum_i z_i\) for a detected coordinate \(w\) is unchanged from \(y_V+S_V\) of the preceding exact all-degree theorem. Therefore the interval entering the [actual four-endpoint product theorem](poincare-r03-the-actual-torus-knot-splice-cyclic-cover-foliation-test-is-an-exact-four-endpoint-product-inequality.md) is exactly the range of the centered affine coordinate
\[
                   X=2(w+Z)-\zeta/V=2w+1 .
\]
This is just a coordinate calculation on the already marked bank, not a change of the actual gluing.

If \(x_V\) is even, then \(t_1=0,\ t_2=1\), so both \(z_i\) belong strictly to \((0,1/2)\). In the exact finite endpoint formulas the lower endpoint \(B\) is \(-1\): the \(n=1\) expression is \(-1\), and \(\lceil n z_1\rceil+\lceil n z_2\rceil\le n+1\) for every positive integer \(n\) (each summand is at most \(n/2\) if \(n\) even and at most \((n+1)/2\) if \(n\) odd). The upper endpoint \(A\) is strictly negative, since each of the finitely many exact expressions \(-(1+\sum_i\lfloor n z_i\rfloor)/n\) for \(1\le n\le pq\) is strictly negative. Thus the actual product interval lies in \([-1,1]\), contains \(-1\), and excludes \(+1\).

If \(x_V\) is odd, then \(t_1=1,\ t_2=0\). Now \(z_1\in(1/2,1)\) and \(z_2\in(-1/2,0)\). For arithmetic put \(\hat z_1=1-z_1,\ \hat z_2=-z_2\), both in \((0,1/2)\); this does not change the bank or posit a separate geometric filling. By the same exact floor and ceiling formulas their two endpoints satisfy \(\hat A=-1-B,\ \hat B=-1-A\), since \(\lfloor n(1-z_1)\rfloor=n-\lceil n z_1\rceil\) and \(\lfloor -n z_2\rfloor=-\lceil n z_2\rceil\), and similarly for ceilings. The preceding arithmetic gives \(\hat B=-1,\hat A<0\), hence \(A=0,\ B>-1\). The actual product interval in this case lies in \([-1,1]\), contains \(+1\) and excludes \(-1\).

The exact four-endpoint product condition now holds if and only if both actual intervals contain the same sign of unit endpoint: since each lies in \([-1,1]\), product one is possible only at \((1,1)\) or \((-1,-1)\). Thus the actual product inequality holds exactly when the two normalized Bezout integers have the same parity. Its topological interpretation is the actual preceding endpoint theorem including the Boyer–Clay orderability theorem, not an inference from any density of compact Lie group characters.

Lastly swapping \(p,q\) replaces the normalized positive numerator \(x_V\) by \(y+q\), which has the same parity as \(x_V\) because \(x_V+y\) and \(q\) are odd. Switching the common \(\zeta\) replaces each normalized integer \(x_V\) by \(p-x_V\), reversing its parity simultaneously since \(p\) is odd. So the equality criterion is independent of those choices, for all original product signs. \(\square\)
