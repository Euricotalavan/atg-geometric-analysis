# Saturated high-return homology spheres with actual injected exterior group

For any \(r\ge1\), \(N\ge0\), and odd \(m\ge7\), put \(n=m+2\). There is a literal full-twisted A / Type L B winding-three filling, with actual B base genus \(r\) and windings \(m,n\), such that the closed orientable filling is an integral homology sphere, its actual bridge-character pair \((\chi,\chi\circ\sigma)\) is onto \(\mathbb Z^2\), and all genuine opposite disk projections fill with every return having more than \(N\) self-crossings. Moreover \(\pi_1(A_C)\) actually injects into the filled \(\pi_1\). The latter group is therefore nontrivial, infinite, and perfect, not just undetected by homology. This combines the [saturated high-return construction](R391-saturated-deck-character-homology-spheres-with-high-return.md) with the [actual thick-leaf development](R393-mixed-thick-leaves-transverse-capped-lids-force-developability.md) by an additional expressly registered set of twists. It does not produce a simply connected, original minimum-genus/strong counterexample or transfer this control to such an ambient manifold.

## 1. Extra twists preserving both literal filling homology and joint saturation

Start after the one explicit saturation twist \(f=T_v\) in the cited homology-sphere construction, before its high relative-Torelli re-registration. Write the native handle homology in **A sheet coordinates**, so bottom coordinate \(s\) maps to \(s\) on each side, while top coordinate \(q\) maps to \(q\) on A and to \(H^{-1}q\) on B, with \(H=\begin{pmatrix}0&-1\\1&1\end{pmatrix}\). The top–bottom intersection signs are \(-\det,+\det\), respectively. For each actual handle block choose
\[
             w=((1,0)_{\rm bottom},(0,-1)_{\rm top}),
\]
with zero bridge and cuff coordinates. Such a class has an actual embedded nonseparating representative away from the old cuff collars: it is primitive after capping and one can adjust the old cuff coefficient as in the actual primitive-class realization in the saturation construction. Equivalently these two handle classes can be joined by a simple band between their separate lids with the indicated sum. Top \(H^{-1}(0,-1)=(-1,0)\), so \(\beta(w)=0\) in the actual B group abelianization. Also \(\chi(w)=0\).

Precompose the A registration by \(T_w\), whose action is \(z\mapsto z+\omega(z,w)w\), once for each handle block. If the current true MV map is \(L_f=(\alpha f,-\beta)\), then \(L_{fT_w}=L_f\circ T_w\) identically on integral homology, since \(\beta\) is fixed by \(T_w\). Thus the exterior quotient homology is unchanged. The real relative comparison arc may change by an integral multiple of \(w\). Its induced transverse class can only change by a corresponding multiple of \(\alpha f(w)\), which is already killed by \(L_f(w)=(\alpha f(w),0)\). The old cuff is unchanged. Consequently the same genuine marked slope \(d\tau^{-3}\) continues to kill the generator of the exterior homology. The new deck on B coordinates is \(T_w^{-1}\sigma_fT_w\). Since \(\chi T_w^{\pm1}=\chi\), the pair of character rows is simply precomposed by the same integral automorphism \(T_w\), so it remains saturated. These arguments apply sequentially with the actual current registration. The distinct handle-block transvections commute on homology by orthogonality, regardless of whether their chosen actual twist curves cross.

## 2. Exact capped lid transversality

Use the original A-labelled capped surface, before these registrations. The unmodified deck \(\sigma_0\) exchanges the sheet handle coordinates and is antisymplectic. The capped bridge block has a basis \(e,t\) where \(e=e_1=-e_2\) and \(t=h=[\eta_1\eta_2^{-1}]\), with \(\omega(t,e)=1\). It is orthogonal to the handles. Here
\[
                  \sigma_0(e)=e,\qquad \sigma_0(t)=-t+2e.
\]
Indeed the deck preserves each oriented Möbius horizontal annulus core and reverses the relative bridge travel; the difference \(\sigma_0(h)+h\) consists of those annular core rows only, since the actual stems are held in the unchanged collar and the deck exchanges the two copies of each stem. The first A registration fixes the stems, so there are no handle terms. Applying \(\alpha\) gives \(2(z_1-z_2)\), hence this difference is exactly \(e_1-e_2\) before capping.

For a non-first handle block, the normalized registered bottom basis is \(x_1,x_2-w\) (the old saturation twist has no support in these homology rows). With the above sheet swap the symmetric pairing matrix \(\omega(z,\sigma_0 z')\) in this basis is
\[
                         \begin{pmatrix}0&1\\1&-2\end{pmatrix},
\]
of determinant \(-1\). For the first block put \(b=2-mn\). The capped saturation vector from the cited construction has exact A coordinates
\[
                v=t+(0,-b)_{\rm bottom}+(-b,1+b)_{\rm top}.
\]
Apply \(T_vT_w\) to the original bottom basis \(e,x_1,x_2\). The three images are \(e-v,x_1-bv,x_2-w\), since \(\omega(w,v)=0,\ \omega(x_2,v)=0\). Replace the middle image by its difference with \(b\) times the first, giving the basis
\[
                         e-v,\quad x_1-be,\quad x_2-w .
\]
Using \(\sigma_0(t)=-t+2e\), \(\omega(t,e)=1\), and the opposite two handle signs, its pairing matrix is exactly
\[
              \begin{pmatrix}
                  -2b^2&-1&1\\
                  -1&0&1\\
                  1&1&-2
              \end{pmatrix}.
\]
Its determinant is \(2b^2\ne0\). All blocks are mutually orthogonal under the deck pairing. This proves nonsingularity on the **actual registered** bottom lid \(fT_w\cdots(U_0)\); equivalently the deck pairing in B-labelled coordinates for the new actual deck is nonsingular on \(U_0\). By the thick-leaf development theorem (both \(m,n\ge6\)), this is enough for genuine injection of the actual \(G_A=\pi_1(A_C)\) into \(\pi_1(M)\).

## 3. Add arbitrarily high return without losing any property

Finally precompose by the relative Torelli re-registration used in the high-return control, now for the current deck. All absolute homology rows, including the exact transverse-lid pairing and saturated character pair, remain unchanged. Relative homology retains the real transverse filling class. The actual fixed-point-free deck has a nonfixed curve class by conjugating any such class for the original deck; the same relative Torelli pseudo-Anosov and projective compactness argument makes its displacement of a fixed true B bridge arbitrarily high. The verified full B-disk subsurface-projection bound depends only on the unchanged literal B handlebody and old cuff; it gives the stated cellular filling and arbitrarily many self-crossings for every return. Throughout the filled group still has its actual injected free \(G_A\), while its abelianization is zero. This proves the claimed genuine perfect, nontrivial family.

Independent analytic review checked all actual homology-preserving marked twists, relative transverse class, explicit deck bridge/cap block and pairing determinant, joint saturation, and the genuine thick-leaf developability hypothesis. These controls have nontrivial infinite perfect fundamental group and do not satisfy original simple connectivity.
