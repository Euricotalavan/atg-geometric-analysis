# The actual two-binding Klein book linking is its capped return determinant

Use the supplied genus-two simply connected primitive hyperbolic cuff chart and the [actual balanced bank theorem](poincare-r03-the-actual-joined-klein-fibre-banks-are-balanced-and-give-a-marked-tunnel-book.md), in the genuine two-binding case \(u=v\). Let \(m,n\) be the two old odd negative family sizes, \(m+n=2q\). The actual genus-\(u\) two-binding book has a capped page return \(C\), up to conjugacy and direction, and its two physical bindings have linking \(\ell\) in the original oriented integral homology sphere. Then
\[
    m,n\ge3,\qquad \det(I-C)=|\ell|>0,\qquad
    \chi_F(-1)=4q|\ell|-mn .
\]
Here \(F\) is the old cuff fibre action, so \(|\chi_F(-1)|=p\). In particular the integer linking magnitude is constrained by the actual old winding and its two marked family sizes, not assumed two. There is also an all-genus block presentation below. No new recognition or arbitrary-genus original splitting conclusion follows.

## 1. The signed marked block and its determinant evaluations

Write \(W\perp K\) for the [actual integral pencil](poincare-r03-the-actual-joined-klein-ribbon-gives-a-marked-symplectic-polynomial-pencil.md), with \(D=\operatorname{pr}_K F|_K\) integral symplectic and \(\operatorname{rank}K=4u+2\). The geometric decomposition in [the actual first-gap block proof, §1](poincare-r03-the-actual-first-klein-fibre-genus-gap-is-excluded-at-every-winding.md) uses only the equal-genus marked products, not the numerical genus one: the two incident physical pure lids have full rank and are on opposite sides of the actual separating quadrilateral. Projection from \(F(K)\) to \(K\) is \(D\circ F^{-1}\), an integral symplectic isomorphism; it fixes the original actual region images, which are disjoint from the actual capped ribbon generators. Let \(V\subset K\) be the image of the original pure two-rim region and \(S_*\) that of the mixed one-rim region. Mayer–Vietoris along the actual quadrilateral gives \(K=V\oplus DV\), \(S_*\subset DV\), \(T_*=DS_*\subset V\). Each of the last two is now symplectic of rank \(2u\), still unimodular. The radicals of the two pure-region lattices are the primitive actual pure-boundary classes \(R,R'=DR\), so \(V=T_*\oplus\mathbb ZR\) and \(DV=S_*\oplus\mathbb ZR'\). The two planes of the rank-six proof are now the two rank-\(2u\) summands, but the same disjointness and transported radical pairings show they are orthogonal to each other and to \(R,R'\). Hence \(e=\omega(R,R')=\pm1\) by unimodularity.

Consequently with genuine symplectic isomorphisms \(A_0:S_*\to T_*\), \(B_0:T_*\to S_*\), and \(w\in S_*\),
\[
 Dx=A_0x,\qquad Dy=B_0y-e\omega(B_0y,w)R',\qquad
 DR=R',\qquad DR'=w-R+hR'.
\]
Indeed \(D R'\perp DS_*\) and pairing it with \(DR=R'\) fixes its \(R\)-coefficient at minus one; pairing \(Dy\) with \(DR'\) gives the displayed correction. Let \(C=B_0A_0\) on \(S_*\) and \(E(t)=\det(t^2 I-C)\). The two actual mixed-lid inclusions in the \(V\)-product are \(A_0x\) and \(B_0^{-1}x+e\omega(x,w)R\), by the signed formulas for \(D,D^{-1}\). After capping the literal two page rims, \(V\) is quotiented by its primitive boundary line \(\mathbb ZR\), and the two actual inclusions become \(A_0,B_0^{-1}\). Thus the actual book's capped return is conjugate to \(C\) or \(C^{-1}\), independent of the index conventions for the two physical time sectors. A symplectic matrix and its inverse have the same characteristic polynomial, so both directions have the same determinant at one.

Elimination in \(tI-D\), with \(x,y\) in the two symplectic slots, gives the actual pencil pair
\[
 \begin{aligned}
 P(t)&=(t^2-ht+1)E(t)
           + e t\,\omega\big(C\operatorname{adj}(t^2 I-C)w,w\big),\\
 H(t)&=-e t E(t).
 \end{aligned}
\]
For the right side \(R\), as in the smaller block, \(ty=A_0x\), \(tx-B_0y=bw\), and \(ta+b=1\). Thus \(B_0 y=b C(t^2 I-C)^{-1}w\); the last row is \((t-h)b+e\omega(B_0y,w)-a=0\). Its homogeneous determinant, times the first two slots' determinant \(E(t)\), gives \(P\), and \(b=E/P\) on the right side \(R\). The resolvent pairing is then \(H=-e tE\), using \(\omega((tI-D)^{-1}R,R)=-eb\). The correction to \(P\) is an odd polynomial; denote its value at one by \(d_1\). This value need not be its leading coefficient in higher genus.

Set \(e_0=E(1)=\det(I-C)\). In the true cuff char polynomial \(\chi_F=S_mS_nP+(L_mS_n+L_nS_m)H\), the actual coherent normalized Alexander polynomial gives \(\chi_F(1)=1\) and \(|\chi_F(-1)|=p\). For \(m,n\ge3\) the exact evaluations give
\[
 d_1=1-e_0(2-h-2e),\qquad
 \chi_F(-1)=\big((4-4e)mn+4qe\big)e_0-mn .
\]
For a singleton \(m=1,n=2q-1\) instead they give \(d_1=1-e_0(2-h-e)\) and \(\chi_F(-1)=((4-2e)n+2e)e_0-n\), because the first \(L_1\) is zero. These are the same two substitutions as in the [signed first-gap proof, §2](poincare-r03-the-actual-first-klein-fibre-genus-gap-is-excluded-at-every-winding.md), using only the oddness of the correction in \(P\), not its degree. The exact \(p<3q\) and \(p\ne2q\pm1\) rule out \(e=-1\): with two nonsingletons \(mn\ge3q\), and if the integer \(e_0\ne0\) the lower bound is \(7mn-4q>3q\); with a singleton \(e_0=0\) gives \(p=2q-1\) and otherwise the lower bound is \(5n-2>3q\). Hence \(e=1\) in both evaluations. Then the singleton would have \(|4qe_0-(2q-1)|<3q\), allowing only the forbidden adjacent values at \(e_0=0,1\). Thus both sizes are at least three and
\[
                         \chi_F(-1)=4qe_0-mn .
\]
In particular \(e_0>0\), since \(mn\ge3q>p\).

The highest two nonleading coherent coefficients already imply \(h=-1\) or \(-2\) and \(\operatorname{tr}C\in\{0,-1,-2\}\): they are \(-2-h\) and \(2+2h-\operatorname{tr}C\), since the odd correction to \(P\) starts at least three degrees below the top and \(H=-tE\). This does not identify the full spectrum. At genus one the third coefficient was decisive precisely because the odd correction there has one term; the higher-rank value \(d_1\) above cannot be substituted for its leading coefficient.

## 2. Read the same integer as the actual binding link

Let \(K_A,K_B\) be the two actual binding cores, obtained in the original \(A\) by the simultaneous primitive pure cuffs, and write \(Z\) for their true exterior. Its meridians \(\mu_A,\mu_B\) generate \(H_1(Z)=\mathbb Z^2\), with their standard signs from the coherent page orientations. The literal page boundary slopes \(\alpha_i\) sum to zero there since they bound the actual page. For the true signed linking \(\ell=\operatorname{lk}(K_A,K_B)\), their off-diagonal meridian coordinates are \(\ell\), by the genuine shallow core parallels, so their coordinate columns are \((-\ell,\ell)\) and \((\ell,-\ell)\). Hence the actual filling of either one alone has \(H_1\cong\mathbb Z\oplus C_{|\ell|}\) if \(\ell\ne0\), and rank two otherwise.

On the same one-slope fill the surface bundle extends by capping the **corresponding** physical page boundary, since that actual \(\alpha_i\) is the attaching meridian. The other torus and time circle are unchanged. The resulting once-holed genus-\(u\) page has \(H_1\) equal to the capped-page lattice (the other boundary already vanishes on its homology). Its action is the actual capped return read from the original mixed lids in §1. The true mapping-torus sequence therefore gives \(\mathbb Z\oplus\operatorname{coker}(I-C)\), or the same for the inverse, whose finite summand has order \(|\det(I-C)|=e_0>0\). Comparing the homology of this very same marked filling proves \(|\ell|=e_0\). Together with the signed pencil this gives the asserted equality. It does not assume that the capped return is periodic, or that either one-slope filling takes place in standard \(S^3\).
