# The twice-holed-torus residual is resolved when its complement is an annulus

**Status:** independently reviewed exact topology and free-group argument; not a Lean-formalized result. The four-holed sphere residual and arbitrary high-genus complements are not addressed.

Use the actual residual word \(W_1=(1,-2,3,-4,2,-1,4,-3)\) with distinct visits and disjoint inverse-rectangle tags
\[
 g_1=(a,b),\quad g_2=(c,d),\quad g_3=(a^{-1},d^{-1}),\quad g_4=(c^{-1},b^{-1})
\]
from the [generic eight-edge filters](R196-disjoint-inverse-rectangles-generic-eight-reduction.md). The two trivial-register cuffs cap by real disks, leaving an embedded twice-holed torus Q as in the [regional topology proof](R195-eight-surviving-ribbons-regional-topology.md). Assume the complement of Q in the closed ambient \(\Sigma\) is an annulus. In particular this holds if \(\Sigma\) has genus 2: both remaining cuffs have nontrivial mixed registers in the disjoint-rectangle case, so no complementary component is a disk, and Euler characteristic zero with only two remaining cuffs forces one annulus. The result provides an actual common compression boundary, or a contradiction to the required onto \(\Phi\). It does not handle a non-annular complement or the other planar residual word \(W_0\).

## 1. The actual annular path and its two factor labels

Number the original directed arcs \(E_1,\ldots,E_8\) in the order above, cyclically. The uncapped cuffs are \(C_1=(E_1,E_5)\) based at vertex 1 and \(C_3=(E_3,E_7)\) based at vertex 3, with both boundary directions induced by Q. Their transports at the selected vertex references are
\[
 B_1=g_1^{-1}g_2^{-1}=(a^{-1}c^{-1},b^{-1}d^{-1}),\qquad
 B_3=g_3^{-1}g_4^{-1}=(ac,db).
\]
Fix a proper embedded arc T through the complementary annulus from the first cuff basepoint to the second. The endpoints are taken on the relevant cuff sectors of the original vertex disks. At both ends connect to the chosen vertex reference by short disk paths, so the transport \(t=(t_A,t_B)\) is measured in the same references as the displayed words. The genuine annular homotopy gives \(t B_3 t^{-1}=B_1^{-1}\): the two directions induced from Q face oppositely through the annulus. Write \(ac=r^m, db=s^n\) with \(m,n\ge1\) and primitive roots \(r,s\) (not proper powers) in the actual two free groups. These products are nonidentity because disjoint inverse rectangles have \(c\ne a^{-1}, d\ne b^{-1}\). Centralizers of these elements are their root cyclic groups, by translation on the corresponding axes in the Cayley trees. Therefore the two coordinates of the annular transport are exactly
\[
                      t_A=a^{-1}r^k,\qquad t_B=s^\ell
\]
for some integers \(k,\ell\): \(a^{-1}(ac)a=ca\), and the right conjugacy is a centralizer. Replacing T by an embedded annular arc with any additional signed winding around \(C_3\) multiplies its transport on the right by \(B_3^j\), shifting \((k,\ell)\) by \((jm,jn)\). Such an arc exists for every integer winding: in the annulus's real strip coordinate choose a single transverse monotone path between the appropriate endpoint lifts. It remains embedded on projection because the transverse coordinate is strictly monotone.

## 2. If \(m=1\) or \(n=1\), an actual once-crossing pair gives a common compression

Use the two genuine pure graph circuits from the regional proof:
\[
 A=(1,2,3,-6),\quad \beta(A)=1;\qquad
 B=(1,-4,7,8),\quad \alpha(B)=1 .
\]
If \(m=1\), wind T so \(k=0\), hence \(t_A=a^{-1}\). Return from vertex 3 to vertex 1 along the interior ribbon edge \(E_8\) of voltage \(g_1=(a,b)\), to obtain a genuine simple closed curve D with \(\alpha(D)=1\). Here and below a return-edge arc is finished by short routing arcs in the two vertex disks to the cuff endpoints of T. T is exterior to Q, so this part of D introduces no additional crossings. The return arc shares no edge with A. To count intersections in its disk sectors, the counterclockwise radial orders at vertices 1 and 3 are respectively
\((1,6,-8,-5)\) and \((3,8,-2,-7)\). The \(C_1\) opening is the wedge from \(-5\) to 1, and the \(C_3\) opening is the wedge from \(-7\) to 3. At vertex 1, A joins rays 1 and 6, and the return ray \(-8\) and \(C_1\) opening lie on the same side of that chord. At vertex 3, A joins rays 3 and \(-2\); the return ray 8 and \(C_3\) opening lie on opposite sides. Thus choose straight equivalent disk chords with **one transverse intersection at vertex 3 and no other one**. The boundary of the genuine one-holed torus neighborhood of A and D is a commutator killed by both factors, since one factor kills D and the other kills A. Its boundary is essential on the original closed genus-two surface.

If \(n=1\), instead wind T so \(\ell=0\), i.e. \(t_B=1\), and take the interior return path \((-2,5)\) from vertex 3 via vertex 2 to vertex 1. Its second-factor transport is \(d\,d^{-1}=1\). It uses no edge of B. At vertex 3, B connects rays 8 and \(-7\), putting return ray \(-2\) and the \(C_3\) opening on opposite sides. At vertex 2 the radial order is \((5,2,-4,-1)\): the return uses 2 and 5 while B uses \(-4,-1\), so the chords do not cross. At vertex 1 the return ray \(-5\) and the \(C_1\) opening are on the same side of B's chord between 1 and \(-8\). This gives one actual crossing with B and another once-punctured-torus boundary killed on both sides. Dehn's lemma gives the two original compressions in each construction. The bounded curve is not an assumed path in the original ribbon alone: it uses the actual complementary annulus.

## 3. If \(m,n>1\), the original product map cannot be onto

The actual loop set of Q and the stable loop T followed by the return \(E_8\) generate the full \(\pi_1(\Sigma)\), since \(\Sigma\) is Q with just one connecting annulus. This is the elementary van Kampen description, or collapse a proper spanning arc of the annulus to see the single new connecting generator. The homotopy labels of Q are generated within \(\langle g_1,g_2,g_3,g_4\rangle\) and \(E_8\)'s path label is \(g_1\) in the respective reference lifts. Thus onto \(\Phi\) requires
\[
 \langle a,r^m,r^k\rangle=F_A,\qquad
 \langle b,s^n,s^\ell\rangle=F_B.
\]
These are genuine rank-two free groups, since the annular complement to Q makes \(\Sigma\) genus 2. The first generated group is \(\langle a,r^{\gcd(m,k)}\rangle\), the second \(\langle b,s^{\gcd(n,\ell)}\rangle\). If a displayed gcd were greater than one, the abelianization columns of its two generators would have determinant divisible by that gcd and could not generate \(\mathbb Z^2\). So the gcds are one. The indicated pairs \((a,r)\) and \((b,s)\) generate and hence are actual free bases of the two rank-two groups.

Let
\[
               \Delta=\langle P,Q_0\mid P^m=Q_0^n=(P Q_0)^2=1\rangle,\qquad X_0=P Q_0 .
\]
This group is nontrivial. For a direct elementary witness, in \(\operatorname{SL}_2(\mathbb C)\) take the first matrix \(\operatorname{diag}(e^{i\pi/m},e^{-i\pi/m})\) and the second
\(\left(\begin{smallmatrix}x&1\\xy-1&y\end{smallmatrix}\right)\), with \(x+y=2\cos(\pi/n)\) and \(e^{i\pi/m}x+e^{-i\pi/m}y=0\). The two equations have a unique solution since \(m\ge2\), and the second matrix has determinant one and distinct eigenvalues \(e^{\pm i\pi/n}\). Their product has trace zero and determinant one, so its square is \(-I\). The projective images therefore satisfy all stated relations, and the first image is not the identity.

Define genuine homomorphisms \(f_A:F_A\to\Delta,\ f_B:F_B\to\Delta\) by the actual bases:
\[
 f_A(a)=f_B(b)=X_0,\qquad
 f_A(r)=P^u\quad(ku=1\bmod m),\qquad
 f_B(s)=Q_0^v\quad(\ell v=-1\bmod n).
\]
Since \(X_0^2=1\), one has \(f_A(c)=f_A(a^{-1}r^m)=X_0\) and \(f_B(d)=f_B(s^n b^{-1})=X_0\). Thus for each actual positive tag \(g_i\) its two coordinate images agree. The annular transport also agrees:
\[
       f_A(t_A)=X_0^{-1}P=Q_0^{-1}=f_B(t_B).
\]
This implies agreement on all Q loops and on the stable loop, because the return edge's label \(g_1\) agrees as well. Hence \(\Phi(\pi_1(\Sigma))\) would lie in the subgroup
\(\{(x,y):f_A(x)=f_B(y)\}\) of \(F_A\times F_B\). It is proper: \(f_A(r^k)=P\ne1\), so \((r^k,1)\) is not in it. This contradicts the onto product map from simple connectivity, without any conclusion about Poincaré assumed.
