# All four actual correcting rims have trivial Alexander polynomial and preserve Casson separately

For the supplied [evaluated charge-zero corrected standard opposite chart](poincare-r03-the-actual-corrected-standard-opposite-exterior-has-a-compressed-marked-presentation.md), the actual four supported correcting rims \(e_1,f_1,e_2,f_2\) have \(\Delta=1\) in the corresponding closed original at every step of the stated correcting product. Each individual real twist therefore has zero Casson drift. In particular the raw scar-pushed original and the finally corrected original have the same signed Casson invariant. This is an evaluated, based-matrix verification of the [earlier intrinsic correcting-rim theorem](poincare-r03-the-actual-two-page-distance-correction-does-not-change-the-signed-casson-value.md), not a new general invariance claim. It does not compute their common invariant or the Casson value of any other raw near marking.

## 1. The linking form comes from the two old integral lattices

Use the actual surface \(\Sigma=\partial A\) of the [repaired raw chart](poincare-r03-the-actual-raw-standard-opposite-one-cusp-has-five-explicit-relators-and-marked-slope-words.md), and \(L_A,L_B\subset H_1(\Sigma;\mathbb Z)\) the two actual meridian lattices. Its integral homology-sphere condition makes them complementary by Mayer–Vietoris. Let \(P_B\) project onto \(L_B\) along \(L_A\), and let \(\omega\) be the true level intersection pairing. For classes \(u,v\) represented on the actual level, linking the \(A\)-pushed first representative with the second one on the level gives, up to the one global normal-orientation sign,
\[
                         S(u,v)=\omega(P_Bu,v).
\]
Indeed the \(L_A\) part of \(u\) pushed into \(A\) bounds an integral chain inside \(A\), missing the unpushed \(v\). The remaining \(L_B\) part bounds a chain on the \(B\) side. Move its boundary across the true bicollar to the \(A\)-pushoff; the swept collar strip intersects the level \(v\) with exactly the surface intersection number, with a fixed sign. This also proves bilinearity on the actual surface classes. Either choice of normal or convention for transposing the Seifert matrix gives the same normalized Alexander polynomial used below.

On the true page-support subgroup use the five ordered classes \((H_1,X_1,H_2,X_2,d)\). The genuine page arcs and common first-cuff class \(d\) have symplectic blocks on the first four entries and \(d\) is orthogonal to all five, since the four loops miss its real cuff. The five actual raw words give the following abelianized map to the \(x,y\) coordinates in \(A\) and \(a,b,s\) in \(B\), with omitted \(A\)-coordinate \(t\) always zero on these five:
\[
 F=\begin{pmatrix}
 1&0&2&-1&0\\1&1&1&-1&0\\
 1&0&0&1&-1\\-1&0&0&0&1\\0&-1&0&1&0
 \end{pmatrix},\qquad \det F=-1.
\]
The component in \(L_B\) is characterized by the same \(A\)-coordinates and zero \(B\)-coordinates. The actual full marked lattice map is injective by the homology-sphere condition; the displayed minor shows this solution already lies in the five-class span. Solving these exact integral equations, \(P_B\) on these classes is
\[
 \begin{pmatrix}
 1&2&0&-1&0\\0&0&0&0&0\\0&-1&1&0&0\\0&0&0&0&0\\1&2&0&-1&0
 \end{pmatrix}.
\]
Thus the restrictions of \(S\) on the two true handle pairs, up to the indicated normal or paired basis signs, are
\[
                  V_1=\begin{pmatrix}0&1\\0&2\end{pmatrix},
              \qquad
                  V_2=\begin{pmatrix}0&1\\0&0\end{pmatrix}.
\]
The two corresponding handle subsurfaces are the actual once-holed tori cut off by \(e_i\). Each is an honest Seifert page in the closed original, not the collar of an abstract homology generator. These two matrices have \(\det(tV_i-V_i^T)=t\), so normalization gives \(\Delta_{e_i}=1\), by the [normalized Seifert determinant in a rational homology sphere, Poudel §3, physical PDF p. 6](https://ms.mcmaster.ca/~ppoudel/Research/Lescop.pdf#page=6).

## 2. The two other actual rims and every intermediate gluing

The [actual PL action](poincare-r03-the-explicit-actual-page-correction-has-exact-finite-word-actions.md) carries each \(e_i\) and its once-holed side to \(f_i\) and its once-holed side. Its exact table in the local \((h,x,d_i)\) basis gives, in abelianization, \(P_h:(h,x)\mapsto(h,x-d_i)\) and \(P_x:(h,x)\mapsto(h+d_i,x)\); both fix \(d_i\). Thus \(\phi=P_h^2P_xP_h^4\) replaces \((h,x)\) by \((h+d_i,x-6d_i)\). On the old level \(d_i=\pm d\) as a class, by the oriented page boundary, and \(d\in L_A\) since its first bank word is a conjugated true commutator. Both \(S(d,v)\) and \(S(v,d)\) vanish for page classes \(v\): \(P_Bd=0\), and \(\omega(P_Bv,d)=\omega(v,d)=0\) because \(L_A\) is isotropic and the page classes miss the cuff. Hence the Seifert matrices for the actual \(f_i\)-pages are the same as for the corresponding actual \(e_i\)-pages. In particular \(\Delta_{f_i}=1\).

Each supported twist about \(e_i\) or \(f_i\) is separating on the old level and keeps both marked meridian lattices exactly fixed, even when inspected mid-product. All intermediate manifolds are therefore integral homology spheres and have the same genuine linking calculation for the four fixed curves. The level framing of each rim is its preferred longitude framing, because the actual once-holed side is its Seifert surface on the level. The [level twist/surgery identification, Brock–Dunfield proof of Lemma 2.4, physical PDF p. 8](https://msp.org/gt/2015/19-1/gt-v19-n1-p12-s.pdf#page=8) implements each \(m\)-th twist by actual reciprocal surgery \(1/(\pm m)\) with that framing. Either convention gives zero change by the [Casson reciprocal surgery formula, Meilhan §2.1, Theorem 2.1, physical PDF p. 3](https://msp.org/agt/2008/8-2/agt-v8-n2-p05-s.pdf#page=3), since each normalized Alexander polynomial is \(1\). This includes each signed factor in each of the two actual 72-fold motions, with no subgroup recognition from Alexander data.