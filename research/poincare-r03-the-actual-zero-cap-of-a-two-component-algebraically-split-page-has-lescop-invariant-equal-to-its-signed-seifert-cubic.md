# The actual zero cap of a two-component algebraically split page has Lescop invariant equal to its signed Seifert cubic

**R627 — portable, signed, and based on actual oriented surface intersections.** Let \(Q\) be an oriented integral homology sphere and let \(F\subset Q\) be a supplied connected oriented embedded Seifert surface with boundary an actual two-component oriented link \(K_1\cup K_2\) of linking number zero. No fibration is needed. Write \(Q_{0,0}\) for the genuine simultaneous filling at the two preferred zero longitudes. Use the actual Seifert form \(V(x,y)=\operatorname{lk}_Q(x^+,y)\), where \(x^+\) is the positive page-normal push-off, and put \(z=w-w^{-1}\) with the real formal choice \(w(0)=1\). Then in the extended Casson–Walker–Lescop convention of the [actual zero-linking Casson theorem](poincare-r03-the-actual-zero-linking-prime-braid-axis-has-vanishing-triple-linking-and-exact-quadratic-casson-surgery-registers.md),
\[
 \boxed{\quad \lambda_L(Q_{0,0})=[z^3]\det\!\big(wV-w^{-1}V^T\big).\quad}
\]
In particular this is the literal signed determinant coefficient without a choice of overall sign of a normalized Conway polynomial. The statement is about the genuine two preferred-longitude caps of the given link, not an abstract determinant presentation of an unknown manifold.

## 1. A real Seifert-intersection model with the supplied page retained near its intersections

Write \(a=[K_1]\) on \(F\), so that \([K_2]=-a\) there. Its actual self-pairing is zero because \(V(a,a)=-\operatorname{lk}(K_1,K_2)=0\), and \(a\) generates the integral intersection radical. Thus the actual page longitudes on both tubes are their preferred longitudes. Choose an actual connected oriented Seifert surface \(P_2\) for \(K_2\) disjoint from \(K_1\), as is possible because \(K_2\) is nullhomologous in the exterior of \(K_1\) (\(\operatorname{lk}=0\)). In the actual link exterior the \(K_2\) rims of \(P_2\) and \(F\) both have the genuine zero slope. Place their two boundary curves in distinct parallel lanes of a small physical torus collar of \(K_2\), and make the interiors transverse. The integral oriented intersection \(C=F\cap P_2\) now consists of genuine closed curves; as needed \(P_2\) is restored across its own collar to the actual \(K_2\), without affecting \(C\).

The actual Sato–Levine invariant of this link is
\[
                         s(K_1\cup K_2)=\operatorname{lk}_Q(C,C^+),
\]
where the genuine parallel \(C^+\) may be taken along the normal to \(F\) or to \(P_2\), and all components are counted as one oriented integral cycle. To verify using \(F\), which has both boundary circles rather than just \(K_1\), construct a genuine individual \(K_1\) Seifert surface as follows. Take a small parallel \(P_2^+\) in a genuine normal product neighborhood of \(P_2\), disjoint from \(P_2\). Reverse its orientation for the construction. Join its \(K_2\) boundary to the \(K_2\) boundary of \(F\) by the annular strip between the corresponding two actual longitude lanes. Choose the lane of \(P_2\) just outside this strip on the other side of its parallel, so the actual joining annulus is disjoint from \(P_2\). Product coordinates on that boundary collar give this choice without changing any interior intersections. The two seam orientations are opposite by the chosen orientation of the parallel. The two actual interiors \(F\) and the reverse-oriented \(P_2^+\) may still meet in transverse closed curves away from their joined collar. Resolve these crossings by the oriented local cut-and-join of two transverse oriented surfaces, taking disjoint very small neighborhoods of the crossing circles. These neighborhoods miss \(P_2\), since the crossing circles lie in its fixed disjoint parallel \(P_2^+\); likewise corner smoothing at the annular strip misses \(P_2\). Thus the resulting genuine embedded oriented surface, with only boundary \(K_1\), agrees with the actual \(F\) near \(C\), and its intersection with \(P_2\) is exactly \(C\). The actual local orientations on \(C\) are those inherited from \(F\), and the two actual normals are pointwise linearly independent. Moving between these two normal push-off directions through their positive linear combination gives the same ordinary framing. Hence the push-off described above agrees with the Sato–Levine push-off for this genuine pair of surfaces.

If the oriented resolution produces closed components, discard them as follows, avoiding any claim that tubing preserves the intersection. Each actual closed component \(\Sigma\) separates \(Q\) because \(Q\) is an integral homology sphere. It misses \(K_2\), so select its side \(W\) not containing the connected \(K_2\). The corresponding part \(C_\Sigma=\Sigma\cap P_2\), with its appropriate sign, bounds a genuine integral surface chain \(P_2\cap W\) inside \(P_2\), since \(P_2\) has sole boundary \(K_2\). Choose the normal pushoffs of the cycles with respect to \(P_2\). Then the linking of \(C_\Sigma\) with every pushed component vanishes, by this true bounding chain in \(P_2\). The linking of its pushed copy with every unpushed component also vanishes, using the parallel of that bounding chain disjoint from \(P_2\) and symmetry of linking. Thus discarding \(\Sigma\) leaves the exact total self-linking unchanged. The remaining component with its genuine sole boundary \(K_1\) is a connected individual Seifert surface disjoint from \(K_2\). This completes the asserted Sato–Levine computation using actual surfaces. The use of all intersection components and the signed positive normal convention is the one in Lescop [Proposition 6.1, printed p.993](https://msp.org/agt/2009/9-2/agt-v9-n2-p12-p.pdf#page=15); the Sato–Levine push-off and \(b_1=2\) Lescop identity are also given in Poudel, [§5, pp.7–8, equation (5.1)](https://ms.mcmaster.ca/~ppoudel/Research/Lescop.pdf#page=8).

## 2. Exact matrix sign

Use a basis of \(H_1(F;\mathbb Z)\) split as a complementary even rank block followed by \(a\), and write
\[
 V=\begin{pmatrix}W&p\\p^T&0\end{pmatrix},
 \qquad J=W-W^T,\quad S=(W+W^T)/2 .
\]
The matrix \(J\) is unimodular skew with determinant one. Its sign relative to the chosen orientation of surface intersection is fixed by the Seifert convention and is immaterial in the following two occurrences of \(J^{-1}\). The boundary radical has symmetric cross entries \(p\). For a curve of class \(x\) in the complementary old page block, its algebraic intersection on \(F\) with \(C\) equals, up to the single convention of intersection orientation, its intersection in \(Q\) with the actual \(P_2\), hence \(\operatorname{lk}_Q(x,K_2)\). Since \([K_2]=-a\) and a small push-off of \(x\) can be carried off \(K_2\), that linking is \(-p^Tx\). Therefore the actual class \([C]\) modulo \(a\) is \(\pm J^{-1}p\). A possible multiple of \(a\) does not change \(V([C],[C])\), because \(V(a,a)=0\) and \(p^TJ^{-1}p=0\). The actual framing calculation in §1 gives
\[
                s(K_1\cup K_2)=(J^{-1}p)^T S(J^{-1}p).
\]

On the other hand the displayed determinant is that of the actual block matrix
\[
 \begin{pmatrix}A(z)&zp\\zp^T&0\end{pmatrix},\qquad
 A(z)=\sqrt{1+z^2/4}\,J+zS .
\]
Its determinant is \(-z^2\det A(z)\,p^T A(z)^{-1}p\). Using the formal inverse
\(A(z)^{-1}=J^{-1}-zJ^{-1}S J^{-1}+O(z^2)\) and \(p^TJ^{-1}p=0\), its signed cubic coefficient is
\[
              p^T J^{-1}S J^{-1}p=-(J^{-1}p)^T S(J^{-1}p)=-s(K_1\cup K_2).
\]
For genus zero the old complementary block is empty and both sides are zero by the same computation. Finally the actual two zero fillings have \(H_1(Q_{0,0};\mathbb Z)=\mathbb Z^2\) by the true surgery relations of the algebraically split link in an integral homology sphere. The \(b_1=2\) Lescop formula above gives \(\lambda_L(Q_{0,0})=-s(K_1\cup K_2)\), with torsion factor one. This proves the boxed identity with the literal sign. \(\square\)
