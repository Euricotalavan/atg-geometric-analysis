# The genuine non-left-orderable infinite opposite has bounded homology at each fixed cone order

Use the original simply connected least-genus-three connected four-cuff planar chart with actual selected lens \(N_A=L(5,2)\) and infinite noncyclic actual opposite \(N_B\), whose true [three-hit Seifert fibration](poincare-r03-infinite-opposite-order-five-planar-cap-has-marked-two-three-seifert-filling.md) has base \(S^2(2,3,p)\), \(p\ge6\). Write \(s=|H_1(N_B)|\), positive, finite and coprime to five by the cyclic total cap homology. If \(\pi_1(N_B)\) is not left-orderable, then \(p\) is odd and
\[
                    s\ \le\ 6p(p+4)(10p+2)^2 .
\]
Thus at a fixed genuine \(p\) there are only finitely many possible homology orders in the non-left-orderable branch. No bound on \(p\), result for a left-orderable opposite, or realization assertion is made.

## 1. Actual labels and the central Schur coordinate

In this non-left-orderable branch the actual two Floer L-space ranks, positive-surgery orientation, hyperbolicity of the true exterior, and reducibility of the actual \(c\)-filling follow exactly as in [the cone-seven argument](poincare-r03-infinite-order-five-opposite-cone-seven-excluded.md), §1, without the later numerical restriction to seven. In particular \(n=5s=2g-1\) is odd by the true slope theorem and \(N_B\) is the reverse of its genuine negative-plumbing orientation \(B_-\), since a negative star on \(N_B\) would give the prohibited negative filling of the true sum with the lens. The actual normalized Seifert determinant \(s=|6p b+(3+2\beta_3)p+6\beta_p|\) shows \(s\equiv p\bmod2\), so \(p\) is odd. Let \(G\) be the **positive** integral matrix obtained by negating the actual negative star of \(B_-\), with central coordinate \(0\), actual central weight in \(G\) equal to \(e\), and write \(R\) for its rank. Its legs correspond to the fractions \(2/1,3/\beta_3,p/\beta_p\), with each entry at least two. The determinant recurrence for a leg of length \(k\) gives numerator at least \(k+1\). Hence \(R\le 1+1+2+(p-1)=p+3\). Its exact central Schur complement is \(e-\frac12-\frac{\beta_3}3-\frac{\beta_p}p=s/(6p)\).

For each odd \(q\) with \(1\le q\le n\), let \(i_q=(n-q)/2\) be the genuine centred surgery label. In the actual opposite summand, pass to the corresponding label of \(B_-\) and choose a maximizing characteristic covector \(u_q\) in the true [negative plumbing correction term formula](https://arxiv.org/pdf/math/0203265#page=6), Corollary 1.5. The star has at most one bad vertex, since every noncentral vertex has weight at most \(-2\) and valence at most two, so that formula applies. Denote by \(C_q\) the sum of the three positive dual leg norms and set
\[
 D_q=s(G^{-1}u_q)_0,\qquad
              u_q^{\mathsf T}G^{-1}u_q=C_q+\frac{D_q^2}{6ps}.
\]
These are actual coordinates: the block inverse along the central vertex gives \(D_q=6p\) times the central evaluation plus the three edge-adjacent leg inverse-row contributions. The leg determinants \(2,3,p\) show \(D_q\in\mathbb Z\) and \(30p C_q\in\mathbb Z\); the norm term follows from the exact Schur complement just stated.

The meridional spin-centred labels on \(N\) restrict to the true opposite labels by projecting the old meridian generator onto the \(C_s\) factor, as in [the marked finite three-hit label argument](poincare-r03-order-five-finite-three-hit-opposite-excluded-in-both-orientations.md), §1. Both orders are odd, so their spin origins are unique; orientation reversal to \(B_-\) preserves the affine identification up to a common sign. Since \(i_q-q i_1=n(1-q)/2\equiv0\bmod s\), the actual boundary first Chern classes of \(u_q\) and \(q u_1\) agree on \(B_-\). The true star has \(H_1(P_-)=0\), so its boundary cohomology is the genuine cokernel of its intersection matrix. Hence \(u_q-q u_1\in G\mathbb Z^R\), with the sign of the matrix irrelevant, giving the crucial one-phase congruence
\[
                              D_q\equiv qD_1 \pmod s .
\]
There is no independent relabelling at different values of \(q\).

## 2. The size and divisibility contradiction for large \(s\)

The [signed Euler transport](poincare-r03-both-lens-planar-cap-closed-by-definite-and-euler-transport.md), §1 in its general L-space application, and true connected-sum correction additivity give the exact marked term
\[
 \frac{R-C_q-D_q^2/(6ps)}4
     =d(B_-,i_{q,B})
     =\frac14-\frac{q^2}{20s}+2T_{i_q}+d(N_A,i_{q,A}).
\]
Here \(T_{i_q}\) is a positive integer and the genuine \(L(5,2)\) values are \(0,\pm2/5\) in either orientation. At \(q=1\), multiply the displayed equality by \(120ps\) and reduce modulo \(s\). This is integral because \(30p C_1\) is integral and the lens term has denominator dividing five. It gives \(5D_1^2\equiv6p\bmod s\). If \(s>6p\), the integer \(5D_1^2-6p\) is greater than \(-s\); it cannot be zero because \(p\) is odd, so \(6p\) has 2-adic valuation one whereas a nonzero \(5D_1^2\) has an even 2-adic valuation. Since it is a multiple of \(s\), it follows that \(D_1^2\ge s/5\).

Put \(q=10p+1\), an odd integer. Suppose for contradiction that \(s>6p(p+4)(q+1)^2\). This assumption implies \(s>6p\), \(s>q^2\), and \(n=5s>q\), so both \(i_1\) and \(i_q\) are in the actual centred range. The preceding exact \(d\)-identity bounds \(d(B_-,i_{j,B})\) below by \(37/20-j^2/(20s)\) for \(j=1,q\). Together with \(C_j\ge0\), this gives
\[
                    D_j^2\le 6ps(R+1)\le6ps(p+4)
                         \qquad(j=1,q).
\]
In particular
\[
           |D_q-qD_1|\le(q+1)\sqrt{6ps(p+4)}<s .
\]
The exact congruence in §1 therefore forces \(D_q=qD_1\) over the integers. But \(D_q^2=q^2D_1^2\ge q^2s/5>6ps(p+4)\), since \(q^2>30p(p+4)\) for \(p\ge6\). This contradicts the upper bound and proves the asserted necessary estimate. No actual filling operation has been replaced by an abstract change of plumbing or Seifert slope.
