# The genuine coherent non-left-orderable cone-29 residual is excluded by two pure APS characters

Use the original simply connected least-genus-three connected four-cuff planar rank-three chart with selected actual \(N_A=L(5,2)\) up to orientation, genuine infinite noncyclic opposite \(N_B\) of cone type \((2,3,p)\), and actual opposite \((2,3)\) disk whose three \(b\)-contacts are all coherent. If \(\pi_1(N_B)\) were not left-orderable, the [coherent large-sector restriction](poincare-r03-coherent-nonorderable-order-five-opposite-leaves-cone-twenty-nine.md), §§1–3, leaves only \((p,s)=(29,7)\) and the actual negative star \(e=2,\beta_3=2,\beta_{29}=23\). That residual is impossible. This uses two pure characters, neither at an Alexander root, and no assertion that the original \(M\) is standard.

## 1. The marked folded polynomial has a root-free arc

Use the actual positive \(n=35=2g-1\) surgery and the same genuine centered \(D_j=A_{j\bmod5}+B_{j\bmod7}-1\) as in the cited restriction, with \(L=17\). Its fifteen-term and twenty-five-term windows are different: here it is the **coherent twenty-five-step** indicator \(J\) in that theorem, with
\[
 J(j)=1\ \Longleftrightarrow\ 5(j+12)\equiv -3,-1,0,1,3\bmod7,
 \qquad J(j+1)-J(j)=B_{j+25}-B_j .
\]
The second equality follows by writing the length-25 window sum of \(D\); the \(A\) coordinate cancels in its difference. The seven entries of \(J\) in order from zero are \(1,0,1,0,1,1,1\). Since the step \(25\equiv4\bmod7\) is a unit, \(B\) is determined up to an additive constant. The unique binary solution is \(B=(1,0,1,0,0,1,0)\), as checked by the difference row \((-1,1,-1,1,0,0,0)\). The total \(\sum D_j=1\) gives \(7\sum A+5\sum B=36\), so \(A\) has weight three. The marked first-lens pure relation \((1-t^2)A(t)=\pm t^k(1-t)\) in the nontrivial order-five ring, as in the same restriction, implies \((1+t)A(t)=c(1+t+\cdots+t^4)+\epsilon t^k\) in the full ring, \(\epsilon=\pm1\). Indeed division by \(1-t\) is valid on the nontrivial ring and its kernel in the full ring is the constants in coefficient space. The weight gives \(5c+\epsilon=6\), forcing \(c=\epsilon=1\); symmetry \(A_i=A_{-i}\) centers the unique exceptional adjacent pair at \(2,3\), and \(A\) is the indicator of \(0,2,3\).

Substitute these words into \(D_j\) and undo exactly the cancellation of the true top and bottom terms \(t^{18}-t^{17}\) and \(t^{-18}-t^{-17}\) at this fold. With \(P=\{2,5,7,12,18\}\) and \(Q=\{1,4,6,11,17\}\), the genuine normalized Alexander polynomial of the original knot \(K\) is
\[
 \Delta_K(t)=1+\sum_{j\in P}(t^j+t^{-j})-\sum_{j\in Q}(t^j+t^{-j}),\qquad
 t^{18}\Delta_K(t)=\Phi_{35}(t)\bigl(t^{12}-t^7+t^6-t^5+1\bigr).
\]
The factorization follows by direct multiplication with \(\Phi_{35}(t)=(t^{35}-1)(t-1)/((t^5-1)(t^7-1))\).

There is no root on \(t=e^{i\theta}\) for \(4\pi/5\le\theta\le6\pi/7\). For the cyclotomic factor these are consecutive positions \(j=14,15\) in the order-35 circle, neither primitive. The other factor, after multiplying by \(t^{-6}\), is \(2\cos(6\theta)-2\cos\theta+1>0\) there, since \(\cos\theta<-1/2\). Consequently the ordinary integral Levine–Tristram signature of \(K\) is constant along this arc. Indeed the determinant of its Hermitian Seifert matrix is nonzero there, being a nonzero scalar times \(\Delta_K(t)\) for each \(t\ne1\); its continuous real eigenvalues cannot change signs.

## 2. Two actual pure surgery characters give unequal signatures

The actual \(N_B\) is, up to orientation, \(+7/6\) surgery on the **right-handed** trefoil in standard \(S^3\). To check the genuine auxiliary identification, the right trefoil has true boundary fibre \(f=6\mu+\lambda\) by [Moser, Proposition 3.1 and its peripheral calculation, printed p. 741](https://msp.org/pjm/1971/38-3/pjm-v38-n3-p17-p.pdf#page=5); equivalently the regular fibre is the parallel \((2,3)\) torus push-off with self-link \(6\). The genuine section may be taken as \(\pm\mu\) up to a fibre twist. The specified filling rim \(7\mu+6\lambda=-29\mu+6f\) therefore supplies third coefficient \(6\) or \(23\) in normalized conventions. The true determinant of the closed Seifert description is
\[
 \bigl|174 b+(3+2\beta_3)29+6\beta_{29}\bigr|=7 .
\]
With \(\beta_3=1,2\), this forces exactly \((b,\beta_3,\beta_{29})=(-1,1,6)\) or its orientation complement \((-2,2,23)\). These are the actual pairs of meridian slopes in the normalized section/fibre charts of a product over a pair of pants (and a unit outer adjustment for \(b\)); equality of such normalized invariants gives the same attachment of the three genuine Seifert solid tori, up to orientation. This is the auxiliary trefoil model only.

For the original knot in its actual integral homology sphere use [Ruberman–Saveliev, Proposition 7.1 and its proof](https://arxiv.org/pdf/1303.2273#page=14): at a representation sending the genuine old meridian to \(\zeta_n^j\), the APS invariant of genuine \(n/q\) surgery is the corresponding invariant of \(+n/q\) surgery on the unknot minus \(\sigma_K(\zeta_n^j)\). Their proof explicitly handles arbitrary parent integral homology spheres: the simply connected bounding piece has trivial coefficients and contributes the same ordinary and twisted signatures. We use only the two nonroot characters of §1. The same formula applies to the auxiliary trefoil model. To compute the positive-unknot reference in these signs, [Toffoli, Proposition 4.30 (unknot case), Corollary 2.11 and Proposition 2.10](https://doi.org/10.1017/S0013091522000153) use the opposite orientation for their \(L(n,q)\) relative to positive unknot surgery; their construction identifies its generator with the actual meridian. Thus the \(+35\) reference is \(1-2j(35-j)/35\). Also the \(+7/6\) reference is \(2k(7-k)/7-1\) at \(\zeta_7^k\), \(k=1,\ldots,6\), since \(L(7,6)=-L(7,1)\) in Toffoli's lens notation, in the same generator convention up to inversion.

The auxiliary right-trefoil signature is \(0\) for \(k=1,6\) and \(-2\) for \(k=2,3,4,5\) at these characters, by [Borodzik–Oleszkiewicz, Proposition 1.1](https://arxiv.org/pdf/1002.4500#page=1) with spectrum \(\{5/6,7/6\}\). Hence for any nontrivial character of the genuine \(N_B\), its APS invariant is one of \(\pm5/7,\pm27/7,\pm31/7\), allowing either orientation and every generator marking. For any nontrivial character of \(L(5,2)\) it is \(\pm1/5\) by Toffoli's Proposition 2.10 (apply the sawtooth sum at \(k=1,\ldots,4\) with \(q=2\)). Orientation and inversion cannot add other values.

In the original true reducing filling \(M_{35}(K)=N_A\#N_B\), the exact generator of \(H_1=C_{35}\) is the genuine old meridian. The character \(j=14\) has image of order five; it is nontrivial on \(N_A\) and trivial on \(N_B\) by their coprime orders. The character \(j=15\) has image of order seven and is nontrivial only on \(N_B\). The APS invariant is additive under the true oriented connected sum with these restrictions: its separating 1-handle cobordism extends the coefficient system and has zero ordinary and twisted signatures. Write \(a\in\{\pm1/5\}\) and \(b'\in\{\pm5/7,\pm27/7,\pm31/7\}\) for the respective values. The actual surgery formula gives
\[
 \sigma_K(e^{2\pi i\,14/35})=-\frac{79}{5}-a,\qquad
 \sigma_K(e^{2\pi i\,15/35})=-\frac{113}{7}-b'.
\]
The first integer is necessarily \(-16\); the only integer possibility on the second list is \(-20\). This contradicts constancy on the root-free arc in §1. Thus the supplied true coherent three-hit opposite cannot be non-left-orderable. No elimination of the left-orderable coherent or mixed infinite opposite is inferred.
