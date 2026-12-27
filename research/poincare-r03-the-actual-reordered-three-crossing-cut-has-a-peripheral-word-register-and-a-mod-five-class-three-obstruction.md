# The actual reordered three-crossing cut has a peripheral word register and a mod-five class-three obstruction

**R628 — a genuine higher-order obstruction not visible in the class-two test.** Retain an actual integrally matched minimum three-crossing reordered pair of lower joining arcs with the markings of the [actual three/four-crossing roster](poincare-r03-the-actual-three-and-four-crossing-reordered-integral-relative-cut-pairs-have-a-complete-marked-ribbon-and-complement-roster.md); its only normalized reordered row is \(+-+\) with second order \(321\). Use the actual cuff indices \(0,\ldots,4\) of that row. Suppose also these are the supplied actual opposite strengthened compatible cuts of the two fixed band charts in the [class-three matching theorem](poincare-r03-two-actual-supplied-folded-band-charts-have-an-exact-rank-twelve-class-three-matching-obstruction.md).

In the following three genuine complement allocations the actual class-two obstruction is zero but the actual class-three obstruction is nonzero, detected by a canonical contraction modulo five:
* one annulus on cuffs \(\{0,3\}\) and one true punctured torus at cuff 4;
* one annulus on \(\{0,4\}\) and one true punctured torus at cuff 3;
* one annulus on \(\{3,4\}\) and one true punctured torus at cuff 0.

Thus none of these supplied charts can admit a common compatible arc class, although its genuine class-two matching equation is soluble. This is not a geometric exclusion of the original reordered pairs. We give also the actual punctured track for the closed-null rows, illustrating why equality in the closed surface fundamental group is not enough for relative isotopy.

## 1. Real initial-puncture graph and exact attached words

Normalize the oriented signs as in the roster (reversing the orientation convention or interchanging both arcs, when needed, changes only the harmless overall signs). Give the two directed arcs names \(A_0,\ldots,A_3\) and \(B_0,\ldots,B_3\) in their respective traversed orders. The actual \(A\) tree spans every crossing and the two endpoints. In the closed lower surface, collapsing the \(A\) tree leaves a based lobe generator \(r_i\) for the reversed \(B_i\), so the genuine based difference reads \(D=r_3r_2r_1r_0\). However we must instead compute in the true once-bordered push surface \(F^\circ\): remove a small disk at the initial mark x, retaining the terminal mark y as basepoint.

Make that initial disk inside the common small genuine collar disjoint from both supplied strip rims and bands. The shortened arcs meet its boundary at \(x_A,x_B\). Their true punctured ribbon retracts onto the shortened graph with the initial boundary circle adjoined. Split that new boundary circle into its two genuine intervals. Choose the interval \(c:x_A\to x_B\) traversed by cuff 1, which is \((-1,5,-3,7)\) in the roster numbering. Enlarge the \(A\) tree by \(c\) so that it again spans every graph vertex. The other interval from \(x_B\to x_A\), used by cuff 0, then represents the actual first-peripheral loop \(p\) or its inverse according to the chosen orientation; fix \(p\) by this very traverse. In the chosen based convention the five true capped walks consequently have words
\[
\begin{array}{c|ccccc}
 \text{cuff}&0&1&2&3&4\\ \hline
 \text{actual word}&r_3^{-1}r_0p&r_0^{-1}r_2^{-1}&r_1r_3&r_2&r_1^{-1}.
\end{array}
\tag{1}
\]
Indeed cuff 0 is \((1,8,-4,-5)\), returning along \(-B_0\) to \(x_B\) and using the opposite interval to \(x_A\); cuff 1 uses \(c\) right after its reverse \(A_0\). The other three walks never meet the blown-up mark. The peripheral \(p\) is an actual conjugate of the appropriately oriented first-peripheral stabilizer element, so it lies in \(\Gamma_2\) with class \(\pm\omega\); it is **not** capped in (1). A mere closed calculation would lose exactly this marking.

The actual truncated track based at the initial access goes along the shortened A arc, back along B and closes along \(c^{-1}\); after the genuine tree collapse it is still \(D=r_3r_2r_1r_0\). To identify it with the marked point-push track, first adjust both actual arc starts to the same initial boundary point, using the chosen genuine \(c\) in the common small collar. Their supports there remain in the two actual chart regions. The actual terminal-point isotopy prism in \(F^\circ\), with common initial point fixed, gives the terminal track based at y as the first truncated arc reversed followed by the second, up to choice of inverse convention. Equivalently it is the above \(D\) up to actual based conjugacy and inverse. Changing the initial interval or a stabilizer representative changes only the peripheral convention in the exact marked orbit criterion. In the cases where the chosen track lies in \(\Gamma_3\), conjugation has no effect modulo \(\Gamma_4\); a different peripheral representative is already accounted for by the matching theorem. Thus we compute an actual eligible representative for that exact obstruction, not an arbitrary lift of a closed homology class.

In the first three cases of the statement, cuffs 1 and 2 are genuine disks. Put \(u=r_0\), \(w=r_3\); then \(r_2=u^{-1},r_1=w^{-1}\) by (1), so
\[
                 D=[w,u^{-1}],\qquad
          C_0=w^{-1}up,\quad C_3=u^{-1},\quad C_4=w.
\tag{2}
\]
Here \(C_i\) now names the displayed actual cuff word. An actual annulus attached to two of these oriented planar cuff words identifies one with a conjugate of the **inverse** of the other, because the two actual boundary orientations on the annulus are opposite. Denote by \(t\) the genuine transverse path across that annulus closed along the indicated true planar access paths; choose its direction to make the following expressions.

* For annulus \(\{0,3\}\), its exact relation is \(u^{-1}=t(w^{-1}up)^{-1}t^{-1}\), hence
  \(w=u p t^{-1}u^{-1}t=(u p u^{-1})[u,t^{-1}]\).
  Thus \(w\in\Gamma_2\) and \(D\in\Gamma_3\).
* For annulus \(\{0,4\}\), its exact relation is \(w=t(w^{-1}up)^{-1}t^{-1}\), hence
  \(u=[w,t^{-1}]p^{-1}\).
  Thus \(u\in\Gamma_2\) and \(D\in\Gamma_3\).
* For annulus \(\{3,4\}\), its exact relation is \(w=tut^{-1}\). Thus \(D=[[t,u],u^{-1}]\) in the actual surface group (use \(w=[t,u]u\) in (2)), again \(D\in\Gamma_3\).

In each of these three cases the actual capped ribbon plus the indicated annulus, before adjoining the outside singleton punctured torus, is itself a genuine once-punctured torus containing the graph: the capped and joined region is connected, has one boundary, and Euler characteristic \(-1\). After blowing up x it has the added real peripheral \(p\). Its displayed actual van Kampen presentation eliminates \(r_1,r_2\) and the indicated one of \(w,u\), leaving the other lobe, \(t,p\) as a free basis. After capping just x, its unchanged genus-one piece therefore has simultaneous integral homology basis \((u,t)\), \((w,t)\), or \((u,t)\) in the three cases, respectively. They pair once, with a common choice of sign for each actual torus orientation. Their classes inject primitively into the lower closed \(H\) since the genuine other once-punctured torus is sewn along its one separating boundary. So the surviving lobe class is an actual primitive class, not deduced from an abstract rational basis.

In the two allocations where cuffs 0, 1 and 2 all cap by genuine disks (the two separate singleton torus outside, or all genus in the grouped \(\{3,4\}\) component), (1) instead gives \(r_0=r_3p^{-1}\), \(r_2=r_0^{-1}\), \(r_1=r_3^{-1}\). Hence the actual punctured track is \([r_3,p]\). Its closed image is trivial after capping x, but this does not imply actual relative isotopy. Its class-three image belongs to \([\omega,H]\) and is therefore zero in the mixed obstruction; when the two outside punctured tori are separate, the lobe is an actual separating annular core and the track even lies in \(\Gamma_4\). Neither row is excluded by this calculation.

## 2. The integral contraction and the genuine mod-five detection

Write \(\Omega\) for the true symplectic form of the lower surface on \(H\). On an integral degree-three bracket define
\[
 \kappa([x,[y,z]])=
       \Omega(x,y)z-\Omega(x,z)y-2\Omega(y,z)x .
\tag{3}
\]
It respects linearity and skew-symmetry in \(y,z\). The cyclic sum on the Jacobi relation is zero: the cyclic sum of the first two terms is twice
\(\Omega(x,y)z+\Omega(y,z)x+\Omega(z,x)y\), exactly cancelled by the last terms. These relations give precisely the integral degree-three bracket presentation: reorder outer and inner brackets by skew, reduce triples of distinct indices to two by Jacobi, and the resulting twenty brackets are independent by the genuine Magnus verification of the class-three theorem. Thus (3) is a well-defined integral linear map on the free third layer. It kills both pure bank degree-three groups, since the actual \(L_i\) are isotropic.

Use a true dual basis with \(\Omega(a_i,b_j)=\delta_{ij}\). For \(\omega=a_1\wedge b_1+a_2\wedge b_2\), the first two terms of \(\kappa([x,\omega])\) sum to \(-x\); the last terms sum to \(-4x\). Hence \(\kappa([x,\omega])=-5x\), or the opposite if the chosen actual peripheral sign is opposite. Therefore \(\kappa\bmod5\) descends to the exact rank-twelve mixed class-three target, even though the integral map need not descend there.

For each of the three first allocations, (2) and the actual annular identities express the nonperipheral part of the grade-three difference as \(\pm[v,[v,t]]\), where \(v=u,w,u\), respectively, is the true surviving genus-one lobe class in the actual primitive basis just proved. More explicitly the first grade-two input for \([w,u^{-1}]\) is \([p]+[u,t^{-1}]\), the second grade-two input in the second case is \([w,t^{-1}]-[p]\), and the third exact triple bracket is displayed above. The terms using \(p\) lie in \([\omega,H]\) and vanish in the true mixed quotient. By (3) the residual class maps to
\[
                     \pm\,3\,\Omega(v,t)\,v\bmod5 .
\]
Since \(\Omega(v,t)=\pm1\) and \(v\) is primitive, this is nonzero. The actual track itself lies in \(\Gamma_3\) in all three cases using the true initial collar convention; hence its class-two obstruction is zero. With this actual representative the pure grade-two correction coefficients are zero; changing to any other equivalent axes/transporters within these supplied charts changes the third layer only by the established mixed denominator. The actual rank-twelve obstruction is therefore nonzero, as asserted. This supplies real higher-order necessary constraints for fixed chart matching and no assertion of occurrence or a global three-crossing geometric veto. \(\square\)
