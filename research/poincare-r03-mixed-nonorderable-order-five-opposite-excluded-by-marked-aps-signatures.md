# The actual mixed order-five infinite nonorderable opposite is excluded by marked APS signatures

Keep the actual simply connected least-genus-three connected four-cuff planar chart with real \(N_A=L(5,2)\) up to orientation, actual infinite opposite \(N_B\) of cone type \(S^2(2,3,p)\), and real \((2,3)\) opposite disk with mixed three-hit contacts. Then \(\pi_1(N_B)\) is left-orderable. This uses the actual original knot in its own integral homology sphere and the genuine meridian character, not an \(S^3\) recognition of the original manifold.

## 1. The forced centred polynomial on the two affine families

Suppose otherwise. The [actual small-sector exclusion](poincare-r03-nonorderable-infinite-order-five-opposite-small-sector-sign-torsion-obstruction.md) and [actual mixed Casson restriction](poincare-r03-mixed-nonorderable-order-five-opposite-casson-affine-restriction.md), §§1–2, give this complete necessary list, oriented so the original reducing surgery is the positive \(n=5s\), and in each row \(N_B\) is the actual **positive-oriented** auxiliary surgery \(S^3_{s/q}(T_{2,3})\) on the right-handed trefoil:
\[
\begin{array}{c|c|c}
s&p&q\\\hline
90k+13&(61s+2)/15&(38s+1)/45\\
90k+17&(59s+2)/15&(37s+1)/45\\
77&313&65 .
\end{array}
\]
Here \(k\ge0\) is an integer, \(s=|H_1(N_B)|\), and \(\gcd(s,30p)=1\). The first two rows need the actual Alexander polynomial only in a very small arc. Set \(g=(5s+1)/2\), \(h=(s+5)/2\), and use the integral symmetric Laurent polynomial
\[
 F=t^{-2(s-1)}\frac{(t^{5s}-1)(t-1)}{(t^5-1)(t^s-1)},\qquad Q=\Delta_K/F .
\]
Here \(K\) is the genuine old knot in the original integral homology sphere. The [regular-fibre character theorem](poincare-r03-infinite-planar-opposite-regular-fibre-characters-and-mixed-cyclotomic-factors.md), §2, gives this divisibility, since every nontrivial mixed character gives an Alexander root. Thus \(Q\) is genuinely Laurent polynomial, symmetric, \(Q(1)=1\), and supported in \([-h,h]\) with extreme coefficients \(+1\) by the actual instanton L-space surgery polynomial input used in the Casson restriction.

Use the exact [mixed marked pure torsion](poincare-r03-mixed-nonorderable-opposite-large-sector-homology-residues.md), §§1–2: the folded coefficients, after deleting the four actual cancelling top and bottom terms, are \(D_j=A_{j\bmod5}+B_{j\bmod s}-1\) over a full centred \(5s\)-period, with both words binary and symmetric. At nontrivial pure \(B\)-roots the four deleted terms cancel, the \(A\)-word and the constant term evaluate to zero, and \(\Delta_K=5B(t)\); at nontrivial pure \(A\)-roots likewise \(\Delta_K=sA(t)\). At a pure \(B\)-root \(t\ne1\), \(t^s=1\), put \(T=t^{1/3}\) using the inverse of 3 modulo \(s\). The genuine centred fifteen-step marked formula, with its positive phase, gives
\[
 (1+t+\cdots+t^{14})B(t)=T^{19}+T^{21}+T^{23}.
\]
Here the notation \(B(t)\) is the centred word in the \(t\)-coordinate, so its monomial \(t^j\) is \(T^{3j}\). Since \(F=5t^2/(1+t+\cdots+t^4)\) at this root,
\[
             (1+t^5+t^{10})Q=T^{13}+T^{15}+T^{17}.
 \tag{1}
\]
The left multiplier is nonzero at all these roots because \(\gcd(s,15)=1\).

At nontrivial pure \(A\)-roots \(Q=t^{2(s-1)}(1-t^s)A(t)/(1-t)\). The actual weight identity \(s\sum A+5\sum B=5s+1\) gives \(A\)-weight 2 for \(s\equiv3\bmod5\) and 3 for \(s\equiv2\bmod5\). The marked pure order-five equation is \((1+t)A=d(1+t+\cdots+t^4)+\epsilon t^j\) modulo \(t^5-1\), \(\epsilon=\pm1\), as in the preceding pure torsion proof. Weight 2 gives \(d=1,\epsilon=-1\) and its symmetric nonadjacent pair is \(A=t+t^{-1}\). Weight 3 gives \(d=\epsilon=1\) and its symmetric word is \(A=1+t^2+t^3\). Substitution gives \(Q=1\) on all four nontrivial fifth roots, using \(1+t+\cdots+t^4=0\).

Set
\[
 P=t^{-h}(1-t^5)(1-t^s),\qquad
 C_k=1+\sum_{j=1}^{2k}(t^{15j}+t^{-15j}-t^{15j-5}-t^{-15j+5}).
\]
The first is symmetric, has the same extreme coefficients as \(Q\), and vanishes on all pure roots and at 1. The second takes the value 1 on fifth roots and at 1. Direct telescoping gives
\[
       (1+t^5+t^{10})C_k=t^{-30k}+t^5+t^{30k+10}.
\]
At \(s=90k+13\), its first exponent may be written \(T^{13}\) and the last \(T^{17}\), modulo \(T^s=1\); at \(s=90k+17\) these two labels exchange. Thus \(C_k\) matches \(Q\) on all pure \(B\)-roots by (1), on all pure \(A\)-roots, and at 1. Both \(Q-P\) and \(C_k\) are supported in \([-(h-1),h-1]\), since \(30k<h-5\). Their difference becomes an ordinary polynomial of degree at most \(2h-2=s+3\) after a monomial shift. The four nontrivial pure \(A\)-roots, \(s-1\) nontrivial pure \(B\)-roots, and 1 are \(s+4\) distinct zeros. Consequently the actual quotient is
\[
                            Q=P+C_k.                 \tag{2}
\]

## 2. An absolute signature bound at the first mixed character

For \(0<\theta\le\theta_0=2\pi/(5s)\), we have \(h\theta<\pi/2\) since \(s\ge13\). In (2) the coefficients at positive exponents alternate \(+1,-1,+1,-1,\ldots\), read from largest exponent \(h\), by \(30k<h-5\); this includes \(k=0\), when \(C_0=1\). The function \(x\sin(x\theta)\) strictly increases for \(0<x\le h\). Pairing descending consecutive nonzero coefficients in the derivative of \(Q(e^{i\theta})\), namely \(-2\sum_{\ell>0}[t^\ell]Q\ \ell\sin(\ell\theta)\), therefore gives strict negativity. Thus \(Q\) has at most one zero on this arc, and any such zero is simple. The factor \(F\) has no interior zero on the arc and has a simple zero at \(\theta_0\): \(\exp(i\theta_0)\) is the first nontrivial \(5s\)-root and both denominator factors there are nonzero.

Use the usual Levine–Tristram signature, the sign of the Hermitian Seifert form with the zero eigenvalues omitted. Near \(\theta=0^+\) it is 0, since after division by \(\theta\) the leading form is \(i(V^T-V)\) for a Seifert matrix \(V\), nonsingular with eigenvalues in opposite pairs by the symplectic form of the genuine Seifert surface. Away from \(t=1\) the determinant differs from the Alexander polynomial only by a nowhere-zero factor. At a root of multiplicity \(d\), the nullity of the Hermitian matrix is at most \(d\): after a constant basis change its null columns at the root each vanish to at least first order. Eigenvalue continuity therefore allows a change of at most 2 through an interior simple zero, and a change in absolute signature of at most the actual nullity when going from a nearby regular point to the endpoint itself. If \(Q\) vanishes first in the interior, the endpoint nullity is at most 1. If \(Q\) vanishes precisely at the endpoint, there was no interior zero and the endpoint nullity is at most 2. These observations give, in all cases for the two affine rows,
\[
                             |\sigma_K(e^{i\theta_0})|\le3.                \tag{3}
\]

## 3. The actual meridian character contradicts the signature bound

Use the unitary character of the genuine original \(5s\)-surgery sending its old meridian \(m\) to \(\zeta_{5s}=e^{i\theta_0}\). Its restrictions are nontrivial on both actual caps. In the real \(B\)-factor, let \(m_B\) be the projection of \(m\). Then the character on \(m_B\) is \(\zeta_s^{5^{-1}}\) (it sends \(5m_B=5m\) to \(\zeta_s\)). In the actual mixed large-sector marking, the genuine regular fibre is \(\pm2m_B\), by the real classes \(6Yx_0\) and \(\pm3Yx_0\) from the [marked sector calculation](poincare-r03-mixed-nonorderable-opposite-large-sector-homology-residues.md), §1. In the actual auxiliary right-trefoil model the fibre is \(6\mu+\lambda\), with \(\lambda\) zero in integral homology, so the character sends \(\mu\) to \(\zeta_s^{\pm 15^{-1}}\). Inverting a unitary character does not change its signature or its APS invariant, by conjugating the Hermitian forms. For \(s\equiv13\bmod90\), the representative of \(15^{-1}/s\) is \((8+1/s)/15\); for \(s\equiv17\bmod90\) it is \((7+1/s)/15\). At \(s=77\) it is \(36/77\). Each lies strictly between \(1/6\) and \(5/6\); thus the right-trefoil signature at this restricted character is \(-2\), by [Borodzik–Oleszkiewicz, Proposition 1.1](https://arxiv.org/pdf/1002.4500#page=1).

The reference in [Ruberman–Saveliev, Proposition 7.1 and its proof](https://arxiv.org/pdf/1303.2273#page=14), for genuine \(n/q\)-surgery on a knot in an arbitrary integral homology sphere is the invariant of positive \(n/q\)-surgery on the unknot in the same meridian character, minus the Tristram–Levine equivariant signature of the knot. The formula includes nontrivial roots among its characters: it uses the signature of the possibly degenerate twisted pairing, as in the stated proof, not a nonsingularity assumption on the Alexander specialization. The auxiliary surgery is in actual standard \(S^3\), so we can equivalently use [Toffoli, Propositions 2.10 and 4.30, and Corollary 2.11](https://doi.org/10.1017/S0013091522000153) there. In his notation \(L(s,q)\) has opposite orientation to positive unknot surgery, with the same actual meridian generator. Hence
\[
 \rho_B=-\sigma_{T_{2,3}}(\zeta_s^{15^{-1}})
                              -\rho_{\rm Toffoli}(L(s,q),\zeta_s^{15^{-1}}).
\]
For the two affine rows, \(45q\equiv1\bmod s\), so \(3q\equiv15^{-1}\bmod s\). For the exceptional row, \(3q\equiv-36\bmod77\), which is the same character up to inversion. Thus Toffoli's sawtooth lens formula uses \(k=3\) in all three cases. With \(2/3<q/s<1\), the three arguments \(q/s,2q/s,3q/s\) lie respectively in \((0,1),(1,2),(2,3)\). The lens value in his signs is
\[
  -4\!\sum_{\ell=1}^{2}((\ell q/s))-2((3q/s))=13-18q/s,\qquad
                         \rho_B=18q/s-11 ,
\]
where \(((x))=x-\lfloor x\rfloor-1/2\) for noninteger \(x\). In particular on the two affine rows \(\rho_B=21/5+2/(5s)\) and \(19/5+2/(5s)\), respectively; in the exceptional row \(\rho_B=323/77=21/5-2/(5s)\).

By the same lens formula the nontrivial character invariant of the actual \(N_A=L(5,2)\) up to orientation is \(\rho_A=\pm1/5\), allowing every possible mark and orientation. The positive original \(+5s\) unknot reference from Corollary 2.11, with meridian character \(\zeta_{5s}\), is \(-1+2/(5s)\). The APS invariant adds on the actual connected sum \(N_A\#N_B\), since the separating 1-handle cobordism extends these restricted characters and has zero twisted and ordinary signatures. Thus the actual original knot signature is
\[
                   \sigma_K(\zeta_{5s})=-1+2/(5s)-\rho_A-\rho_B .
\]
On the two affine rows it equals \(-26/5-\rho_A\) and \(-24/5-\rho_A\), respectively. The only integral value in either case is \(-5\), contrary to (3). In the exceptional \(s=77\) row, it is \(-26/5+4/(5s)-\rho_A\), which is not an integer for either sign of \(\rho_A\), so that row does not require (2) or (3).

This excludes non-left-orderable \(N_B\) in the stated actual mixed branch. It does not exclude any left-orderable infinite cap or identify the original ambient manifold.
