# Actual odd order-five equivariant families have nonzero Casson drift and distinct closed daughters

Fix the genuine \(P_5\) and literal odd action \(r=T_Ej\). For every odd positive allowed opposite charge \(n\equiv2,3\pmod5\), one can choose the actual invariant separating curve in the [both-injected equivariant family](poincare-r03-every-odd-allowed-order-five-charge-has-infinitely-many-actual-equivariant-both-injected-caps.md) so its true twisting parameter has nonzero linear Casson drift. This works starting with **any supplied genuine equivariant integral-homology-sphere cap** for that literal action, retaining its whole meridian lattice and hence its actual opposite charge. Eventually the original groups are infinite, and on one infinite tail the original closed manifolds are pairwise nonhomeomorphic **even without the embedded parent marking and even allowing orientation reversal**. Both prescribed injections and the same actual extending involution continue to hold. This is not a simply connected construction.

## 1. Compute the genus-one Seifert determinant in the actual cap arm coordinates

Let \(Y_0=P_5\cup H\) be a genuine equivariant initial integral homology sphere, with its true common boundary \(\Sigma\). The fixed-set count and Pantaleoni–Piergallini model in [the actual two-injection construction, §2](poincare-r03-every-odd-allowed-order-five-charge-has-infinitely-many-actual-equivariant-both-injected-caps.md#2-make-the-true-four-holed-interface-inject-while-keeping-the-action) give the actual invariant separating meridian \(\delta\) of \(H\), whose two solid-torus arms are exchanged. On the first once-holed torus side of its rim choose a true meridian \(d_0\) and a true once-crossing longitude \(\ell_0\), with surface intersection \(\omega(d_0,\ell_0)=1\). Choose the other pair \(d_1,\ell_1\) by the actual \(r\)-image, including orientations. These are a symplectic basis of \(\Sigma\), with \(\omega((D,L),(D',L'))=D\cdot L'-L\cdot D'\) for column coordinates in the order \((d_0,d_1,\ell_0,\ell_1)\). In particular they mark the **actual** cap kernel \(L_H=\{(D,0)\}\), and \(r_*\) swaps the two coordinates in both columns.

The genuine Mayer–Vietoris sequence of the integral homology sphere \(Y_0\) identifies the whole surface lattice with \(H_1(P_5;\mathbb Z)\oplus H_1(H;\mathbb Z)\). Thus the true \(P_5\)-side kernel \(L_P\) is an integral complement to \(L_H\), of the form \(\{(S L,L)\}\) for an integral two by two matrix \(S\). That kernel is isotropic: two classes bounding integral chains on the same oriented side have boundary algebraic intersection zero, equivalently by relative duality and the boundary pairing. It follows that \(S\) is symmetric. It commutes with the swap because the exact \(r\) preserves the actual parent. Write
\[
                         S=\begin{pmatrix}a&b\\b&a\end{pmatrix}.
\]

Push the second level cycle slightly into \(H\), using its true boundary collar. The linking form between a level cycle \((D,L)\) and this push of a second one \((D',L')\) is, up to the common sign for the orientation of the level collar,
\[
                     Q((D,L),(D',L'))=(D-S L)\cdot L'.
\]
Indeed subtract \((S L,L)\) from the first cycle in level homology: a representative of the subtracted kernel class bounds an integral chain in \(P_5\) and has zero linking with the second push in the interior of \(H\). Linking only depends on the two level classes since their original and pushed representatives lie on disjoint parallel levels. The remaining class is the indicated combination of the actual meridian rims \(d_i\). Bound them by their genuine disks, with product collars near the boundary; their intersections with the pushed second cycle are the corresponding algebraic level intersections with the common collar sign. This proves the formula without treating \(P_5\) as a handlebody.

Use the actual branch-joining curve \(\gamma\) of that construction, oriented to have longitudinal coordinates \(u=(1,-1)^{\mathsf T}\): it travels positively once around its first arm and negatively once around the other. Since actual \(r\) reverses it, its meridian coordinates have the form \(s u\) for some integer \(s\). Use exponent sign \(m\) for the genuine twist about \(\gamma\) with homology formula \(x\mapsto x+m\omega(x,\gamma)\gamma\); switching the right-twist convention only replaces \(m\) by \(-m\). The actual once-holed torus bounded by \(T_\gamma^m(\delta)\), obtained as the twist of the original first side, has basis
\[
                  x=d_0+m\gamma,\qquad y=\ell_0-ms\gamma .
\]
Write \(v=(1,0)^{\mathsf T}\) and \(A=s-a+b\), so \(S u=(a-b)u\). The longitude columns of \(x,y\) are \(mu,v-msu\), of determinant \(m\). The two adjusted meridian columns \(D-SL\) are \(v+mA u\) and \(-Sv-msA u\); their determinant is
\[
                 -b+mA(s-a-b)=-b+m\big((s-a)^2-b^2\big).
\]
Therefore the **signed** determinant of the actual genus-one Seifert matrix, with the chosen twist sign \(m\), is
\[
                  \det Q=m\left[-b+m\big((s-a)^2-b^2\big)\right].
\]
Changing the simultaneous sign of the pairing or using its transpose does not change this determinant.

## 2. Take a genuine annular escape direction with nonzero coefficient

Use \(m=1\) in the indicated convention. In the actual cap set \(M=T_{d_0}T_{d_1}\), the same-sign product of true arm disk twists. It extends over \(H\), preserves \(\delta\) and commutes with \(r\) as a boundary class. In particular
\[
                    M^jT_\gamma(\delta)=T_{M^j\gamma}(\delta)
\]
as actual curve classes. The transported branch-joining curve \(M^j\gamma\) has longitudinal vector \(u\) as before and meridian vector \((s\pm j)u\), by the two physical meridian transvections, with one common sign from the twist convention. The old \(a,b\) are fixed: here we move the curve on the fixed boundary and evaluate in the **same** \(Y_0\), not a re-marked parent. The displayed determinant is a nonzero quadratic in \(j\), with leading coefficient one.

For \(m=1\), the original \(T_\gamma(\delta)\) was separating and diskbusting by the explicit arm-word calculation in the two-injection proof. It meets both \(d_i\), and at least one \(d_i\) meets the real \(e_0\): the actual \(e_0\)-class is nonzero in cap homology at every allowed charge. Thus the same-sign multitwist inequality in [Farb–Margalit, Proposition 3.4, physical p. 88](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=88) makes \(M^jT_\gamma(\delta)\) meet \(e_0\) for all sufficiently large \(j>0\). Choose one such \(j\) with its displayed determinant \(D_*\ne0\), and call this genuine separating curve \(\alpha\). It remains diskbusting by the cap extension of \(M\), and invariant under \(r\). The preceding two-injection construction now applies with this actual \(\alpha\): use \(Y_N\) defined by re-marking only the cap by \(T_\alpha^N\), preserving the exact parent and its boundary action. All outputs are homology spheres at the original charge, and both real injections hold for all sufficiently large \(|N|\), by the fixed annular hole and complete disk-projection escape. This is the same geometric construction, now with a specified nonzero determinant.

The actual regluing across \(\alpha\) is \(1/(\epsilon N)\) surgery on the actual copy of \(\alpha\) in \(Y_0\) for one orientation sign \(\epsilon=\pm1\) and with its preferred longitude. For the local coefficient, use the genuine \(S^1\times[-1,1]_x\times[-1,1]_z\) collar block of the curve, where the level is \(z=0\) and the gluing rotates the \(S^1\)-coordinate by \(2\pi N\rho(x)\) on this cut, with \(\rho=0,1\) near the two ends. The reglued block is again a solid torus by undoing this coordinate rotation on one half. Following a meridian of that block in the unchanged outside boundary marking picks up exactly \(N\) turns around the actual longitude on that half and none on the other, giving the slope \(\mu+\epsilon N\lambda\). This comparison is local and does not require two handlebody pieces. The level longitude is preferred since \(\alpha\) bounds the actual once-holed level side used as its Seifert surface; pushing along the level gives zero linking with that surface boundary.

For a genus-one Seifert matrix \(V\), the normalized Alexander polynomial is
\[
           \det(t^{1/2}V-t^{-1/2}V^{\mathsf T})
                  =1+\det(V)(t+t^{-1}-2).
\]
The matrix formula applies in this actual integral homology sphere: cutting the knot exterior over its true surface and making the infinite cyclic cover gives the two inclusion maps presented by \(V,V^{\mathsf T}\) in the linking-dual basis, by duality in the homology sphere and Mayer–Vietoris. The displayed simplification uses the unimodular skew intersection matrix of the true genus-one surface, so the normalization at \(t=1\) is \(+1\) and \(\Delta_\alpha''(1)/2=D_*\). Apply the [Casson knot surgery formula and orientation identity, as stated in Meilhan, Theorem 2.1, physical p. 2](https://www.kurims.kyoto-u.ac.jp/preprint/file/RIMS1515.pdf#page=2) to obtain exactly
\[
                      \lambda_C(Y_N)=\lambda_C(Y_0)+\epsilon N D_* .
\]
On a sufficiently late positive tail the absolute values are strictly monotone, so the underlying closed manifolds are pairwise nonhomeomorphic even if orientation may reverse. The [finite-IHS absolute Casson bound](poincare-r03-the-actual-finite-group-of-an-integral-homology-sphere-bounds-its-absolute-casson-invariant-by-one.md) makes their original groups infinite for all sufficiently large \(|N|\). Neither assertion follows merely from distinct marked disk sets. No converse or forced choice of an equivariant cap in a general simply connected chart is asserted.
