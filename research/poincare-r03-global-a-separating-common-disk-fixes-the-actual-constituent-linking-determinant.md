# A separating common disk fixes the actual constituent linking determinant

Use the genuine rank-two reciprocal chart \(M=E\cup_TW\), with the separate constructed auxiliary \(S^3=W\cup_TN(\Gamma)\). Assume an actual separating essential simple rim \(\delta\) bounds a true disk on both \(E\) and \(N\). This does not assume the longitudinal lattice. The true handle transfer and separating cut argument of [the common-compression theorem](poincare-r03-global-rank-two-longitudinal-common-compression-preserves-the-actual-constituent-meridians.md), §1, independent of its kernel-equality premise, gives two actual cut exteriors \(X_i\), the two genuine auxiliary solid tori \(N_i\), and the same marked \(W[\delta]\) in both sewings. In the known auxiliary \(S^3\), \(W[\delta]\) is the actual exterior of their two oriented core knots \(K_1,K_2\).

Use the basis of \(R/D\) given by the actual meridians of those two auxiliary constituents with the orientations specified below, and write the [actual symmetric framing form](poincare-r03-global-the-original-planar-exterior-has-an-exact-symmetric-longitudinal-matrix.md) as
\[
                           L=\begin{pmatrix}a&b\\ b&d\end{pmatrix}.
\]
Let \(\ell\) be the signed actual linking of the two constituents in the matched auxiliary orientation. Then necessarily
\[
                              b+\ell\det L=0.
\]
Moreover the actual primitive homological meridian of each \(X_i\) is determined by \(L\) and these marked longitudes. In the algebraically split case, \(b=0\) and they are exactly \(m_1+a\lambda_1\) and \(m_2+d\lambda_2\). No such common disk, split link, or exterior solid torus is asserted to exist.

## 1. Match the honest auxiliary link basis to the original graph basis

In this separate auxiliary sphere choose the orientation so the boundary orientation of its actual \(A\)-star ball is **opposite** the transported original \(\Sigma\) orientation on \(S\). At a true edge spot its graph edge points \(A\to B\), out of that ball. The corresponding positive transverse disk is therefore oriented by the boundary orientation of that auxiliary ball. This is exactly the spot orientation whose boundary equals the coherent old rim orientation of \(S\): removal of the spot reverses its boundary orientation relative to the original \(\Sigma\). Thus on every actual old rim, evaluation against a graph cycle agrees with its positive linking number with that cycle in the chosen auxiliary \(S^3\), by the true transverse spot disk. This matches the signs simultaneously on the named edge cochains, not separately for the two constituents. Linking of a rim in \(W\) with a cycle in \(N\) depends only on the cycle's \(H_1(N)\) class, since homologous cycles in \(N\) differ by a chain on the side disjoint from the rim.

The separating cut in \(N\) gives \(H_1(N)=H_1(N_1)\oplus H_1(N_2)\) by its real joining 1-handle. Orient each \(K_i\) to represent an oriented generator \(v_i\) of its summand, and let \(m_i\) be its positive meridian in the chosen auxiliary orientation. Give its preferred longitude \(\lambda_i\) the same core direction. The actual separating common rim is null in \(H_1(T)\), so attaching its genuine 2-handle induces \(H_1(W)\cong H_1(W[\delta])\). This identifies the old \(R/D\) coordinate of a loop on a compressed torus with its actual inside link-exterior class: the loop lifts off the actual cap disk into the corresponding old subsurface of \(T\), and capping only changes it by the old separating rim, zero on homology. The matching \(H_1(N)\) coordinate is unchanged through the real joining handle for the same reason. The true positive meridians \(m_i\) therefore give the basis of \(R/D\) dual to the \(v_i\), by the genuine auxiliary linking computation. In the \((r,z)\) notation of [the actual boundary framing formula](poincare-r03-global-the-actual-reciprocal-boundary-map-is-a-framing-minus-edge-chain.md), this gives
\[
 r(m_i)=m_i,\quad z(m_i)=0,\qquad
 r(\lambda_i)=\ell m_j,\quad z(\lambda_i)=v_i \quad(i\ne j).
\]
Indeed each preferred longitude has zero self-linking, and inside the actual \(N_i\) it is homologous to its real oriented core. Its linking with the other disjoint core is the same as that core's linking with \(K_i\). This is the linking coefficient of the true preferred longitude, not a surface-framed substitute.

## 2. Compute the outside lines and the two actual slopes

The separating common disk cuts \(E\) into its two genuine pieces: as in the common-compression theorem, \(H_2(E)=0\) by original homology and the actual separating rim gives a zero relative disk class, forcing a separating disk. The true restoration joining handle gives \(H_1(E)=H_1(X_1)\oplus H_1(X_2)\). Each \(X_i\) has single torus boundary and is connected orientable, hence has first Betti number at least one by the boundary Euler characteristic and duality. The sum is free of rank two by the actual original Mayer–Vietoris theorem, so \(H_1(X_i)=\mathbb Z\) for each. The two compressed boundary tori decompose \(H_1(T)\) integrally as in the common-compression theorem, with each block going into the corresponding genuine \(H_1(X_i)\). Since \(H_1(T)\to H_1(E)\) is onto, each block maps onto its actual summand.

In the \(v_1,v_2\) coordinates, the signed original boundary formula \(i_{E*}={\cal L}(r)-z\) now gives the columns
\[
 \begin{array}{c|cc}
   &i_{E*}[m_i]&i_{E*}[\lambda_i]\\ \hline
  i=1&(a,b)&(\ell b-1,\ell d)\\
  i=2&(b,d)&(\ell a,\ell b-1).
 \end{array}
\]
Both columns in a row actually lie in the same primitive rank-one summand. Their \(2\times2\) determinant is zero; the first row gives \(\ell(ad-b^2)+b=0\), and the other gives its negative. More precisely expressing the two columns of row \(i\) as \(g_i\) and \(k_i\) times a primitive generator of their common actual summand gives \(\gcd(g_i,k_i)=1\), by the actual surjection. Its homological meridian is therefore the primitive slope \(k_i m_i-g_i\lambda_i\), as an unoriented slope. This includes a zero column, and is an actual necessary slope if \(X_i\) is a solid torus. For \(\ell=0\) the off-diagonal \(b\) vanishes and the displayed nonzero longitude columns immediately give the two stated slopes. If \(\det L=0\), it also follows that \(b=0\); in the rank-one case precisely its zero diagonal row has actual kernel \(m_i\), regardless of the other surgery.

For a genuinely split auxiliary link and original \(\pi_1(M)=1\), each nontrivial actual constituent forces the associated \(X_i\) to be a solid torus by the actual split sphere/free-product and torus-amalgam argument of [the common-compression theorem](poincare-r03-global-rank-two-longitudinal-common-compression-preserves-the-actual-constituent-meridians.md), §2. Here \(\ell=0\), so its true capped gluing in the split sphere decomposition is \(m_i+L_{ii}\lambda_i\) surgery on that actual knot in a separately known \(S^3\). For a nontrivial knot only its meridional surgery can have trivial group by the [CGLS and Kronheimer–Mrowka inputs](poincare-r03-global-four-holed-connected-complement-reciprocal-piece-is-a-marked-two-bridge-unknot-in-the-trivial-group-case.md), §3. Hence its \(L_{ii}=0\). If both actual split constituents are nontrivial, this forces the entire actual \(L=0\) and both original capped gluings are standard \(S^3\). The formula does not force a non-split link to be split, or give the corresponding closed recognition for a boundary-incompressible \(X_i\) attached to an unknotted constituent.