# The actual winding-seven quadrilateral swaps the fibre regions and fixes the marked six-dimensional block

Use the original simply connected genus-two primitive hyperbolic cuff branch at actual winding \(q=7\). By the [actual prism torsion roster](poincare-r03-the-actual-winding-seven-primitive-cuff-has-one-alexander-polynomial-left-by-prism-torsion.md) and [actual marked symplectic pencil](poincare-r03-the-actual-joined-klein-ribbon-gives-a-marked-symplectic-polynomial-pencil.md), the remaining data have determinant \(p=11\), fibre genus \(G=9\), actual family sizes \(5,9\), and projected six-dimensional block \(D\) with polynomials
\[
 P(t)=1+t+t^2-t^3+t^4+t^5+t^6,\qquad H(t)=-t-t^5.
\]
The genuine residual quadrilateral has the mixed fibre regions on opposite sides of the cut-open product. This gives a distinguished integral rank-two exchange inside \(D\) with a forced order-four linear composition and a primitive marked correction. It is a necessary marked normal form, not a realization or exclusion of the remaining branch.

## 1. Cut the actual strips and read the two painted sides of the remaining disk

Open the original mapping torus along its true fibre \(Q\). As in the [actual strip and quadrilateral proof](poincare-r03-the-actual-even-even-klein-fibre-ribbon-cannot-realize-equal-winding-and-fibre-genus.md), the real Klein surface cut on the fibre consists of the \(m-1+n-1=12\) strip disks and the one true residual quadrilateral disk \(\mathcal D\). The strips have one physical horizontal arc per lid and two actual spanning intervals in the side annulus. Parametrize that annulus so all disjoint true spanning intervals, including the four of \(\mathcal D\), are product fibres, extending its marking into a collar. Each strip disk gives a homotopy relative to endpoints between its lid arcs in the product base. The two disjoint systems of arcs with these same indexed endpoints are then isotopic simultaneously rel boundary: the proper-arc bigon criterion removes intersections of the systems, and the paired disjoint arcs then cobound the thin parallel rectangles. A corresponding isotopy on one lid extends through a collar, acting as the identity on the annular marking. In these coordinates the strips are isotopic to their matched vertical rectangles. To carry the whole disk system, push the comparison rims slightly parallel; after the standard innermost-circle cleanup, each matched strip and vertical disk, joined by its boundary collar, encloses the actual ball furnished by irreducibility of the fibre product. All other strip rims lie outside that boundary collar, hence no other disjoint strip is inside the ball. The disk pair parallelisms therefore give the simultaneous verticalization, carrying along the actual remaining \(\mathcal D\). These choices change only product coordinates, not the physical gluing, the actual named arcs, nor the indexed lid inclusions.

Cut off those vertical strips. The remaining product is \(Q'\times I\), where \(Q'\) has genus three and one boundary. For example, on the lid marked by \(a_1,b_1\) as the unused arcs, cap the old fibre boundary and consider the oriented ribbon of the \(12\) arcs \((a_2,\dots,a_m,b_2,\dots,b_n)\) cut away. Its two even skew intersection blocks have determinant one by the same Pfaffian computation as in the [symplectic pencil](poincare-r03-the-actual-joined-klein-ribbon-gives-a-marked-symplectic-polynomial-pencil.md), §1. The connected ribbon has no intersection radical, hence just one boundary. The surface left by cutting the old arcs is the genuine complement of that ribbon after shrinking the caps and rounding, so has one boundary and genus \(9-6=3\). This also identifies its integral symplectic homology with \(W_+^\perp\) in the capped fibre, where \(W_+=F(W)\) spans precisely these \(12\) marked arcs. The two original complementary regions on either lid are a once-holed torus \(S\) (mixed) and a twice-holed torus \(U_0\) (joined pure), by the [actual joined and positive-genus bounds](poincare-r03-the-actual-two-pure-klein-fibre-rims-always-join-in-the-simply-connected-primitive-branch.md).

The true disk \(\mathcal D\) is still proper in \(Q'\times I\). Cutting on it gives the same two genus-three handlebodies as [the real alternate splitting](poincare-r03-the-actual-klein-fibre-near-range-gives-a-second-genus-three-splitting.md), §1: cutting the actual \(Q,P\) in either order gives the same corner charts, and in the opposite order cutting \(P\) first gives precisely the original collared \(B\) cut on \(S,U_0\). In particular \(\mathcal D\) separates, and Mayer–Vietoris along this actual disk splits \(H_1(Q')\) integrally into the two genuine cut-handlebody homologies of rank three.

Specify which painted regions lie on each side. The four actual oriented fibre sides of \(\partial\mathcal D\), in cyclic order, are \(a_1,F(a_m),b_1,F(b_n)\) in their increasing arc directions; this is the [physical quadrilateral with the true one-step shift](poincare-r03-the-actual-even-even-klein-fibre-ribbon-cannot-realize-equal-winding-and-fibre-genus.md), §1. The mixed boundary circuit on either coherent fibre orientation traverses \(a_1,a_m,b_1,b_n\) each in its increasing direction: the real alternating odd-family face walk starts and ends each respective block with a forward passage. Thus the induced mixed-boundary directions agree with the chosen orientation of \(\partial\mathcal D\) on the two fibre arcs of each lid if both lids are given the **same fibre orientation**. Their induced orientations as boundary components of the product have opposite signs. For either actual cut handlebody, orient its boundary chain; the boundary of its part of the old product boundary has the opposite induced rim direction to its particular side of \(\mathcal D\). Thus a fixed side of \(\mathcal D\) sees the same relative direction in the actual *boundary* orientation at both lids. The mixed regions, which see opposite such directions, are on opposite sides. Equivalently the component with \(S\) on one lid contains \(F(U_0)\) on the other, and the component with \(U_0\) contains \(F(S)\). This is a signed locality test on the actual disk and not an assumption that its projected quadrilateral has disjoint sides in the base.

## 2. The actual marked integral subspaces and forced block

Use \(U=W^\perp\) and \(D=\operatorname{pr}_U F|_U\) from the pencil. On the marked \(Q'\) product complement the ambient capped-fibre lattice is \(W_+^\perp=F(U)\); projection to \(U\) on it is an integral symplectic isomorphism because it is \(D\circ F^{-1}\) there. It is the identity on the homology images of the original \(S,U_0\), which are disjoint from every ribbon core, not only the \(12\) removed ones. Thus the cut-disk direct summands map onto true rank-three integral summands of \(U\). Put \(S_*=\operatorname{im}H_1(S)\) and \(V=\operatorname{im}H_1(U_0)\) in \(U\). On the lid in product coordinates, the two remaining arcs cut \(Q'\) into \(S,U_0\); their two sides are on the mixed and pure faces respectively. Gluing these two genuine intervals back into a connected surface gives
\[
 0\longrightarrow H_1(S)\oplus H_1(U_0)\longrightarrow H_1(Q')
       \longrightarrow \mathbb Z\longrightarrow 0
\]
by Mayer–Vietoris (the two interval edges connect the two components). In particular the pure rim region has primitive rank-three image in its rank-three cut-handlebody summand, so equals that summand. On the other lid the same statement applies after projection using \(D\). The verified swap therefore gives
\[
 U=V\oplus D V,\qquad S_*\subset D V,\qquad D S_*\subset V .
\]

The true pure-boundary radical in \(V\) is generated by the actual alternating class \(R=R_A\) from the pencil, up to orientation; the boundary of a twice-holed torus is primitive and its two rim classes are opposite. Write \(R'=DR\). The form on each of \(S_*\) and \(T_*=D S_*\) is unimodular of rank two, and the radicals in \(V,DV\) are \(\mathbb ZR,\mathbb ZR'\). Thus \(V=T_*\oplus\mathbb ZR,\ DV=S_*\oplus\mathbb ZR'\) integrally. The two symplectic planes are orthogonal because \(S_*\perp V\) by actual disjointness on the first fibre. Both are orthogonal to \(R,R'\), by the two radical statements and \(D(S_*)\perp D R\). The coefficient of \(t^5\) in \(H(t)=\omega(D\,\operatorname{adj}(tI-D)R,R)\) is \(\omega(DR,R)=-1\), so \(\omega(R,R')=1\). These are exact pairings in the projected **same** actual capped fibre.

With respect to this splitting let \(A_0:S_*\to T_*\) be \(D|_{S_*}\), and let \(B_0:T_*\to S_*\) be the \(S_*\)-component of \(D|_{T_*}\); they are integral symplectic isomorphisms. Write \(D R'=w-R+hR'\) with \(w\in S_*\), \(h\in\mathbb Z\): there is no \(T_*\) component since \(DR'\perp D S_*\), and the coefficient \(-1\) follows from \(\omega(DR,DR')=1\). From \(\omega(Dy,DR')=0\) for \(y\in T_*\),
\[
 D x=A_0x,\quad D y=B_0y-\omega(B_0y,w)R',\quad D R=R',\quad D R'=w-R+hR'.
\]
Let \(C=B_0A_0\), and \(E(t)=\det(t^2 I-C)=t^4-\operatorname{tr}(C)t^2+1\). In \(tI-D\), eliminate the first two vector components \(S_*,T_*\). For a right side \(R\), write the unknown as \(x+y+aR+bR'\). Then \(t y=A_0x,\ t x-B_0y=bw,\ t a+b=1\). Hence
\[
  \omega(B_0y,w)=b\,\omega(C(t^2I-C)^{-1}w,w)
              =b\,t^2\,\omega(Cw,w)/E(t),
\]
using the two-dimensional adjugate and \(\omega(w,w)=0\). The last row is \(t b+\omega(B_0y,w)-a-hb=0\). The same elimination in the homogeneous matrix (its leading four-by-four determinant is \(E\)) yields
\[
 P(t)=E(t)(t^2-h t+1)+t^3\omega(Cw,w),\qquad
 H(t)=\omega\big(D\,\operatorname{adj}(t I-D)R,R\big)=-tE(t).
\]
For the second equality, the displayed equations give \(b=E/P\), and \(\omega((tI-D)^{-1}R,R)=-b\); replace \(D(tI-D)^{-1}\) by \(t(tI-D)^{-1}-I\).

Comparing the two already forced polynomials gives
\[
              \operatorname{tr}(C)=0,\qquad h=-1,\qquad \omega(Cw,w)=-1.
\]
Thus \(C^2=-I\) and the literal elements \(w,Cw\) form an integral symplectic basis of \(S_*\) with \(\omega(w,Cw)=1\). Taking \(A_0w,A_0Cw\) on \(T_*\) and the existing actual \(R,R'\) fixes the marked matrix of \(D\) by the displayed formulas. This is an integral statement on the projected action, not a claim that the mapping class, the ambient \(M\), or the original knot has been recognized.
