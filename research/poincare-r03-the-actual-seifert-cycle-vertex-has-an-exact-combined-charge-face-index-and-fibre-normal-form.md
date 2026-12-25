# The actual Seifert cycle vertex has an exact combined-charge face index and fibre normal form

Keep the [actual combined cone and outward charge register](poincare-r03-actual-seifert-vertices-have-a-combined-cone-and-outward-filling-charge-register.md), but let \(P\) be the **actual individual Seifert cycle vertex** of its true cycle block \(W\). Use **all** its genuine exceptional orders \(a_j>1\) and **every** outgoing tree \(X_i\) attached directly to that vertex (entire outward components, not just adjacent single vertices). These, joined to the genuine \(P\), exhaust the actual \(W\) after cutting the two genuine cycle boundary tori. For each branch keep the actual transported fibre and section \((u_i,v_i)\). Write \(H_1(X_i)=\mathbb Z w_i\), \([u_i]=n_iw_i\), \([v_i]=m_iw_i\), \(\gcd(n_i,m_i)=1\), and \(N_i=|n_i|\), with zero denoting the actual infinite cyclic fibre-filling charge.

Denote the true regular fibre in \(P\) by \(h\), its image in \(H_1(W)\) by \(H\), and the oriented section loops on its two actual cycle faces by \(v_-,v_+\). For
\[
         A_{\rm ch}=\bigoplus_j C_{a_j}\oplus\bigoplus_i C_{N_i},
         \qquad C_0=\mathbb Z ,
\]
the actual homology quotient has the exact form
\[
 \begin{split}
 H_1(W)/\langle H\rangle&=\mathbb Z[v_-]\oplus A_{\rm ch},\\
 H_1(W)/\operatorname{im}H_1(T_-)&=A_{\rm ch}
       =H_1(W)/\operatorname{im}H_1(T_+)
       \quad\text{up to the indicated choice of integral coordinates}.
 \end{split}                                                          \tag{1}
\]
If all \(N_i>0\), put \(D=\prod a_j\prod N_i\) (empty product one). Then the actual common positive face index \(M\) equals \(D\) **exactly**, and the actual fibre vector has divisibility exactly \(D\) in \(H_1(W)=\mathbb Z^2\). There is a genuine integral basis \(z=H/D,\ [v_-]\) in this target in which the two marked face maps in the oriented bases \((h,v_-),(h,v_+)\) have matrices
\[
    \begin{pmatrix}D&0\\0&1\end{pmatrix},\qquad
    \begin{pmatrix}D&-m\\0&-1\end{pmatrix},
        \qquad \gcd(m,D)=1.                                           \tag{2}
\]
Here oriented sections may be chosen once from the actual planar base; \(m\) is their actual signed homological offset, not an arbitrarily chosen filling parameter.

If some \(N_i=0\), it is the unique zero charge, there are no genuine cone orders, and every other \(N_i=1\). Then \(H=0,\ M=0\), and the two actual section images \([v_-],[v_+]\) are an integral basis of \(H_1(W)\); the actual kernels of both rank-one face maps are the respective primitive true fibre lines. Conversely \(M=0\) is possible only in this indicated zero-charge case. This is an exact homological normal form for this supplied real cycle Seifert parent with arbitrary attached trees, not a recognition of the block from this algebra or an equality for its gauge rank.

## 1. The whole actual branch side and one actual port

Cut the true canonical cycle. At the chosen cycle vertex \(P\) there are exactly two genuine cycle face occurrences (possibly the two occurrences of a single loop edge). All other incident edges in its block are outward separating bridges. Cutting those edges disconnects their actual entire trees \(X_i\), since the real graph of the block is a tree. Thus the actual \(W\) is exactly the graph of spaces with central genuine \(P\) and all these actual \(X_i\), with one real torus attachment apiece; the two cycle face tori are left as the actual boundary of \(W\).

The separating homology theorem of the [branch comparison, §1](poincare-r03-an-actual-two-cone-near-side-transfers-finite-quotients-of-its-outward-fibre-filled-branch.md#1-the-actual-outward-boundary-and-its-homology) applies to every actual \(X_i\) regardless of the cone count of \(P\). It gives the displayed integral cyclic basis and the coprime coefficients of the transported actual boundary slopes. The actual canonical theorem gives \(P\) a planar orientable base. Remove the real fibred-solid-torus neighborhoods of its exceptional fibres to choose the standard actual fibre and sections for this circle fibration over a compact planar surface with boundary; this bundle is a product (its obstruction group in degree two is zero). The homology presentation of \(P\) has the generators \(h\), exceptional loop lifts \(x_j\), the two true cycle boundary section generators \(v_\pm\), and its sections \(s_i\) at the genuine outgoing edges. The cone relations have form \(a_j x_j+b_j h=0\); the ordinary oriented base-boundary relation is
\[
                  v_-+v_++\sum_i s_i+\sum_j x_j = b h
\]
for some integral section conventions and orientations. To see this directly, in the actual product after deleting the exceptional neighborhoods the sum of boundary sections vanishes for the planar base. An arbitrary chosen transverse boundary section differs by a fibre twist, producing the right-hand integral multiple; the actual exceptional solid-torus meridian slopes give the indicated \(a_j,b_j\) relations.

The actual star graph \(P\cup X_i\) has no first graph homology. Its integral \(H_1\) Mayer–Vietoris presentation therefore joins this genuine homology group of \(P\) to all the actual \(\mathbb Z w_i\), identifying \(h\) with \(n_i w_i\) and \(s_i\) with \(m_i w_i\) at each actual outward edge. Use the marked bases transported consistently from \(P\); signs of \(n_i,m_i\) account for the true gluing. No internal JSJ edge within a chosen \(X_i\) is once more killed: its whole actual cyclic homology is the summand in this true edge presentation. The orientation of \(h\) is the same at all actual ports by genuine fibre transport. This gives an exact abelian group presentation of \(H_1(W)\).

Now impose \(H=0\). The real cone relations become \(a_j x_j=0\); each outgoing relation becomes \(n_i w_i=0\). Substitute \(s_i=m_iw_i\) by its specified true relation. The single base-boundary relation eliminates \(v_+\) with coefficient one, leaving \(v_-\) free and exactly the independent indicated cyclic cone and charge factors. It also records
\[
                 [v_+]=-[v_-]-\sum_j x_j-\sum_i m_i w_i
                 \quad\text{in }H_1(W)/\langle H\rangle .              \tag{3}
\]
This proves the first equality of (1). Killing also the first actual port section \(v_-\) gives exactly \(A_{\rm ch}\); alternatively eliminate \(v_-\) and leave \(v_+\) free to obtain the same second-port quotient. This proves (1) at either genuinely distinct boundary occurrence, including the loop case. It is not a merely rational calculation or an inference from the absence of cycles among homology generators.

## 2. Integral index, fibre vector and marked offset

The actual [block index theorem](poincare-r03-the-actual-jsj-torus-cycle-has-parity-marked-block-ranks-and-exponential-zero-rank-even-at-zero-alexander-ends.md) gives \(H_1(W)=\mathbb Z^2\); the two genuine face maps have common absolute determinant \(M\) when rank two, and \(M=0\) when rank one. Their two images generate this actual \(\mathbb Z^2\), because their joint peripheral-killed quotient \(Q_W\) is perfect. After killing \(H\) and the first port section, (3) must therefore generate the entire cyclic direct sum \(A_{\rm ch}\) by the actual remaining section.

If all charges are positive, \(A_{\rm ch}\) is finite of order \(D\). In (1), the quotient of \(H_1(W)\) by its first port image therefore has that exact finite order, so \(M=D\) (and the same for the other true port). Also (1) with only \(H\) killed has free rank one and torsion of order \(D\). Thus \(H\ne0\) and the elementary Smith calculation of a single vector in \(\mathbb Z^2\) shows that its divisibility is exactly \(D\). Let \(z=H/D\) be the uniquely defined primitive vector with this oriented equality. The free summand generated by \([v_-]\) in the first equality of (1) means precisely that its image generates \(H_1(W)/\mathbb Z z\): the latter is the free quotient obtained by killing the torsion after killing \(H\). Thus \((z,[v_-])\) is an integral basis. Equation (3), followed in this torsion-free basis, gives \([v_+]=-[v_-]-m z\) for an integer \(m\). Its image generates \(H_1(W)/\langle H,[v_-]\rangle=C_D\), so \(\gcd(m,D)=1\) (for \(D=1\) this is automatic). This is the pair of true matrices (2). The finite direct sum \(A_{\rm ch}\) being cyclic also yields the actual combined pairwise coprimeness of the genuine nonunit orders and charges.

If one charge is zero then \(A_{\rm ch}\) has a free cyclic summand. The first equality of (1) has free rank at least two; since \(H_1(W)\) is free rank two, it follows that \(H=0\) and the quotient is the actual whole free rank-two homology. In particular \(A_{\rm ch}\) has exactly one infinite cyclic summand and no nontrivial finite summand, giving precisely the stated zero case. In (3) the only surviving additional term is \(\pm w_i\) of the unique \(N_i=0\) branch: its coefficient \(m_i=\pm1\) since \(\gcd(0,m_i)=1\). Therefore the two genuine section images form an integral basis of \(H_1(W)\), while the fibre maps to zero. This gives both exact fibre kernels and \(M=0\). Conversely when every charge is finite positive (including when there are none), the first case already gave \(M=D>0\). There is no new conclusion about the underlying topology, or a gauge rank from this purely homological computation.