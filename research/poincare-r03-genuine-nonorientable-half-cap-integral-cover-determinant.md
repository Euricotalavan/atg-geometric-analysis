# Integral two-cover determinant for a genuine nonorientable spanning surface

Let \(J\) be a knot in an oriented integral homology sphere \(Y\). Write \(E=Y\setminus\operatorname{int}N(J)\), with its actual meridian and zero longitude \((\lambda,\ell)\). Suppose \(F\) is a genuine connected nonorientable spanning surface with one boundary and crosscap number \(h\ge1\), and that its actual normal-rim framing is
\[
                       \sigma=\ell+2m\lambda,\qquad m\ne0 .
\]
The actual \(\sigma\) filling splits into the orientation-twisted interval bundle \(W^\ast\) over the closed crosscap-\(h\) surface and an actual opposite half-cap \(X\), along the true orientation double \(\Sigma\) of genus \(h-1\). Let \(g\) be the divisibility of the real attaching curve of \(X\) in the integral first homology of the outside before its half-handle. Then \(g>0,\ g\mid |m|\), and
\[
 H_1(X;\mathbb Z)=\mathbb Z^{h-1}\oplus\mathbb Z/g,\qquad H_2(X;\mathbb Z)=0.
\]
For the true boundary lattice \(L=H_1(\Sigma;\mathbb Z)\), \(K=\ker(L\to H_1(X;\mathbb Z))\), and the actual orientation-double deck map \(\tau\), put \(B(k,l)=\omega(k,\tau l)\), where \(\omega\) is the surface intersection form. This is an integral symmetric form with even diagonal, on the **actual**, possibly nonsaturated lattice \(K\), and
\[
                         g^2|\det B|=|m\,\Delta_E(-1)|.
\tag{1}
\]
In particular, even \(h\) forces even \(m\). No group injection or conclusion about any other filling is made. For the marked \(N2\) case \(h=3,\ |m|=1\), see the stronger [actual primitive-half-cap and cover statement](poincare-r03-native-N2-actual-crosscap-half-cap-and-primitive-complement.md), §§1–3.

## 1. The real cap and its outside torsion

Take \(W\) the actual interval-bundle neighborhood of \(F\) and \(N=\overline{Y\setminus W}\). Its boundary is connected (the orientation double of \(F\) joined by the vertical rim annulus), so the outside is connected. Take the old \(J\) tube in this vertical rim. Each of the two genuine interface annular rims on the old torus has slope \(\sigma\): a width ray along \(F\) rotates through a constant quarter turn to the vertical interval ray in that tube, leaving the framing unchanged. In the \(\sigma\) solid torus split along the two real meridian disks over those rim annuli, obtaining two half-handles \(D^2\times I\). One extends the interval bundle over the cap disk; the other attaches to \(N\) along the actual outside parallel \(J^+\) of the vertical rim. Its outside is exactly \(X=N[J^+]\). This is the physical half-cap, not an identification by its presentation.

The integral linking identification \(H_1(N)\cong H_2(Y,N)\cong H_2(W,\partial W)\cong H^1(W)\) comes from the actual IHS pair. It pairs an exterior class with the cycles inside \(W\) by the ordinary linking number. Now \(H_1(W)=\mathbb Z^h\), and \([J]_W=2a\) for a primitive vector \(a\), because the true boundary word of \(F\) is the product of \(h\) crosscap squares. The functional specified by the actual exterior parallel \(J^+\) evaluates on \(a\) as \(m\) up to coherent sign: its linking with \(J\) is \(2m\) up to that sign, by the stated physical slope. Thus its coordinate gcd \(g\) in the dual free lattice is positive and divides \(|m|\). The one actual 2-handle kills this class and gives the displayed \(H_1(X)\). The Euler characteristic of a compact oriented 3-manifold with sole boundary \(\Sigma\) is \(\chi(\Sigma)/2=2-h\); together with this \(H_1\) and connectivity this gives \(b_2(X)=0\), and \(H_2(X)\) is torsion-free by Poincaré–Lefschetz duality and the universal coefficient theorem. No saturation of \(\ker(H_1\Sigma\to H_1X)\) has been used.

## 2. Two exact computations of the actual cover

The mod-two character of \(E(\sigma)\) is the reduction of the old \(\lambda\)-evaluation; its \(H_1\) is \(\mathbb Z/(2m)\). On \(W^\ast\) it is the orientation character of the capped \(F\). To see this before capping, push a loop in \(F\) off its band/rim singularities: its mod-two linking with \(J\) is its self-intersection with the spanning surface, counted by transitions of a local normal line, hence its evaluation under \(w_1(F)\). This continues over the cap disk. The character is zero on \(N\), since loops there miss \(F\), and therefore on \(X\) after the indicated handle attachment. Consequently the genuine two-sheeted cover is two copies of \(X\) joined by the product of the true \(\Sigma\) with an interval; the two end identifications differ by \(\tau\).

Independently, the cover restricted to \(E\) is the connected cyclic two-cover \(E_2\). Its knot-torus lift is connected, with actual basis \((\widetilde\lambda,\widetilde\ell)=(\lambda^2,\ell)\), in multiplicative notation for the first loop. If \(A=H_1(E_\infty;\mathbb Z)\) is the integral Alexander module, the cyclic-cover chain sequence gives
\[
 H_1(E_2;\mathbb Z)=\mathbb Z[\widetilde\lambda]\oplus A/(t^2-1)A.
\]
The free splitting is literal: the lifted orbit of the meridian traverses two covering units and maps to \(1\) under the connecting map for \(t^2-1\). The same sequence at \(t-1\), using \(H_2(E)=0\) and the meridian generator of \(H_1(E)\), makes \(t-1\) an automorphism on \(A\). Thus the second summand is \(A/(t+1)A\), of finite order \(|\Delta_E(-1)|\) by the ordinary integral Seifert-matrix presentation (the normalized Alexander polynomial is \(1\) mod \(2\) at \(t=-1\)). The true \(\widetilde\ell\) bounds a lift of an ordinary Seifert surface: the page group has zero linking evaluation because a normal push misses that surface, so the whole surface lifts. The connected lift of the filling solid torus attaches along \(m\widetilde\lambda+\widetilde\ell\), with a primitive slope since the coefficient of \(\widetilde\ell\) is \(1\). Its attachment kills exactly \(m[\widetilde\lambda]\). The order of the actual filled cover's \(H_1\) is therefore \(|m\Delta_E(-1)|\).

For its other computation write \(i:L\to G=H_1(X)\), \(I=i(L)\), \(K=\ker i\). The connected-boundary exact sequence and Poincaré–Lefschetz duality identify \(G/I\cong H_1(X,\Sigma)\cong H^2(X)\), of order \(g\) by \(H_2(X)=0\) and the computed torsion of \(G\). Thus \(K\) has rank \(h-1\), but its saturation is not needed. In the actual cover Mayer–Vietoris the single boundary map has image \(\{(i(u),-i(\tau u)):u\in L\}\subset I\oplus I\). Taking the quotient in \(G\oplus G\) contributes index \(g^2\) over the quotient in \(I\oplus I\). In the latter use \(I=L/K\) on the first end and \(I=L/\tau K\) on the second; the remaining quotient is \(L/(K+\tau K)\) by subtraction. Connectedness gives no extra \(H_0\) contribution. In particular this remaining quotient is finite by the first computation.

## 3. The nonsaturated determinant and parity

The kernel \(K\) is isotropic for \(\omega\): rationally this is the boundary-kernel part of Poincaré–Lefschetz duality, and the integral identity follows since the intersection values are integers. The deck map of the orientation double reverses orientation, so it is anti-symplectic. Thus
\[
 \omega(k,\tau l)=-\omega(\tau k,l)=\omega(l,\tau k),
\]
giving symmetry of \(B\). For even diagonal take an integral oriented multicurve representing \(k\) transverse to its translate (choose a generic representative; \(\tau\) is free). Intersections of the curves \(k,\tau k\) come in free pairs under \(\tau\), so the mod-two self entry is zero.

Both \(K,\tau K\) have half rank, and their sum has finite index, so it is their direct sum as lattices. In the concatenated bases of \(K\) and \(\tau K\), the restricted intersection form has block matrix
\[
                           \begin{pmatrix}0&B\\-B^{\mathsf t}&0\end{pmatrix}.
\]
Its determinant is \(\det(B)^2\). Since the full \(L\) intersection form is unimodular, the same determinant is the square of the index \([L:K+\tau K]\), even if either summand is nonsaturated. This proves (1). For even \(h\), the odd-size matrix \(B\bmod2\) is alternating and hence singular; since \(\Delta_E(-1)\) is odd, (1) forces \(m\) even. The formulas also include \(h=1\) with the empty determinant \(1\).