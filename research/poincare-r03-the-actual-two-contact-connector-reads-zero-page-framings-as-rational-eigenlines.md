# The actual two-contact connector reads zero page framings as rational eigenlines

Keep the actual genus-three first-middle chart with its genuine opposite nonzero two-contact pants connector and its actual near product \(U=T^2\times I\), in an original integral homology sphere. Use the real upper torus matrices \(B_1,B_2,\varphi\) of [the actual connector Alexander calculation](poincare-r03-the-actual-two-contact-pants-connector-reads-the-first-middle-alexander-coefficient-from-its-lower-fibre.md). Let the lower fibre charge \(a\ne0\), put \(C=B_1-B_2\varphi\), \(\epsilon=\det C=\pm1\), and let \(A=a/\epsilon\) be the signed normalized Alexander coefficient of the actual first middle. On the actual \(T_2\)-page define
\[
                          K=\varphi B_1^{-1}B_2\in SL_2(\mathbb Q).
\]
Let \(\delta\) be any old simple interior page curve whose image on the genuine capped \(T_2\) is a nonzero primitive slope \(v\). Then the actual original surface framing of \(\delta\) is zero **if and only if** its actual slope line is a rational eigenline of \(K\).

Consequently an essential capped slope with zero original framing exists exactly when \(1-4A\) is a rational square, equivalently \(A=-k(k+1)\) for an integer \(k\ge1\). In that case there are precisely two such actual capped slopes, and each gives genuine old representatives with zero surface framing. Equivalently the nonconstant normalized Alexander polynomial splits over \(\mathbb Q\) after multiplying by a Laurent unit. This is a criterion for old curves whose capped classes are **essential on the actual port**, not for cap-silent separating curves. No forced eigenline in an arbitrary Heegaard chart is asserted.

## 1. Read the signed old framing from the actual upper twist

Choose the actual second port \(T_2\), its marked source coordinates \((p,q_2)\), and let
\[
                            J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}
\]
be its induced oriented intersection pairing in those coordinates. Orient \(v\) in either direction. Use the direction of the actual old level twist exponent \(m\) so that, after comparing the transported opposite-marked bank back with the original, the capped action on that true target torus is
\[
                    L_m=I+m\,v(v^{\mathsf T}J),\qquad \varphi_m=L_m\varphi.
\]
This is just the signed Dehn transvection in the genuine torus. The sign of the old twist parameter can always be selected once so that this convention holds: only \(T_2\) is moved, and comparing an actual moved capped \(a\)-attachment back uses \(g_m^{-1}jg_m\) when \(j(a)=c_2\), giving its actual inverse page action through \(g_m^{-1}j\). This is exactly the comparison in [the marked upper-shear family](poincare-r03-one-actual-longitude-connector-twist-line-gives-infinitely-many-distinct-originals-and-distinct-zero-surgeries.md#1-make-one-actual-upper-fibre-twist-while-staying-in-exact-distance-three), with any actual primitive second-page curve rather than just the fibre. Thus the same near collars and lower \(N\)-piece are used, no extra basis change at the bottom. The case below does not require the intermediate original twists to remain integral homology spheres or exact-distance-three splittings.

The genuine first-middle zero surgery after this marking is obtained by the same product-port gluing; the square vertex homology matrix at \(t=1\) is therefore
\[
              C_m=B_1-B_2L_m\varphi
                    =C-m\,B_2v(v^{\mathsf T}J\varphi).
\]
The rank-one determinant identity gives the **signed** equality
\[
              \det C_m=\epsilon\bigl(1-m\,v^{\mathsf T}J\varphi C^{-1}B_2v\bigr).
\]
The true zeroth homology contribution is the one free cycle of this very two-port gluing, so \(H_1(Q_m;\mathbb Z)\cong\mathbb Z\oplus\operatorname{coker}C_m\), where \(Q_m\) is the real first-middle surface surgery. That surgery is preferred zero: \(c_1\) still bounds a genuine oriented spanning surface on the fixed near bank, so the preferred longitude is the actual level longitude in each original marking. In the actual original exterior of that nullhomologous \(c_1\), the meridian class splits off by intersection with the genuine spanning page, and the preferred longitude bounds the same page. Consequently \(H_1(Q_m)\cong\mathbb Z\oplus H_1(M_m)\), where \(M_m\) is the original manifold with its page twist, even if \(H_1(M_m)\) is infinite.

On the other hand this actual single old level twist is a \(1/(\eta m)\) surgery on that very \(\delta\) in the original integral homology sphere \(M_0\), where \(\eta=\pm1\) is fixed by the normal/framing convention for the marked twist, as in [Brock–Dunfield, Lemma 2.4 proof, physical PDF p. 8](https://msp.org/gt/2015/19-1/gt-v19-n1-p12-p.pdf#page=8). If the actual old framing is \(f\), its slope is \((1+\eta m f)\mu_\delta+\eta m\lambda_\delta\) in the genuine preferred basis. Thus its first homology order is \(|1+\eta m f|\), with zero denoting the infinite case. Comparing with \(|\det C_m|\) for every integer \(m\) gives
\[
                   \eta f=-\,v^{\mathsf T}J\varphi C^{-1}B_2v .
\]
Indeed squaring the two absolute-value identities gives the same linear coefficient since the normalized constant term is one. This retains the fixed convention sign explicitly, and the vanishing criterion has no sign ambiguity. Both quadratic expressions are unchanged by \(v\mapsto-v\); corresponding oriented torus re-markings simply express the same genuine transvection and pairing in another basis.

## 2. Rational eigenlines and the normalized Alexander polynomial

Both \(B_1,B_2\) are invertible over \(\mathbb Q\) because \(a\ne0\). Their genuine determinants are \(a,-a\); also \(\det\varphi=-1\). Hence \(K\) has determinant one, and
\[
            \varphi C^{-1}B_2=K(I-K)^{-1},\qquad
            \epsilon=a\det(I-K)=a(2-\operatorname{tr}K).
\]
The inverse \(I-K\) exists since \(\epsilon\ne0\). The equality \(\varphi C^{-1}B_2=K(I-K)^{-1}\) follows by factoring \(C=B_1(I-B_1^{-1}B_2\varphi)\) and conjugating through \(\varphi\). The projectively relevant map \(K(I-K)^{-1}\) has precisely the same rational eigenlines as \(K\): if its eigenvalue on a nonzero vector is \(z\), then \(zv=(1+z)Kv\) and \(z=-1\) is impossible; the reverse implication is immediate for an eigenvalue of \(K\) different from one. The vanishing of \(v^{\mathsf T}J\varphi C^{-1}B_2v\) is exactly that these two vectors be collinear over \(\mathbb Q\). This proves the intrinsic slope criterion.

Because \(\operatorname{tr}K=2-1/A\), the discriminant is
\[
                       (\operatorname{tr}K)^2-4=\frac{1-4A}{A^2}.
\]
It is not zero for a nonzero integer \(A\). Thus rational eigenlines exist exactly when \(1-4A\) is a rational square, necessarily the square of an odd integer since it is integral and congruent to one modulo four. This amounts to \(A=-k(k+1)\), with \(k\ge1\) because \(A\ne0\). The two distinct rational eigenlines each admit exactly one unoriented primitive integral torus slope, which has genuine interior representatives avoiding the two actual capped disks, by a collar shrink and isotopy off their centres. Every old representative with that capped class gives the same zero flag by the signed calculation, without assuming a relative isotopy across the original caps. The discriminant of the polynomial \(t(1+A(t+t^{-1}-2))=A t^2+(1-2A)t+A\) is exactly \(1-4A\), giving the stated equivalent Alexander formulation. This classifies actual essential page slopes for the supplied product connector, not arbitrary level curves or arbitrary old gluing diagrams.
