# The actual one-sided cap double has a marked reflection block and determinant

Use the genuine rank-\((g-1)\) opposite co-system in [the higher-genus marked cable chart](poincare-r03-an-actual-opposite-cosystem-gives-a-higher-genus-marked-cable-and-parity-gate.md). Its \(Z=C(f_C)\) is the actual closed one-sided cap with the orientation-double genus-\((g-1)\) level of the closed nonorientable base. Let \(X\) be the actual branched double of the original \(M\) along \(b\), and let \(\widetilde Z\) be the genuine unbranched double of \(Z\) obtained from the orientation character of its twisted base. Keep the actual \(p>0\) and true signed \(a=[f_C]_{m_C}\) of the cable chart. Then
\[
 \begin{cases}
 |H_1(\widetilde Z;\mathbb Z)|=\dfrac{|a|}{2p}|H_1(X;\mathbb Z)|,
       &a\ne0,\\[2mm]
 H_1(\widetilde Z;\mathbb Z)\cong \mathbb Z\oplus H_1(X;\mathbb Z),\quad p=1,
       &a=0.
 \end{cases}
\]
In the first case there is an exact comparison of the indicated actual homology groups after quotienting by marked cyclic subgroups of orders \(|a|/2\) and \(p\), respectively. This is a homology theorem for genuine covers of the displayed chart; it does not recognize either closed cap or certify finiteness of its fundamental group.

## 1. The physical double of the one-sided cap and its exact marked block

Use the actual complementary integral surface Lagrangians \(L_A,L_B\) of the original integral homology sphere. Choose a genuine basis \(d_1,\ldots,d_{g-1}\) of co-system rim classes in \(L_B\), and complete it by \(d_g\), the meridian of the actual cut solid torus \(V\) taken off the spots. This is an integral basis of \(L_B\) because the original handlebody is restored by the \(g-1\) genuine handles. Choose the pairing-dual basis of \(L_A\), using \(\omega(a_i,d_j)=\delta_{ij}\). By orienting the \(d_g\) rim appropriately, the first column-coordinate block of the physical class \([b]\) is then \(p e_g\) in \(L_A\) (the original \(b\) misses the actual first \(g-1\) rims and has winding \(p\) across the last true meridian). Its \(L_B\) block is \(2w\) for an integral primitive vector \(w\): the real base crosscap coordinates of \(q_A([b])\) are \(\pm2(1,\ldots,1)\), and \(q_A|_{L_B}\) is the actual integral isomorphism onto \(H_1(A)\). Write \(w=(w',w_g)\). The exact \(m_C\)-coordinate is \(a=\pm2w_g\), since quotienting \(H_1(A)\) by the first \(g-1\) actual rim images leaves \(q_A(d_g)\) as a generator of \(H_1(C)=\mathbb Z[m_C]\).

As in [the actual branched-double theorem](poincare-r03-one-actual-twisted-bank-determines-the-marked-opposite-bank-branched-double.md), the true \(A\) flip acts on the original level by \(\left(\begin{smallmatrix}-I&U\\0&I\end{smallmatrix}\right)\), where \(U\) is invertible over \(\mathbb Q\) since it is invertible modulo two, and the actual \(H_1(X)\) is \(\operatorname{coker} U\). Anti-symplecticity applied to pairs of the displayed \(d_i\) gives \(U=U^{\mathsf t}\). Fixing the actual \(b\) pointwise gives
\[
             Uw=p e_g,\qquad
             U=\begin{pmatrix}P&z\\ z^{\mathsf t}&t\end{pmatrix}.
\]
Here \(P\) is exactly the pairing matrix of the original \(\delta_i\) against the actual flipped \(\delta_j\), \(i,j<g\), up to the common sign from the order of the intersection pairing.

The actual \(Z\) is the orientable twisted interval bundle over the closed nonorientable \(N_g\) glued to the restoring genus-\((g-1)\) handlebody along the true horizontal orientation double \(\widehat T\). The bundle projection's orientation character is trivial on that **whole** horizontal, so it extends by zero over the restoring handlebody, by the van Kampen pushout along the actual boundary inclusions. Its connected two-sheeted cover replaces the twisted bundle by the product of \(\widehat T\) and an interval, and lifts the restoring handlebody to two copies, one on each physical horizontal. When the product is suppressed this is the genuine Heegaard double of the restoring handlebody glued by the boundary orientation-cover deck map. That deck map is the actual old \(r\) on \(T\), extended across the two real capping disks that it exchanges. One set of actual meridian rims is the capped \(\delta_i\), and the opposite is their deck images. Their pairings on \(\widehat T\) are the original \(\delta_i\)-against-\(r\delta_j\) pairings, since the curves remain in the old horizontal and capping its actual rims makes no intersection. The usual integral Heegaard Mayer–Vietoris quotient consequently gives \(H_1(\widetilde Z)=\operatorname{coker}P\): quotient first by the first meridian Lagrangian and use its pairing-dual coordinates to read the opposite meridian columns. This keeps the true marking, not just the genus of some other double.

## 2. Exact cyclic comparisons and degeneration

In \(\operatorname{coker} U\) the last marked generator \(e_g\) has order exactly \(p\): \(U^{-1}e_g=w/p\), and \(nw/p\) is integral exactly when \(p\mid n\) since \(w\) is primitive. Quotienting out that generator deletes the last row and keeps all the columns, so
\[
    H_1(X)/\langle[e_g]\rangle
      \ \cong\ H_1(\widetilde Z)/\langle[z]\rangle .
\]
If \(a\ne0\), \(w_g\ne0\), and \(P\) is invertible over \(\mathbb Q\): its determinant is the last diagonal entry of \(\operatorname{adj}(U)\), so \(\det P=(\det U)w_g/p\). From the first block equation \(Pw'=-w_g z\), the order of \([z]\) is exactly \(|w_g|=|a|/2\), since a multiple of \(w'/w_g\) is integral exactly for multiples of \(|w_g|\), again by primitivity of \(w\). This proves the exact cyclic comparison and the first displayed order formula.

If \(a=0\), the actual cable chart gives \(p=1\), while \(Pw'=0\) and \(z^{\mathsf t}w'=1\). Symmetry of \(P\) makes \(w'^{\mathsf t}\) an integral functional on \(\operatorname{coker}P\), taking \([z]\) to \(1\). It splits off the infinite cyclic subgroup generated by \([z]\); the quotient by that summand is \(\operatorname{coker}U\) by the marked comparison, since now \([e_g]=0\). This proves the second displayed assertion including genuine first Betti number one.