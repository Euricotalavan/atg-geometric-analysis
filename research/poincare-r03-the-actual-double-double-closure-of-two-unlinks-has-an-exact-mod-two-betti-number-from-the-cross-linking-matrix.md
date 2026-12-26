# The actual double-double closure of two unlinks has an exact mod-two Betti number from the cross-linking matrix

**R589 — ordinary Betti-number theorem, including the genuine trivial weight in the degree-thirty-six closure.** First for an actual connected oriented double-branched cover \(X\to M=S^2\times S^1\), branched over a nonempty genuine link \(L=L_1\sqcup\cdots\sqcup L_m\), choose arbitrarily oriented components and let \(d_\nu\in\mathbb Z\) be their actual homology classes in the chosen generator of \(H_1(M;\mathbb Z)\). Then
\[
 \beta_1(X;\mathbb F_2)=
 \begin{cases}
    m-1,&\text{at least one }d_\nu\text{ is odd},\\
    m+1-\epsilon,&\text{all }d_\nu\text{ are even},\
             \epsilon=\bigl(\sum_\nu d_\nu/2\bigr)\bmod2\in\{0,1\}.
 \end{cases}                                                     \tag{1}
\]
The second parity is orientation-independent, because changing the sign of an even \(d_\nu\) does not change its half modulo two. This formula concerns the genuine branch characters and actual compact manifold, and neither requires irreducibility nor asserts a prescribed manifold occurs with arbitrary choices of these integers.

For the actual disjoint-branch two-unlink pullback of the independently known sphere, use the genuine degree-thirty-six regular \(S_3^2\) closure \(R\) and its actual ordinary \(C_3^2\) quotient \(W=R/(A_3^{(1)}\times A_3^{(2)})\). Let
\[
    C=(c_{st})=\bigl(\operatorname{lk}(K_{1,s},K_{2,t})\bmod2\bigr)
                                    \in M_2(\mathbb F_2)
\]
be the actual cross-linking matrix of the two disjoint genuine two-component unlinks (ordinary signed linking reduced modulo two). Put \(o=\#\{\text{columns of odd sum}\}\), and \(r=1\) if a column is the vector \((1,1)^{\mathsf T}\), \(r=0\) otherwise. Then
\[
                         \boxed{\ \beta_1(W;\mathbb F_2)=5-o-2r.\ }       \tag{2}
\]
The same formula holds with rows in place of columns. In particular if the genuine degree-nine pullback \(Q\) is an integral homology sphere, the total of the four cross-linking parities is even, and
\[
             \beta_1(W;\mathbb F_2)=
                 \begin{cases}5,&C=0,\\3,&C\ne0.\end{cases}                \tag{3}
\]
Together with [the exact degree-thirty-six mod-two weight theorem](poincare-r03-the-actual-orthogonal-three-actions-of-a-two-unlink-pullback-have-an-exact-mod-two-weight-register.md), this determines the whole ordinary mod-two first Betti number of the actual \(R\):
\[
   \beta_1(R;\mathbb F_2)=
   \begin{cases}5,&C=0,\\3,&C\ne0,\end{cases}
       +2\bigl(\#\pi_0(p_1^{-1}K_2)+\#\pi_0(p_2^{-1}K_1)-4\bigr).        \tag{4}
\]
Each number in (4) uses the genuine supplied branch monodromy and linking markings. No underlying-source recognition, or existence of any prescribed contact diagram, is inferred.

## 1. Exact relative-chain calculation for a genuine double branch over the sphere bundle

Write \(k=\mathbb F_2\), and equivariantly triangulate the actual double action with the real fixed curves as a subcomplex, subdividing to remove cell inversions. The ordinary chain complex of the quotient is the coinvariant complex \(C_*(M;k)\). The genuine transfer of each nonfixed quotient cell, namely the sum of its two actual lifts, identifies the kernel of the quotient-cell chain map with \(C_*(M,L;k)\): these are exactly the two-element orbit kernel vectors, and actual fixed-cell terms in their lifted boundaries cancel in characteristic two. This gives a short exact sequence of ordinary chain complexes
\[
              0\longrightarrow C_*(M,L;k)\longrightarrow
 C_*(X;k)\longrightarrow C_*(M;k)\longrightarrow0.                      \tag{5}
\]
Use ordinary (not augmented) homology. With \(r_0=\operatorname{rank}(H_1(L;k)\to H_1(M;k))\), the real pair sequence gives
\[
   \dim_k H_1(M,L;k)=1-r_0+(m-1)=m-r_0,\qquad H_0(M,L;k)=0.
\]
We have \(r_0=1\) exactly when some actual \(d_\nu\) is odd; otherwise \(r_0=0\). With \(\delta:H_2(M;k)\to H_1(M,L;k)\) the connecting homomorphism of (5), its actual rank \(e\) is zero or one, and the sequence gives
\[
                         \beta_1(X;k)=m+1-r_0-e.                         \tag{6}
\]

We explain explicitly the geometric connecting class. The true ordinary double cover of \(M-L\) has a character \(w\in H^1(M-L;k)\) taking value one on every actual meridian. Let \(v\in H_2(M,L;k)\) be its relative dual. It can be represented by a genuine mod-two spanning surface \(V\) with one actual boundary copy of every component of \(L\). One real construction is to take the real line bundle of this ordinary two-sheeted character on the compact link exterior and a generic section. Its zero surface represents the dual class, since a transverse passage through the section's zero hypersurface reverses its sign. On each true peripheral torus first choose the boundary section with zero curve the primitive slope \(\lambda+w(\lambda)\mu\), where \(\mu,\lambda\) are actual meridian and any chosen framing longitude. Such a section is obtained by the sign trivialization of the real line bundle off this curve; the curve is exactly the dual on the torus, so crossing it reverses the fibre sign. Extend these boundary sections through a collar and then an arbitrary global section, made transverse only in the interior. The resulting proper zero surface has precisely the indicated actual torus boundary curves. Each such slope has longitude coefficient one, and its explicit radial framed annulus through the genuine solid-torus branch cap reaches the actual core, yielding \(V\). Smooth corners if necessary. It may be nonorientable; we use only its ordinary mod-two chain. In particular \(\partial v=[L]\) in \(H_1(L;k)\).

The complement of \(V\) in the ordinary cover exterior has its actual distinguished sign trivialization by the nonvanishing section. A transverse passage through \(V\) exchanges the two ordinary sheets. Take a genuine sphere \(S^2\times\{x\}\) transverse to \(V\) and to its genuine ends on \(L\), and subdivide the sphere and the defining chains along the actual intersection arcs and circles. Represent the fundamental cycle of this sphere by an actual lifted chain using the distinguished sign side in every cut region. On a shared boundary lying off the cut the two ordinary faces cancel in this lifted chain. Along the actual cut the two chosen lifted regions have opposite sheet markings, so their two boundary terms together are precisely the genuine transfer of that cut edge. At a real branch contact the cut ends at the actual fixed curve; it is exactly a relative end in \(C_*(M,L;k)\). This proves the identity
\[
                      \delta([S^2])=[S^2]\cdot v
                                    \quad\text{in }H_1(M,L;k),           \tag{7}
\]
the ordinary mod-two intersection product, with its relative endpoints. Equivalently (7) is the relative intersection with the genuine cover-character dual; the preceding chain argument verifies the connecting map for the actual covering, including the branch points. Its boundary in \(H_0(L;k)\) is therefore the vector \((d_\nu\bmod2)_\nu\) of true sphere intersections with the actual link components.

If \(r_0=1\), that boundary is nonzero and \(e=1\). Suppose now all \(d_\nu\) are even. In this case \(H_1(M;k)\) injects into \(H_1(M,L;k)\). The vanishing actual boundary of (7) makes \(\delta([S^2])\) a class in this one-dimensional injected subspace. To test it, let \(\alpha\in H^1(M;k)\) be the dual generator, and choose a relative lift \(\alpha'\in H^1(M,L;k)\) (it exists since \(\alpha|_L=0\)). Evaluation of \(\alpha'\) detects precisely the coefficient of the injected \(H_1(M;k)\) generator, since its restriction to absolute cycles equals \(\alpha\). By ordinary cap/intersection compatibility and (7),
\[
 \langle\alpha',\delta([S^2])\rangle
    =\langle\alpha'\smile\alpha,v\rangle
    =\langle(\alpha')^2,v\rangle
    =\langle\beta_2(\alpha'),v\rangle.                                   \tag{8}
\]
Here the square is the ordinary relative cup product of the same degree-one class, and \(\beta_2\) is the relative Bockstein for
\(0\to\mathbb F_2\to\mathbb Z/4\to\mathbb F_2\to0\).
For clarity the last equality follows already on simplicial cochains: a relative mod-two degree-one cocycle has a \(0,1\)-valued integral lift zero on the actual \(L\)-subcomplex, and on an oriented \(2\)-simplex its coboundary divided by two modulo two is the product of its two successive one-edge values, since their sum has the prescribed parity on the long edge. Thus this is the precise degree-one Bockstein identity, not an integral squaring assumption.

Choose an ordinary integral one-cocycle \(\widetilde\alpha\) representing the actual \(S^1\)-generator. After adjusting it by an integral coboundary we may suppose its modulo-two reduction is literally the chosen representative of the relative class \(\alpha'\), using that their reductions represent the same absolute class. It is consequently even on all actual edges in \(L\). Take an integral cochain \(a\) lifting that same relative degree-one mod-two cocycle, zero on every \(L\) edge. Write \(\widetilde\alpha-a=2u\) for an integral one-cochain \(u\). Then \(da/2=-du\), so the modulo-two relative Bockstein in (8) is the relative coboundary of an extension of the mod-two restriction of \(u\) to \(L\), i.e. the connecting homomorphism from \(H^1(L;k)\) to \(H^2(M,L;k)\) applied to that restriction. The latter restriction is a cocycle and evaluates on the true oriented \(L_\nu\) as \(d_\nu/2\bmod2\), because \(a|_L=0\). Evaluation on \(v\) consequently equals evaluation of this restriction on \(\partial v=[L]\). This gives
\[
                 e=\langle\alpha',\delta([S^2])\rangle
                            =\sum_\nu d_\nu/2\bmod2
                      \quad\text{when }r_0=0.                           \tag{9}
\]
The first equality views the value in \(k\) as \(0\) or \(1\), as the image lies in the injected one-dimensional absolute homology line. Equations (6), (7) and (9) prove (1).

## 2. Apply to the real double-double branched quotient and compute actual branch classes

Use the genuine disjoint-branch \(R\) and its quotient identities from [the actual degree-thirty-six pullback construction](poincare-r03-every-actual-closed-oriented-three-manifold-has-a-degree-thirty-six-pullback-closure-with-two-known-sphere-intermediates-and-an-infinite-three-tower.md), §§1–2. Its true quotient \(W\) by the two free three-actions has deck \(C_2\times C_2\) over the independently known common sphere, with each branch unlink on its own sign factor, since the coordinate monodromies reduce to their separate sign characters. If we first quotient by the second sign factor, \(M\) is the actual ordinary double branch of the genuine first two-component unlink, hence is the independently computed \(S^2\times S^1\). The actual remaining map \(W\to M\) is a genuine connected ordinary double branch over the full actual inverse \(L\) of \(K_2\) under the genuine first double cover. This follows directly off the branch tubes from the subgroup covers, and on all actual tubes from the disjoint-branch local charts; there is no joint ramification point.

We check the orientation and integer class sum used in (1). Orient each actual inverse component by its genuine local ordinary covering of its oriented original \(K_2\) component. The first double-deck involution on \(M\) either interchanges two oriented degree-one elevations of such a component, or preserves its single oriented degree-two elevation. Its action on \(H_1(M;\mathbb Z)=\mathbb Z\) is \(-I\): the invariant rational first homology is zero because the actual quotient is the known sphere (ordinary finite-group averaging on equivariant quotient cells over \(\mathbb Q\)). Thus an exchanged pair has exact opposite integral classes, and a preserved oriented component has zero integral class, by torsion-freeness. In particular \(\sum d_\nu=0\) for these actual orientations, so the half-sum parity when all even is zero. Formula (1) becomes
\[
                             \beta_1(W;k)=m+1-2r_0.                    \tag{10}
\]

For exact evaluation of \(m,r_0\) from the actual pair of unlinks, label the two genuine first unlink meridians \(a,b\). Its ordinary unlink exterior group is free on these meridians. Imposing their meridian squares gives
\(\langle a,b\mid a^2=b^2=1\rangle=D_\infty\), with rotations generated by \(t=ab\). The actual completed first double branch \(M\) has group the sign-even kernel \(\langle t\rangle\) in this quotient: lift the actual ordinary meridional branch-free exterior and then kill each actual doubled meridian slope, precisely the genuine meridian-square relations. This also identifies the chosen generator of the actual sphere bundle up to its orientation.

Each genuine second component \(K_{2,t}\) is an ordinary loop in the complement of the first unlink. Let \(x\) be its accessed image in the preceding true infinite dihedral quotient, up to conjugacy. Its abelianization in \((C_2)^2\) is exactly the column \((c_{1t},c_{2t})\) of the cross-linking matrix, since these coordinates are the two actual meridian linking characters. If the column sum is odd, \(x\) is a reflection: the actual ordinary first double inverse has one connected degree-two component, whose loop lifts the square of \(x\), hence has \(d=0\). If the sum is even, \(x=t^h\) is a rotation: the actual ordinary inverse consists of two degree-one components with classes \(h,-h\), and the two entries of the column both equal \(h\bmod2\). It follows that \(m=4-o\), and \(r_0=r\) exactly as defined in (2). Inserting in (10) proves (2); exchange the two actual unlink factors for the row version.

If the actual degree-nine pullback is an integral homology sphere, [the genuine disk-contact parity theorem](poincare-r03-every-actual-integral-homology-sphere-two-unlink-pullback-has-even-total-disk-contact-and-a-nonstandard-source-needs-at-least-eight.md) gives even total contact for any actual disjoint spanning disk system of the second unlink transverse to the first. The parity of its crossings with each first component is exactly the corresponding entry of \(C\) (actual disk intersection computes linking), so the total matrix parity is even. The number of \(1\) entries is then \(0,2\) or \(4\). In the zero row \(o=r=0\); for exactly two \(1\)'s either they lie in one column (\(o=0,r=1\)) or in both (\(o=2,r=0\)); for four \(1\)'s \(o=0,r=1\). These exhaust all rows and prove (3). Finally the independently established actual weighted-register formula gives (4). This exact characteristic-two register does not use a rational averaging assertion for an even-order quotient. \(\square\)
