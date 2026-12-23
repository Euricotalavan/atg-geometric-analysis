# The actual primitive Seifert cap has a signed cone twist from level homology

Keep an actual genus-two exact-distance-three path \(a,c_1,c_2,b\) and its genuine marked handlebody \(X_A\) from [the two pared pieces](poincare-r03-the-actual-distance-three-four-holed-cut-has-two-marked-pared-handlebodies.md). Suppose its opposite core \(z_A\) is primitive. Use the original level orientation, and complete the actual classes of \(a,c_1\) to the integral symplectic basis \((a,c_1,u,v)\) with \(a\cdot u=c_1\cdot v=+1\) and all other named pairs zero. Orient \(c_2\) so that its original coordinate expression is
\[
           [c_2]=\rho[a]+\sigma[c_1]+k u,\qquad k=a\cdot c_2>0.
\]
In particular \(k\ge2\). The genuine solid torus \(S_A=X_A[z_A]\) is one of the two actual solid tori of the \(D^2(n_A,k)\) description of the original handle addition \(A[c_2]\). Its fibre slope is the actual surviving \(x_A\)-curve, oriented as \(c_1\). Orient its core generator so that this fibre winds \(+k\), use the positive meridian \(\mu'\) and any equally oriented longitude \(\lambda'\) on \(\partial S_A\), and write this actual marked slope as
\[
             x_A=P\mu'+k\lambda'.
\]
Then
\[
                          P\equiv \rho\,\sigma^{-2}\pmod{k}.
\]
Both \(\rho\) and \(\sigma\) are units modulo \(k\). This computes the marked meridian-coordinate residue on the second solid torus of that actual Seifert construction. It is not an unmarked classification of the Seifert piece, nor a criterion forcing any original primitive repair.

## 1. Move the precise old coordinates to the real attaching boundary

Before capping \(z_A\), shave the genuine opposite product \(J_B\times I\) from \(X_A\), carrying its cuff \(z_A\) to the original \(c_2\)-rim. The marked surface \(\partial X_A\) is then the original \(\Sigma\) outside \(J_A\), together with the two old vertical wall collars and the true annulus \(L_A\times\{0\}\) at the negative level. There is an orientation-preserving identification of this closed boundary with \(\Sigma\): keep the complement of \(J_A\) and replace its old annulus by the latter annulus with the two product collars. The boundary attachments match the two old rim circles separately; on the common positive subsurface the orientations already agree. Any remaining parametrization choice is an annulus marking, not a change of the two held curves. In this identification the original \(a\) is still the actual co-core rim; the original \(c_1\) is the oriented core \(x_A\) of the replacement annulus, and \(c_2\) is the actual \(z_A\). This explains which actual level intersection form is used to compute on the attachment boundary.

In genuine \(H_1(X_A)\), use \((x_A,y_A)\) given by the initial solid-torus core and the added \(a\)-handle. The \(y_A\)-coefficient of any boundary class is its intersection with the actual oriented co-core rim \(a\), with \(y_A\) oriented to realize the positive dual hit. The class \(a\) dies, \(c_1\) goes to \(x_A\), and the actual \(u\)-representative maps to \(\lambda x_A+y_A\) for some integer \(\lambda\), as in [the original level homology calculation](poincare-r03-coherent-opposite-cusp-primitivity-is-a-congruence-in-the-original-level-homology.md). One may choose such a representative by the actual disjoint dual construction on the two cut collars. Thus \(z_A\) has actual homology vector \((m,k)\) with \(m=\sigma+k\lambda\). Since \(z_A\) is primitive, \(\gcd(m,k)=1\), so \(\sigma\) is a unit modulo \(k\). The real \(c_1\)-cut cap sends \(c_2\) to the primitive slope with coordinates \((\rho,k)\) in the physical \(a,u\) marking, so \(\rho\) is also a unit. Primitivity forces \(k\ge2\) by the actual cap theorem cited above. These statements fix the two divisibility guards independently.

## 2. The signed determinant on the actual surviving torus

The actual boundary of the 2-handle attachment \(S_A\) is the surface obtained by cutting on \(z_A\) and capping its two true disk rims. Its integral first homology, with its actual intersection pairing, is \(z_A^\perp/\mathbb Z z_A\): a curve disjoint from the rim caps with unchanged intersection and the two old boundary circles give the one killed rim class. The curve \(x_A=c_1\) is essential there because it has nonzero image in the first homology of \(S_A\). Choose a genuine dual curve to \(x_A\) on this actual torus with signed intersection \(x_A\cdot w=+1\), avoiding the two physical cap disks. As a class of the original closed boundary before attachment it has a lift of the form
\[
               w=\alpha[a]+\beta[c_1]+\gamma u+v .
\]
This last coefficient is \(+1\) by the actual pairing with the oriented \(c_1\). Because its true representative misses the 2-handle rim, its pairing with \(c_2=z_A\) is zero, giving
\[
             0=\rho\gamma+\sigma-k\alpha,\qquad
             \gamma\equiv-\sigma\rho^{-1}\pmod{k}.
\]
In the actual group abelianization of the solid torus \(S_A\), the winding map is
\[
             H_1(X_A)/\langle(m,k)\rangle\longrightarrow\mathbb Z,
                  \qquad (x,y)\longmapsto kx-my .
\]
It is surjective since \(\gcd(m,k)=1\), and oriented as specified because \(x_A\) has winding \(+k\). The actual \(y_A\)-charge of \(w\) before capping is \(\gamma\), even though its \(v\)-coefficient is \(1\): the co-core pairing with \(a\) kills that \(v\)-term. Its \(x_A\)-charge, which may involve the \(v\)-term or the choice of annular parametrization, is multiplied by \(k\) in the winding map. Consequently the signed winding \(l\) of the same actual \(w\) on the capped solid torus satisfies
\[
                    l\equiv -m\gamma\equiv\sigma^2\rho^{-1}\pmod{k}.
\]

Write \(w=Q\mu'+l\lambda'\) in the actual solid-torus boundary basis. The positive determinant \(x_A\cdot w=+1\) gives \(Pl-kQ=1\); reducing modulo \(k\) and inverting \(l\) proves the formula. Changing the longitude by a meridian multiple changes \(P\) by a multiple of \(k\). If the two old oriented classes \(a,c_1\) are held fixed, changing the integral symplectic completion changes \(u\) by a linear combination of those two classes, so does not change \(\rho,\sigma\bmod k\). Changing the identification of the replacement annulus while keeping its two physical rims only changes the transverse marking by a twist about \(c_1\); its effect on the winding of \(w\) is a multiple of \(k\). Thus the formula retains the required actual meridian mark even when a reference longitude or dual is changed. The opposite bank has the corresponding formula with its own outward tube and level orientation, not with an implicit reuse of the \(A\)-side sign.
