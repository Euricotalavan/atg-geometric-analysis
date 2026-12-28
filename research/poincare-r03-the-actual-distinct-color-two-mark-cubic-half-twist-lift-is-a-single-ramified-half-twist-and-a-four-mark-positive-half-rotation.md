# The actual distinct-color two-mark cubic half-twist lift is a single ramified half-twist and a four-mark positive half rotation

**R676 — exact local marked braid, not merely the ordinary disk-isotopy class.** Supply any genuine connected simple threefold branched surface map \(p:F_g\to S^2\), and an actual embedded lower arc \(\gamma\) between two distinct branch values, with interior disjoint from every branch value. Assume the two actual transpositions transported in one small disk neighborhood \(D\) of this arc are distinct. Let \(\tau_\gamma\) be the genuine positive lower half-twist supported in \(D\), with sign convention counterclockwise orientation in an oriented disk coordinate. Then \(\tau_\gamma^3\) has a genuine compatible lift supported in the actual full inverse \(E=p^{-1}(D)\), the latter a known embedded disk. Its ordinary identity isotopy can be chosen inside that actual disk, stationary on its boundary, and the **full four-mark braid in \(E\)** is the positive half rotation of the actual four marks in interval order
\[
                  J_1,\ R_2,\ R_1,\ J_2
\]
or the reversed interval order, depending on the endpoint names. In particular, after forgetting the two singleton marks, the actual marked upper map is precisely **one positive half-twist**, not its cube and not an arbitrary odd power, about the genuine ramified-to-ramified middle edge of \(p^{-1}(\gamma)\). The analogous conclusion holds with all signs reversed for the inverse cube. We use no nonlocal source or ambient bank claim.

## 1. The genuine actual local polynomial model and the lifted middle edge

Inside the actual \(D\), the two distinct transported transpositions generate \(S_3\). The genuine preimage is therefore connected, its boundary is a single circle of ordinary degree three (the product of the two transpositions is a three-cycle), and its Euler characteristic is \(3-2=1\). It is an actual known disk. The full inverse of the genuine arc \(\gamma\) is a connected three-edge path: at each endpoint one actual ramified point of valence two and one singleton point of valence one; the shared moving sheet of the two distinct transpositions joins the two ramified points by the middle edge, and the other two true lifted intervals join the two singletons to the opposite ramified endpoints. This can also be read off by cutting the actual disk along the branch arc and gluing its literal ordinary sheets. In particular the two ramified points and middle edge in this actual preimage have no extra marked points on their interiors.

Use the elementary polynomial
\[
                         P_0(z)=z^3-3z .
\tag{1}
\]
Its two actual simple critical points are \(+1,-1\), with values \(-2,+2\); the singleton points over these values are \(-2,+2\) respectively, as follows by factoring the corresponding cubic with its double root. The actual inverse of the real interval \([-2,2]\) is just the real path \([-2,2]\) with its three indicated edges and vertices: for a real regular value in \((-2,2)\) the cubic has three real roots, one in each of those intervals. There are no other inverse intervals by degree three. The local monodromies over the two values are distinct transpositions since their product about the two values gives the genuine degree-three boundary monodromy at infinity. Take a target closed Euclidean disk \(D_L=\{|w|\le L\}\) for \(L\) sufficiently large, and its connected inverse \(E_0=P_0^{-1}(D_L)\). It too is a known disk by the same orbit/Euler/boundary calculation.

Choose an actual oriented disk pair homeomorphism from \(D,\gamma\) to \(D_L,[-2,2]\), carrying its labelled endpoints as indicated. The genuine degree-three local covers are equivalent over this pair marking: any ordered pair of distinct transpositions is simultaneously conjugate to any such ordered pair in \(S_3\), so their actual ordinary punctured disk path monodromies coincide after one true sheet renaming. Lift the ordinary pair marking and uniquely complete at both actual normal index-two and index-one points. This produces an oriented actual cover equivalence \(E\cong E_0\), carrying the true middle edge and all four inverse marks to the polynomial interval model. No change of the actual cover outside the disk is involved. It suffices to calculate this polynomial disk lift and then transport it back.

## 2. A genuine polynomial family yielding the actual cube

Set
\[
 P_t(z)=z^3-3e^{2\pi\mathrm i t}z,\qquad
 P_t(e^{\pi\mathrm i t}z)=e^{3\pi\mathrm i t}P_0(z),
 \qquad 0\le t\le1 .
\tag{2}
\]
Thus the actual disk \(E_t=P_t^{-1}(D_L)\) equals \(e^{\pi\mathrm i t}E_0\), and \(P_1=P_0,E_1=E_0\). The actual critical points at time \(t\) are \(\pm e^{\pi\mathrm i t}\), with actual singleton points \(\mp2e^{\pi\mathrm i t}\); their critical values are \(\mp2e^{3\pi\mathrm i t}\). In particular the **actual two lower branch values** rotate by \(3\pi\), whereas all four indicated inverse marked points rotate by \(\pi\).

Choose an actual smooth radial cutoff \(\chi(r)\), equal to one on a closed target subdisk of radius \(L_0>2\) and zero near the outer boundary of \(D_L\). The positive target disk isotopy
\[
                        \phi_t(w)=e^{3\pi\mathrm i t\chi(|w|)}w
\tag{3}
\]
fixes its boundary throughout. At its endpoint \(\phi_1\) is indeed the positive cube of the lower half-twist in the marked disk mapping class group: the two marked points perform a rigid positive \(3\pi\) rotation about their middle interval and all exterior points can be fixed near the boundary. Equivalently \(\phi_1\) is exactly the third power of the representative \(w\mapsto e^{\pi\mathrm i\chi(|w|)}w\). Put
\[
                       \psi_t(w)=e^{3\pi\mathrm i t(\chi(|w|)-1)}w.
\tag{4}
\]
It is a genuine target isotopy fixing the whole inner subdisk, but allowed to rotate the outer circle. Lift it through the genuine fixed ordinary cover of the outer annular region of \(D_L\) by \(P_0\), starting at identity and extending by identity over the actual inverse inner disk (the base isotopy is identity on an entire neighborhood of the interface). Denote this actual lift by \(\widetilde\psi_t:E_0\to E_0\); ordinary unique path lifting plus inverse isotopy gives genuine homeomorphisms. It is smooth in the actual polynomial charts (the branch points lie in the fixed inner region). Define
\[
                          h_t(z)=e^{\pi\mathrm i t}\widetilde\psi_t(z):
                              E_0\longrightarrow E_t.
\tag{5}
\]
Equations (2),(4) prove the exact genuine correspondence
\[
                         P_t h_t=\phi_t P_0 .
\tag{6}
\]
In the true inverse of the inner subdisk, \(h_t\) is literally the rotation \(e^{\pi\mathrm i t}z\). Its actual critical and singleton tracks are therefore precisely the four polynomial paths noted above. At time one it gives \(P_0 h_1=\phi_1 P_0\).

We verify the boundary **pointwise** condition needed to glue the real lift to the identity off its actual disk. Take \(L\) large enough that every point \(z\in\partial E_0\) has \(|z|\) greater than a fixed large \(R\). Since \(\chi=0\) on the target boundary, (6) says \(P_t(h_t(z))=P_0(z)\) there for all \(t\). Uniformly in \(t\) and such \(z\), the equation \(P_t(w)=P_0(z)\) has exactly one root in \(|w-z|<1\). Indeed, on \(w=z+\zeta\), \(|\zeta|=1\), compare the dominant term \(3z^2\zeta\) in
\[
 P_t(z+\zeta)-P_0(z)
 =3z^2\zeta+3z\zeta^2+\zeta^3
       -3e^{2\pi\mathrm i t}\zeta+3(1-e^{2\pi\mathrm i t})z .
\]
The absolute value of the nonleading terms is at most \(9|z|+4\), strictly less than \(3|z|^2\) for \(R\) large. The ordinary argument-principle/Rouché count gives exactly one root, and no root lies on the indicated boundary for any \(t\). The continuously lifted root (5) is \(z\) initially, so stays in that disk for all \(t\), and is again \(z\) at time one (since \(P_1=P_0\), whose root \(z\) is in the disk). Thus \(h_1\) fixes \(\partial E_0\) pointwise, and the true boundary trajectories \(h_t(z)\) have no winding about the origin. The same conclusion can be applied on a small outer collar with \(\chi=0\), so \(h_1\) fixes that collar if desired. This is the genuine compatible disk-supported lift, not an unverified choice among boundary deck rotations.

## 3. Genuine fixed-disk ordinary isotopy with the exact marked trajectories

The actual family (5) has varying domains \(E_t\) but we require an ordinary isotopy on the one fixed upstairs disk. We give the correction while preserving the four actual tracks.

For \(L\) large the disks \(E_t\) are star-shaped smooth radial domains containing a fixed Euclidean disk of radius larger than two. For \(E_0\), this follows directly from
\[
        |P_0(re^{\mathrm i\theta})|^2
          =r^6-6r^4\cos(2\theta)+9r^2 .
\]
Its radial derivative is at least \(6r(r^2-1)(r^2-3)>0\) for \(r>\sqrt3\). Choose \(L\) larger than the maximum \(|P_0|\) for \(r\le3\); the boundary therefore is a smooth unique radial graph of radius \(>3\), and all smaller radii belong to the disk. The rotated domains \(E_t\) have the same property. Choose actual orientation-preserving radial domain identifications \(k_t:E_t\to E_0\), fixing \(|z|\le 5/2\), preserving every angular direction, depending continuously (smoothly if desired) on time, and with \(k_0=k_1=1\). Such genuine radial identifications can be made by scaling the interval from a fixed radius \(r_0\in(5/2,3)\) to the boundary radius linearly along each ray and using identity on the inner disk, then smoothing the positive radial interpolation if desired. The endpoints are identity because the initial and final radial graphs agree, and continuity is immediate from their continuous radius functions. Piecewise smooth homeomorphic isotopies suffice for the braid, so no smooth interpolation is needed for this endpoint calculation.

Now \(H_t=k_t h_t\) is an ordinary disk isotopy of the fixed \(E_0\), beginning at identity and ending exactly at the genuine compatible lift \(h_1\). It fixes neither the actual boundary at every intermediate time nor a priori its whole collar, but its boundary restriction is an ordinary orientation-preserving circle isotopy loop based at identity. Every actual point has zero evaluation winding: \(k_t\) preserves polar angle and by the root estimate in §2 the path \(h_t(z)\) remains in \(|w-z|<1\) with \(|z|>R\). For the boundary angular coordinate, choose the continuous real lifts \(b_t(\theta)\) of the induced circle maps normalized by \(b_0(\theta)=\theta\). They satisfy \(b_1(\theta)=\theta\), not \(\theta+2\pi m\), by this zero winding. Their inverses have the same real-lift endpoint property. Extend the boundary inverse circle motion into an actual fixed annular boundary collar in \(E_0\) by interpolation of the lift:
\[
       (\theta,s)\longmapsto
       \bigl((1-\lambda(s))\theta+\lambda(s)b_t^{-1}(\theta),\,s\bigr)
       \pmod {2\pi},
\]
with \(\lambda=1\) on the boundary and \(\lambda=0\) near the inner collar rim. Each interpolated angular map is strictly increasing, so this is a genuine disk isotopy when extended by identity elsewhere. Its endpoint is identity at both \(t=0,1\). Choose this collar outside the fixed inner Euclidean disk of radius \(5/2\). Composing \(H_t\) with this collar correction gives the desired genuine ordinary isotopy on \(E_0\) rel its boundary, ending at the unchanged genuine compatible map \(h_1\), and with all four actual marked paths unchanged. In particular the actual two ramified and two singleton paths remain exactly
\[
                 e^{\pi\mathrm i t}(-2,-1,+1,+2)
\]
as an unordered four-point configuration with their actual recorded subtypes. This is a full positive half rotation braid in the disk; in conventional four-strand linear marking it is the positive Garside half-turn. Its projection to the actual two ramified marks is the ordinary positive single exchange braid on an embedded interval, which generates the two-point disk braid group, with sign as in (3). The true upper half-twist support after forgetting singleton marks is therefore exactly the correct local middle edge class, not a cube inferred from lower power alone.

## 4. Transfer to the original actual covering

Transport the entire disk map and ordinary isotopy across the genuine cover equivalence of §1, and extend them by identity on the actual complement of \(E\). Transfer the lower representative by the actual base pair marking and extend by identity on the complement of \(D\). The endpoint upper map remains genuinely compatible with the lower cubed half-twist after this gluing, because it fixes the actual boundary of the inverse disk pointwise and commutes there as in (6); the exterior is unchanged. The chosen ordinary isotopy is likewise literal and stationary on that boundary. All four actual mark trajectories (and thus the forgetting operation) are exactly those just computed in the genuine disk chart, with all other marks fixed. The inverse construction gives the negative statement. This calculation establishes the precise local nonabelian braid on the actual four marks. It makes no assertion that its available middle-edge arcs globally generate a prescribed marked braid subgroup on \(F_g\), and no arbitrary disk or source-lowering conclusion. QED.
