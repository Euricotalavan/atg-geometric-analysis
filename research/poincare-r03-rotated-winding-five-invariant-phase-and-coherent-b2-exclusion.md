# The winding-five cyclic phase excludes the two coherent nonfree b2 rows

Use the actual original full-twisted-A/Type-L-B winding \((2,5)\) exterior and genuine rotation of the remaining leaf. Let \(C\) be the original A orientation cover, \(\sigma\) its deck, \(j\) the former winding-five bridge, \(\chi\) its signed crossing character and \(h=[\mathbb Z^2:(\chi,\chi\sigma_*)H_1(C;\mathbb Z)]\), with \(h=0\) in rank one. Use the true comparison phases of the [rotated cyclic quotient](poincare-r03-rotated-order-two-types-three-divisibility-obstruction.md), §1.

**In the physical winding-five case simple connectivity forces \(5\nmid h\).** This also eliminates the two nonfree double-absorption rows of the coherent one-mutual-projected-double, two-outer-frontier branch. The two coherent positive double absorptions remain, and nothing is asserted here about closing the opposite-sign rows or the whole low-winding residual.

## 1. The invariant modulus-five gate for every true square phase

When \(5\mid h\) reduce the actual even cyclic quotient to order five. In the invariant case its registered presentation is
\[
 z^5=1,\qquad Xz=zX,\qquad X^2=z^e,\qquad
 Y^2=w^3=1,\qquad X=w^uY,\qquad (zY^{-1})^5=1,
\]
where \(u\) is a genuine unit modulo three from the original physical torus transverse. These are the same real phases as in the cited quotient: kill the literal common \(S=C\) cut along \(j\), use one true same \(S\)-path for each of the two comparisons, and the remaining torus transverse is exactly \(zY^{-1}\). Both actual cuff terms were killed in \(S\). In particular \(e\) is not prescribed or changed below.

If \(e=0\), map \(z\) to a generator of \(C_5\) and \(X,Y,w\) to \(1\). For \(e=\pm1\), take \(\lambda=e^{i\pi/5}\), \(Z=\mathrm{diag}(\lambda,\lambda^{-1})\) and \(X_0=Z^k\) in \(\mathrm{SL}_2(\mathbb C)\), where \(k=\pm2\) satisfies \(2k=e\bmod5\). Set
\[
 a=(\lambda^k-\lambda^{-k})^{-1},\qquad
 Y_0=\begin{pmatrix}a&1\\-1-a^2&-a\end{pmatrix}.
\]
Then \(Y_0\) has determinant one and trace zero, \(X_0Y_0\) has trace one and \(ZY_0\) has trace \(\pm1/(2\cos(\pi/5))=\pm2\cos(2\pi/5)\). Hence their projective orders are two for \(Y_0\), three for \(X_0Y_0\) and five for \(ZY_0\), respectively.

For \(e=\pm2\), use \(\mathbb F_{19^2}\). Take \(\lambda\) a root of \(\lambda^2-5\lambda+1=0\) and \(i^2=-1\) in that field. The polynomial gives \(\lambda^3=5\lambda-5,\lambda^4=\lambda-5,\lambda^5=-1\); since \(\lambda\ne-1\) its order is ten. Set
\[
 Z=\begin{pmatrix}\lambda&0\\0&\lambda^{-1}\end{pmatrix},
 \quad X_0=\mathrm{diag}(i\lambda^{\pm1},-i\lambda^{\mp1}),\quad
 Y_0=\begin{pmatrix}a&1\\-1-a^2&-a\end{pmatrix},
 \quad a=(5i)^{-1}.
\]
Here \(X_0^2=-Z^{\pm2}\), \(\operatorname{tr}(X_0Y_0)=1\), and
\[
 \operatorname{tr}(ZY_0)^2
 =\frac{(\lambda-\lambda^{-1})^2}{-25}
 =\frac{21}{-25}=6=5^2\quad\text{in }\mathbb F_{19}.
\]
The last trace is \(\pm5\), so its eigenvalues are \(\lambda,\lambda^{-1}\) or their negatives, giving projective order exactly five. Trace one gives projective order exactly three (the characteristic is neither two nor three), and trace-zero \(Y_0\) again has projective order two.

In both matrix constructions send \(z,X,Y\) to \(Z,X_0,Y_0\) projectively and use the unique \(w\) in the order-three group of \(X_0Y_0\) with \(w^u=X_0Y_0\). This obeys the real phase and filling, with nontrivial \(Z\). If instead the deck's scalar on the even quotient is \(-1\bmod5\), use the verified odd anti-eigen gate of the same cyclic quotient, §5. These exhaust the roots of one modulo five and prove \(5\nmid h\).

## 2. Exact original homology in the two coherent b2 negative rows

Use the real coordinates of [the double-absorption word table](poincare-r03-one-mutual-double-two-outer-frontiers-exact-double-absorption.md), §§1,6. The old visible component is \(N_{3,2}\) with actual independent generators \(g,h_0,z,\rho\) (write \(h_0\) rather than \(h\) to avoid confusing a letter with the index). The true old cuff word is \(d=\rho^{-1}gzh_0gh_0z\) up to conjugacy. The rose marking in §6, or the exact crosscap/torus source giving the same marking, makes \(g\) original-odd and \(h_0,z\) original-even. The real hidden base \(L\) has one cuff and \(b_1(L)=\nu-3\) odd, hence it is nonorientable. Its \(\rho\) is its actual one boundary; arrange \(\rho=\ell_1^2\cdots\ell_{\nu-3}^2\) in a genuine hidden basis (inverting/reversing the basis if needed). Every \(\ell_i\) is old-odd by the verified hidden registration. Before capping, adjoining \(L\) eliminates \(\rho\), giving the actual original free group. Lift this graph to the two sheet vertices and record the oriented edge counts.

For the coherent nonfree rows \(0123,u=+1\) and \(0321,u=-1\), use the actual \(j\)-words 
\[
 \rho ZH_0GGH_0 z^4,\qquad
 \rho ZH_0G z^3 G H_0 z ,
\]
respectively (uppercase means inverse). Let \(D_0,J_0,J_1\) be, respectively, the old cuff lift chain, the lifted \(j\) chain starting on sheet zero, and its deck chain. In graph \(H_1\), drop the single oriented \(g\)-edge starting on sheet zero; its count is determined by the flow equation since \(g\) joins the two sheets. The remaining coordinates are a free integral basis. The rows of the exact three columns are
\[
\begin{array}{c|ccc}
\text{oriented generator edge}&D_0&J_0&J_1\\\hline
 g_1&1&-1&-1\\
 (h_0)_0&1&-2&0\\
 (h_0)_1&1&0&-2\\
 z_0,z_1&1&3&0\\
         &1&0&3\\
 (\ell_i)_0,(\ell_i)_1\ \text{each}&-1&1&1
\end{array}
\]
The two \(z\) rows are interchanged in \(0321\). These counts follow by toggling sheet on each \(g^{\pm1},\ell_i^{\pm1}\), and recording a backwards edge with coefficient \(-1\) at the other end. The two lifts of \(d\) have identical count, so its caps remove exactly the primitive column \(D_0\).

In the capped original orientable surface intersection form is integrally unimodular. The character pair index is therefore the gcd of the rank-two minors of the two lifted \(j\) classes in that lattice, equivalently the gcd of the rank-three minors of \((D_0,J_0,J_1)\) before dividing by its primitive first column. Cuff directions were killed and have zero signed intersection anyway. Here \(J_0+J_1=-2D_0\bmod5\), while the three rows \(g_1,(h_0)_0\), and the \(z\) row \((1,3,0)\) have absolute determinant five. Thus the index is exactly \(h=5\). Because the original deck is **orientation-reversing**, \(J_1=-J_0\bmod5\) in homology means \(\chi\sigma_*=\chi\bmod5\) on signed characters, not the anti-eigen sign. The invariant gate of §1 now excludes both actual nonfree coherent rows.

In the two other coherent b2 rows the only change in this receipt is that the two nonzero \(z\)-counts are \(-3\) instead of \(3\). The same three-row determinant then has absolute value one, giving \(h=1\) and no exclusion by this method. The proof only treats the stated actual small charts.