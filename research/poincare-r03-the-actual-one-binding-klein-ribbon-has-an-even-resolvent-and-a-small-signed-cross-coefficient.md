# The actual one-binding Klein ribbon has an even resolvent and a small signed cross coefficient

Use the supplied actual genus-two simply connected primitive hyperbolic cuff chart with the genuine odd joined Klein–fibre families of sizes \(m,n\), \(m+n=2q\), and its actual two regions \(S,U_0\) of genus \(v,u\), with one and two true rims, respectively. Suppose the [balanced-bank theorem](poincare-r03-the-actual-joined-klein-fibre-banks-are-balanced-and-give-a-marked-tunnel-book.md) is in its \(v=u+1\) (one-binding) case. There is an exact marked symplectic decomposition for the [actual integral pencil](poincare-r03-the-actual-joined-klein-ribbon-gives-a-marked-symplectic-polynomial-pencil.md). Its two relative summands have its forced signed cross coefficient \(\kappa=1\), and the return block described below has trace in \(\{-1,0,1\}\). This argument does not identify that block with the book monodromy or classify any underlying original manifold. In particular it is different from the two-binding \(v=u\) order-four lane.

## 1. The actual cut and signed two-summand form

Use \(U=W^\perp\) for the symplectic lattice of the stated pencil, \(D=\operatorname{pr}_U F|_U\) for its integral projected symplectic map, and \(R=R_A=-R_B\) for its actual pure-boundary radical vector. Let \(S_*=\operatorname{im}H_1(S)\), \(V=\operatorname{im}H_1(U_0)\) in \(U\). After the physical strip cuts the actual product page \(Q'\) has genus \(u+v+1=2v\) and one rim, by the balance theorem. The two genuine cut pieces along the remaining disk each have free rank \(2v\), and each genuine incident \(S\) is a full-rank free factor. In the capped-fibre coordinates, the product homology is \(F(U)\): the removed arcs are exactly the other shortened shifted system \(F(W)\), whose integral form is unimodular. For clarity, the oriented ribbon of these capped actual arcs has one boundary because its intersection form is nondegenerate (the two shortened alternating blocks are unimodular). Its cut complement is the actual rounded remaining \(Q'\); capping its single rim is the signed homological complement. Projection to \(U\) on \(F(U)\) is the literal integral symplectic isomorphism \(D\circ F^{-1}\). The actual original same-lid region groups are unchanged by that projection, since they miss every original ribbon arc. The other regions project to \(D S_*,D V\). Thus Mayer–Vietoris along the genuine separating residual disk and the opposite-lid swap give
\[
          U=S_*\oplus T,\quad T=D S_*;\qquad
          V\subset T,\quad D V\subset S_* .
\]
Both \(S_*\) and \(T\) restrict to unimodular symplectic summands as lattices, but need not be orthogonal to each other. Here and below \(\omega_S,\omega_T\) are the restrictions of the actual \(\omega\). The rank-\((2v-1)\) sublattices \(V,DV\) are primitive: the true same-lid \(H_1(S)\oplus H_1(U_0)\) is primitive in \(H_1(Q')\), since restoring the two actual joining strips has free rank-one cokernel by Mayer–Vietoris, and the integral projection preserves primitivity. Their respective primitive radicals are \(R,R'=DR\). Hence \(V=\ker\omega_T(\cdot,R)\) and \(DV=\ker\omega_S(\cdot,R')\), as exact integral lattices.

Since \(S,U_0\) are physically disjoint on the original fibre, \(S_*\perp V\). Applying \(D\) also gives \(T\perp DV\). Thus for \(x\in S_*,y\in T\) the signed cross pairing is
\[
        \omega(x,y)=\kappa\,\omega_S(x,R')\,\omega_T(y,R)
\]
for an integer \(\kappa\): the two primitive quotient functionals onto \(\mathbb Z\) leave only this one bilinear coefficient. Write \(A=D|_{S_*}:S_*\to T\), and \(Dy=B y+k\omega_T(y,R)\) for \(y\in T\), with \(B y\in S_*,k\in T\); the latter expression follows because \(DV\subset S_*\). Initially \(\omega_S(By,R')=\lambda\omega_T(y,R)\) for some integer \(\lambda\), since it vanishes on \(V\). Applying preservation of \(\omega\) to two vectors \(y,z\in T\), the \(k\)-\(k\) term is zero and the two cross terms cancel by this last identity. Hence \(B:T\to S_*\) preserves the unimodular symplectic form and is an integral isomorphism. Because \(BR=R'\), this makes \(\lambda=1\). Preservation of \(\omega(x,y)\) for \(x\in S_*,y\in T\) then reads
\[
 \omega_T(Ax,k)=\kappa\big(\omega_S(x,R')+\omega_T(Ax,R)\big).
\]
The integral isomorphism \(A\) is symplectic, so \(k=\kappa(AR'+R)\). Thus, with \(C=AB:T\to T\), the actual projected map takes the form
\[
          D(x,y)=\big(By,\ Ax+\kappa(CR+R)\omega_T(y,R)\big).
\]

## 2. The exact even resolvent and coherent top coefficients

Use a polynomial variable \(t\) and write \(N=4v=\operatorname{rank}U\). Let \(E(t)=\det(t^2I-C)\), an even monic reciprocal polynomial, and \(\varphi(y)=\omega_T(y,R)\). On \(S_*\) the pencil functional \(\omega(\cdot,R)\) vanishes by the actual cross formula, so it is exactly \(\varphi\) on the \(T\)-slot. Eliminate the \(S_*\)-slot in \(tI-D\). With \(K=t^2I-C\) this gives the determinant
\[
 P(t)=\det\big(K-t\kappa(CR+R)\varphi\big)
     =E(t)-t\kappa(t^2+1)E(t)\,\varphi(K^{-1}R).
\]
The second equality is the determinant lemma and \(K^{-1}(CR+R)=(t^2+1)K^{-1}R-R\). To compute the exact original pencil pairing, solve \((tI-D)(x,y)=(0,R)\): the eliminated equation is \((K-t\kappa(CR+R)\varphi)y=tR\). The one-dimensional resolvent identity gives
\[
 P(t)\varphi(y)=tE(t)\varphi(K^{-1}R).
\]
Because \(\omega(R,R)=0\), the identity \(D(tI-D)^{-1}=t(tI-D)^{-1}-I\) from the pencil now gives
\[
        H(t)=t^2 E(t)\,\varphi(K^{-1}R),\qquad
        P(t)=E(t)-\kappa(t+t^{-1})H(t).
\]
All equalities are polynomial after the displayed cancellations. In particular \(H\) is even, divisible by \(t^2\), and has degree at most \(N-2\), since \(\varphi(R)=0\).

In the actual simply connected branch both \(m,n\) are at least three: they are odd, and a singleton would give \(mn=2q-1\) in the [actual \(4q\) congruence](poincare-r03-the-actual-negative-arc-lifts-sharpen-the-klein-congruence-to-four-winding.md); the [actual joined-pure bound](poincare-r03-the-actual-two-pure-klein-fibre-rims-always-join-in-the-simply-connected-primitive-branch.md) gives \(0<p<3q\), so \(p\equiv\pm(2q-1)\bmod4q\) allows only \(2q-1,2q+1\), already [excluded in this band](poincare-r03-the-actual-primitive-hyperbolic-cuff-excludes-both-adjacent-determinants-and-winding-six.md). Put \(h=[t^{N-2}]H\). Then \(S_mS_n\) has top three coefficients \(1,-2,3\); the \(H\)-term of the original pencil is at least three degrees below the top. The first two subleading coefficients of the actual monic fibre characteristic polynomial are therefore
\[
               -2-\kappa h,\qquad 3+2\kappa h-\operatorname{tr}C .
\]
Use the [actual coherent alternating Alexander coefficients](poincare-r03-coherent-instanton-polynomials-exclude-the-actual-four-framed-cuff-and-rigidify-eight.md). The first coefficient must be \(-1\) or zero, so \(\kappa h=-1\) or \(-2\). This proves the nonzero cross form and \(|\kappa|\in\{1,2\}\). If \(\kappa h=-1\), the second coefficient is zero or \(+1\), hence \(\operatorname{tr}C\in\{0,1\}\); if \(\kappa h=-2\), the second coefficient is zero or \(-1\), hence \(\operatorname{tr}C\in\{-1,0\}\). The actual traces are integers; the restriction holds in every genus of this one-binding lane.

Finally the characteristic polynomial \(f(t)=\det(tI-F)\) satisfies \(f(1)=1\) by the actual normalized Alexander polynomial. Since \(S_m(1)=S_n(1)=L_m(1)=L_n(1)=1\), this gives \(E(1)+2(1-\kappa)H(1)=1\). At \(-1\) the two \(S\)'s evaluate to \(m,n\) and the two \(L\)'s to \(-(m-2),-(n-2)\). The evenness of \(E,H\), with the minus sign of \(t+t^{-1}\) at \(-1\), gives
\[
       f(-1)=mn\big[E(1)+2(\kappa-1)H(1)\big]+4qH(1)
            =mn+4\big[q+mn(\kappa-1)\big]H(1).
\]
Here \(mn\ge 6q-9\ge3q\) since \(m+n=2q\), \(m,n\ge3\), and \(q\ge7\). As \(|f(-1)|=p<3q\), the integer \(H(1)\) cannot vanish. For \(\kappa=2\), the reverse triangle inequality gives \(|f(-1)|\ge 4q+3mn>3q\). For \(\kappa=-1\) or \(-2\), it gives respectively \(|f(-1)|\ge7mn-4q\) or \(\ge11mn-4q\), again impossible. The only remaining value from the coherent first coefficient is \(\kappa=1\). Thus
\[
                     \kappa=1,\qquad E(1)=1,\qquad f(-1)=mn+4qH(1).
\]
The integral signed cross form is now fixed, and the formula precisely retrieves the geometric congruence with a specific integer evaluation of the actual even block. No realization of \(C\) or of the remaining characteristic coefficients is asserted.
