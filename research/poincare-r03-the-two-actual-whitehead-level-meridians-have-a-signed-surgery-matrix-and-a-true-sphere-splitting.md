# The two actual Whitehead level meridians have a signed surgery matrix and a true sphere splitting

Supply the [actual Whitehead outside-handlebody derivative comparison](poincare-r03-the-actual-whitehead-outside-handlebody-gives-a-marked-derivative-zero-surgery-test.md), with genuine level \(S\) and actual common piece \(M\):
\[
          S^3_{\rm known}=H\cup_S M,\qquad Y=A_2\cup_SM,\qquad H=R_0.
\]
Keep its two genuine complete \(A_2\)-meridians \(a=\alpha_j,\eta\) as the actual disjoint oriented two-component link on this known-sphere level. Let \(\gamma\) be the true upper companion in the same punctured torus as \(\eta\), and keep the exact native relation \([\eta]_H=m[\gamma]_H\). Orient \(S=\partial H\) by the outward normal into \(M\), and let \(\omega\) be its oriented intersection pairing. In the genuine basis \(([a]_M,[\eta]_M)\), write
\[
           [\gamma]_M=r[a]_M+s[\eta]_M,\qquad D=1-ms .
\]
Then \(D=\pm1\). The true two surface framings, as integral coefficients relative to the genuine preferred longitudes in the known sphere, have surgery matrix
\[
 \begin{pmatrix}0&0\\0&\ell_\eta\end{pmatrix},
      \qquad \ell_\eta=-\frac{m}{D}\,\omega(\gamma,\eta),\qquad
                    |\ell_\eta|=|m|.
\]
The simultaneous surgery with these actual coefficients is precisely
\[
                         \widehat H\ \#\ Y,\qquad
            \widehat H=\widehat{H[a,\eta]},\qquad
       H_1(\widehat H;\mathbb Z)=\mathbb Z\oplus\mathbb Z/m\mathbb Z ,
\]
where the hat caps the one actual resulting sphere. In particular, if \(|m|=1\) and the actual level knot \(\eta\) is an unknot in the independently known sphere, then \(Y\) is standard. This does not assert the unknot condition or a general two-component recognition.

## 1. Compute the actual sign from the two collar push-offs

The old domain basis \(([\beta_j]_H,[\gamma]_H)\) and the rows \([a]_H=0\), \([\eta]_H=m[\gamma]_H\) come from the [actual marked two-port kernel](poincare-r03-the-natural-marked-genus-two-transfer-of-the-actual-whitehead-return-piece-has-an-exact-free-quotient-test.md#2-integral-pairings-and-the-exact-rank-two-criterion); adding back the true joining interval to \(H\) does not change \(H_1\), as in the actual derivative test. The genuine sphere Mayer–Vietoris map
\[
             H_1(S)\ \longrightarrow\ H_1(H)\oplus H_1(M)
\]
is an integral isomorphism (change a summand sign if using the signed Mayer–Vietoris convention). In particular \(H_1(M)=\mathbb Z^2\). The actual attachment of the two \(A_2\)-disks kills exactly \([a]_M,[\eta]_M\) in this group and gives \(H_1(Y)=0\), so they are indeed the indicated integral basis. Denote the boundary kernels to \(H,M\) by \(L_H,L_M\). The isomorphism gives \(H_1(S)=L_H\oplus L_M\), with \(i_H:L_M\to H_1(H)\) an integral isomorphism. The actual four classes \((a,\beta_j,\eta,\gamma)\) are an integral boundary basis from the two genuine punctured tori. Thus the combined inclusion matrix has determinant of magnitude one, and expanding in the old \(a\) and \(\beta_j\) coordinates makes that determinant equal to \(\pm(1-ms)\), proving the assertion about \(D\).

The genuine boundary class \(x=\gamma-r a-s\eta\) belongs to \(L_M\) and maps to \(D[\gamma]_H\). The projection of \(\eta\) to \(L_M\) along \(L_H\) is consequently \((m/D)x\). Use the bilinear linking of an actual boundary cycle \(u\) with the positive pushoff \(v^+\) of another one into \(M\). It vanishes for \(u\in L_H\), since an integral \(H\)-chain with boundary \(u\) misses that pushoff. For \(u\in L_M\), its linking with the negative pushoff \(v^-\) is zero by the actual \(M\)-chain. The annulus from \(v^-\) to \(v^+\) has oriented tangent order \((n,v)\), with \(n\) the outward normal of \(H\). Linking symmetry and the local intersection of this annulus with \(u\) give
\[
          \operatorname{lk}(u,v^+)-\operatorname{lk}(u,v^-)
                                 =-\omega(u,v).
\]
Indeed \((n,v,u)\) has the opposite sign from \((n,u,v)\). This identity extends to integral boundary classes by multilinearity. Applied to the \(L_M\)-projection of \(\eta\), it gives \(\ell_\eta=-(m/D)\omega(x,\eta)=-(m/D)\omega(\gamma,\eta)\), because \(a,\eta\) are physically disjoint and \(\omega(\eta,\eta)=0\). Here \(|\omega(\gamma,\eta)|=1\) on the true upper punctured torus. For \(a\) both its self-link and the mutual linking with the true \(\eta\) vanish by its \(H\)-chain and pushoffs into \(M\). This computes actual slopes, not longitude names inferred from a group.

## 2. The genuine two surgeries and the unit-unknot consequence

Use disjoint tubes on the two actual level curves. In each genuine surgery solid torus, the two level side curves bound two real parallel meridian disks because the filling matches the actual surface framing. Cut each filling tube along those disks, as in the [one-curve product proof](poincare-r03-the-actual-whitehead-outside-handlebody-gives-a-marked-derivative-zero-surgery-test.md#2-true-framing-common-torus-and-the-favorable-cases), to give two actual 2-handle products to the original adjacent banks. The common surface is the genuine level compressed on both curves. The two original punctured tori each compress on their one nonseparating meridian and are still joined across the annulus, so it is one connected sphere. Its actual complementary pieces are \(H[a,\eta]\) and \(M[a,\eta]\). The actual latter capped piece is \(Y\), by transferring the real complete \(A_2\) disks and capping the remaining ball. The former capped piece \(\widehat H\) has the indicated homology by the exact two attaching rows \(0,m[\gamma]_H\). Thus the sphere produces precisely the stated connected sum.

If \(|m|=1\) and the actual \(\eta\) is an unknot, do its true surface surgery first; its coefficient is \(\pm1\), so this gives the explicit standard sphere by a two-solid-torus gluing. The preferred longitude of \(a\) is unchanged: its genuine zero class in the complement of \(\eta\) follows from their zero linking, and one may choose a Seifert 2-chain for \(a\) entirely in the exterior of \(\eta\), where the original linking with its actual parallel is computed. The same chain computes zero linking after surgery on \(\eta\). Thus the final simultaneous surgery is the genuine preferred-zero surgery on the still embedded \(a\) in that new known sphere, whether this knot is now trivial or not. It is prime by the explicit unknot case or [Gabai's classical zero-surgery corollary, printed p.525](https://doi.org/10.4310/jdg/1214441488). Since \(H_1(\widehat H)=\mathbb Z\) in this unit case, \(\widehat H\) is not a standard sphere, so the true connected-sum decomposition forces \(Y\) to be standard. No condition of this conclusion is inferred from the surgery matrix alone.