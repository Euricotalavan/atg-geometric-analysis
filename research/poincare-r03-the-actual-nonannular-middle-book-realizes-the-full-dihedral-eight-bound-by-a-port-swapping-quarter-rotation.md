# The actual nonannular middle book realizes the full dihedral-eight bound by a port-swapping quarter rotation

**R615 — genuine order-eight action on the actual middle piece.** Retain the actual \(M=U(r)\), \(r\ne\gamma\), and its genuine four-interface marked book, with true meridian \(r=\rho\gamma+d\tau\), \(d>0\). The order-eight upper bound of [the intrinsic finite positive-action theorem](poincare-r03-every-actual-finite-positive-action-on-the-nonannular-middle-book-injects-into-dihedral-eight-and-has-the-same-port-preserving-fixed-register.md) is attained on this very middle piece. There is a true orientation-preserving \(D_8\)-action (dihedral group of order eight) preserving the page and binding individually, whose index-two port-preserving subgroup is the marked Klein-four model, and whose quarter-rotation generator sends the four real interfaces by \((1234)\) and exchanges the two actual boundary ports. This generator itself has no fixed point on the page; on the actual binding it is free of fixed points unless \(4\mid\rho\), in which case its genuine fixed locus is the binding core. No other positive finite group can have larger order by the intrinsic bound. These assertions concern the actual middle piece, not an extension of the action across unrelated outer handlebodies or classification of all actions up to conjugacy.

## 1. The two genuine piece actions with the exact finite relations

Use the model of [the actual Klein-four book construction](poincare-r03-the-actual-nonannular-middle-book-has-a-klein-four-action-with-different-hyperelliptic-elements-on-its-two-ports.md), with equal marked boundary strip centers \(\phi_i=(i-1)/4\) in the true \((\gamma,\tau)\) basis and the same opposite angular orientation signs \(\epsilon_i=(-1)^{i-1}\). Let \(R_N,R_C\) be its actual binding involution formulas
\[
           R_N(\theta,\phi)=(-\theta,1/4-\phi),\qquad
           R_C(\theta,\phi)=(-\theta,3/4-\phi).
\]
In this genuine boundary chart introduce
\[
                         T(\theta,\phi)=(\theta,\phi+1/4).
\]
It is an actual full solid-torus rotation, not just a map of the model boundary lattice. Indeed use the true meridian-longitude coordinates, whose integral change-of-basis matrix from \((\gamma,\tau)\) is \(B\). The boundary translation vector \(B(0,1/4)^{\mathsf T}=(a/4,b/4)^{\mathsf T}\) is realized by
\[
              (v,u)\longmapsto(e^{2\pi i a/4}v,
                                       e^{2\pi i b/4}u)
              \quad(v\in D^2,\ u\in S^1).
\]
Here \(\tau=a\mu_r+b\lambda_r\) is actual and primitive. The genuine order of \(T\) is four because \(B\) is unimodular and \((0,1/4)\) has order four on the torus. The genuine maps on the full solid torus satisfy
\[
             R_N^2=T^4=1,\qquad R_N T R_N=T^{-1},
       \qquad T R_N T^{-1}=R_C,\qquad T^2=R_N R_C .
\]
For instance conjugation of the disk and circle rotations by the complex-conjugation-plus-rotation formula of \(R_N\) inverts both rotation factors exactly, and the last two equalities follow by adding the actual translation vectors in those formulas. Thus these maps are a genuine dihedral group of order eight, acting by the corresponding faithful square permutations on the four boundary strips. All preserve the ambient solid-torus orientation (the rotations preserve both factors, and the earlier reflections reverse both). Transport the model through the same actual marked torus/binding parameterization as in the preceding theorem; in particular these rotations do extend for the originally supplied \(r\)-meridian, regardless of its winding.

On the model four-hole sphere with equal small equatorial disks centered at angles \(0,\pi/2,\pi,3\pi/2\), denote the earlier positive horizontal half-turn at angle \(\pi/4\) by \(A_N\). Let \(R_z\) be rotation by \(+\pi/2\) about the vertical axis and \(m\) the reflection in the equatorial plane. Define \(\sigma=R_z m\) on this sphere and on its actual four-hole complement. It has exact order four and is orientation-reversing, and sends the four named cuffs cyclically \((1234)\). Its square is the vertical-axis half-turn, the product of the earlier two horizontal half-turns. The equatorial reflection commutes with the vertical rotations and both horizontal half-turns; the first horizontal half-turn conjugates the vertical rotation to its inverse. Consequently the true piece maps satisfy \(A_N\sigma A_N=\sigma^{-1}\), and \(\sigma A_N\sigma^{-1}=A_C\), the earlier perpendicular half-turn. Extend \(A_N,A_C\) to the whole page product by the identity on its interval coordinate, and \(\sigma\) by
\[
                            (x,t)\longmapsto(\sigma(x),-t).
\]
This last map preserves the ambient page orientation, since both its surface orientation and interval orientation have reversed. The same exact group relations hold on the genuine product; it exchanges its two horizontal faces while the half-turns preserve them.

## 2. Equivariant attachment for this entire actual dihedral group

Choose the circle coordinates of the four actual model page cuffs compatibly with the larger group, rather than just the earlier Klein-four subgroup. Its action on labels is transitive and the stabilizer of cuff \(1\) has order two, generated by \(\sigma^{-1}A_N\). On that cuff the latter is an orientation-reversing circle involution; choose a genuine oriented coordinate \(v_1\) so that it sends \(v_1\) to \(-v_1\) (for example average a metric and choose a fixed point as origin). The orientation-positive Klein-four subgroup acts freely transitively on the four cuffs, so transport \(v_1\) by its unique element carrying \(1\) to \(i\) to define positively oriented \(v_i\). The stabilizer reflection makes this coordinate choice equivariant for the entire dihedral group: any page map \(g\), compared with the two indicated transport maps from cuff \(1\), differs on that cuff from the same transport by an element of its order-two stabilizer. Thus on oriented boundary parameters each page action sends \(v_i\) to \(v_{g(i)}\) with its surface orientation sign. In particular \(A_N,A_C\) preserve these parameters and \(\sigma\) reverses them.

The actual model attachment formula from the preceding construction is
\[
 (v_i,t)\longmapsto
          \bigl(\epsilon_i v_i,\ \phi_i+\kappa\epsilon_i w t\bigr),
\]
with \(0<w<1/8\) and the common sign \(\kappa\) fixed by the actual port pairing. The original physical attachments can be brought to exactly these formulas by the same actual marked annulus and collar adjustments detailed in that theorem: the circle and endpoint signs already match, and the remaining four end-preserving annulus comparisons isotopic to identity extend over disjoint binding collars. Thus the comparison is an actual marked homeomorphism, with true meridian retained in boundary homology. Choosing the \(v_i\) with the above reflection coordinate is just a choice of oriented parameterization on the actual cuff circles, and does not change the old cuff labels.

The earlier two half-turns now match their exact binding \(R_N,R_C\) maps on every attachment, just as before. For the generator \(\sigma\) of the larger action, the cuff permutation advances \(i\) by one, so \(\epsilon_{i+1}=-\epsilon_i\), while the actual oriented page parameter and interval coordinate become \((-v_i,-t)\). Substituting into the attachment formula gives
\[
 \bigl(\epsilon_{i+1}(-v_i),\,\phi_{i+1}+
                                  \kappa\epsilon_{i+1}w(-t)\bigr)
 =\bigl(\epsilon_i v_i,\,\phi_i+1/4+\kappa\epsilon_i w t\bigr),
\]
which is exactly the action of the real binding rotation \(T\). Hence these genuine piece maps agree literally on their specified attaching annuli, and glue to an actual positive finite group action on the middle piece. All the dihedral relations already hold on each constituent piece. Faithfulness follows from the faithful square action on the actual four interfaces. The quarter rotation interchanges the page faces and advances the two complementary annular pairings on the binding into one another; it therefore exchanges the actual ports, while the original Klein-four subgroup preserves both. Equivariant smoothing of product corners gives the stated actual smooth-action model, transported to the marked middle piece.

## 3. The quarter generator's actual fixed set

The map \(\sigma=R_zm\) has no fixed point on the sphere: its fixed-vector equations are \((x,y,z)=(-y,x,-z)\), forcing the zero vector, which is not on the sphere. Thus its product with interval flip fixes no point of the actual page piece. In the binding rotation chart above, \(b\equiv-\rho\bmod 4\) up to the common choice of oriented longitude, because the actual meridian relation is \(\rho\gamma+d\tau=0\) and the primitive binding homology quotient gives \(\gamma\mapsto dz,\tau\mapsto-\rho z\). If \(4\nmid\rho\), the genuine circle rotation \(u\mapsto e^{2\pi ib/4}u\) is nontrivial and fixes no point. If \(4\mid\rho\), then \(b\) is divisible by four while \(a\) is odd by primitivity of \(\tau\). The rotation acts trivially on \(u\) and by a nontrivial fourth-root rotation of the disk, fixing exactly its center on each fibre. Thus its actual fixed set in this row is exactly the binding core. The book interfaces are permuted without fixed labels. This completes the genuine realizability and fixed-core assertion. Nothing has been concluded about extending the order-eight action over either outside bank. \(\square\)
