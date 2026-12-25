# An actual integral lifted multitwist has a cover-degeneration divisor test

## 1. The true lifted line and its integral determinant

Let \(Y_0=H_A\cup_\Sigma H_B\) be an actual ordered Heegaard splitting and let \(Y_t\), \(t\in\mathbb Z\), be obtained by genuine marked level twists about disjoint actual curves \(\gamma_i\), of signed rates \(k_i\). Take an onto map \(q_0:\pi_1(Y_0)\to F\) to a fixed finite group. Let \(d_i\) be the order of the image of the actual core \(\gamma_i\) and suppose \(d_i\mid k_i\). A zero rate can be omitted. This divisibility may be arranged by a real progression refinement. Use the orientation convention in which the twists act on the transported \(B\) meridians; if one reads the gluing in the other direction, reverse all rates.

Base outside the collars. Every affected crossing of an actual annulus gains turns with trivial $F$-holonomy, and a same-side subarc gains no net turns. The induced map on the fixed surface group therefore leaves its actual monodromy unchanged. The two bank quotient maps still fit together and give a surjection \(q_t:\pi_1(Y_t)\to F\); surjectivity already holds on either bank of \(Y_0\), since either bank surjects onto its filled group. Their connected covers and the connected surface cover are fixed, with the same inherited marks. On each genuine lifted collar the core has degree \(d_i\) over \(\gamma_i\). In collar coordinates on the covering annulus, a base angular shift of \(k_it\) lifts to \(k_it/d_i\) shifts, with the same orientation sign. This map is the identity at both boundary circles, since \(d_i\mid k_i\), so it glues to the identity on the literal outside of the lifted collars. It realizes the actual covered filling \(\widehat Y_t\) of \(Y_t\), not a formal change of a presentation. All lifts over \(\gamma_i\) have this rate and the deck action is unchanged.

Choose genuine complete meridian systems in these two fixed lifted handlebodies. For example the preimages of each original full system cut the cover into actual balls; take a spanning tree of their connected dual graph and keep exactly the non-tree disks. Gluing balls through the discarded tree disks gives one ball, so the retained disks really are complete. Write \(M(t)\) for the integral signed intersection matrix of the fixed \(A\) curves with the genuinely twisted \(B\) curves. Disjoint lifted cores have zero mutual intersection and each integral Dehn twist acts by its usual signed intersection transvection. Consequently
\[
                 M(t)=M_0+tM_1,\qquad M_1\in m\,\mathrm{Mat}_{\widehat g}(\mathbb Z),
 \qquad m=\gcd_i |k_i/d_i|,
\]
with the convention that at least one rate varies. The ordinary Heegaard Mayer–Vietoris presentation gives \(H_1(\widehat Y_t;\mathbb Z)\) the cokernel of this matrix. No condition on the ordinary homology of \(Y_t\) is needed for this matrix identity.

Assume the actual initial cover is a rational homology sphere, and put \(\delta=|H_1(\widehat Y_0;\mathbb Z)|=|\det M_0|>0\). Set \(u=mt\) and \(P(u)=\det(M_0+u(M_1/m))\in\mathbb Z[u]\). Any nonzero integer \(t\) at which \(H_1(\widehat Y_t;\mathbb Q)\ne0\) satisfies
\[
                         mt\mid\delta .
\]
Indeed \(P(u)=P(0)+uQ(u)\) with \(Q\) integral. This is a finite exact divisor guard from the real initial cover; it is not a residue-field approximation. In particular a rational cover degeneration proves that the original group at that parameter is infinite.

## 2. Known binary icosahedral base and exact implications

Suppose now that the **actual** base group is known to be the binary icosahedral group \(2I\), and put \(F=A_5\) with \(q_0\) its centre quotient. The connected initial cover has fundamental group \(C_2\), so \(\delta=2\). Rational first homology of the covered member cannot jump at any integer with \(|mt|>2\); if \(m\ge3\), it never jumps at an integer. This conclusion uses knowledge of the actual base group and does not identify an arbitrary finite homology-sphere group.

If all actual base rates are divisible by \(30\), this conclusion controls **every** \(A_5\)-epimorphism of the members, not just a selected marked tuple. In fact each true image of a core in \(A_5\) has order dividing \(30\). Reversing the literal twists therefore transports any given member's bank quotient maps back to an epimorphism of the actual base, with precisely the same marked bank assignments. All epimorphisms \(2I\to A_5\) have the same kernel, the central subgroup of order two (any normal subgroup of order two is central); they differ only by automorphism of \(A_5\). Thus they give the same connected cover and the same core orders on the fixed level, and \(m\) is independent of the epimorphism. Vanishing of the cover's rational \(H_1\) implies vanishing of the member's adjoint \(H^1\): a cocycle restricts to ordinary homomorphisms on the kernel with trivial coefficient action, hence to zero; it descends to the finite quotient and averages to a coboundary. If the member is an integral homology sphere, this applies to every finite-image irreducible \(SU(2)\) character, since its sole possible finite image up to conjugacy is \(2I\), as in the [finite-image rigidity criterion](poincare-r03-actual-projective-cover-rigidity-turns-casson-growth-into-dense-su2-representations.md). Taking a further common factor at least three in the lifted rates gives this conclusion at every integer.

There is also an exact menu for a return to **group \(2I\)**, with no assumption that all finite groups in a broader problem have already been classified. Such a return forces \(P(mt)=\pm2\), since the same onto quotient again has kernel \(C_2\). If the genuine polynomial \(P\) is nonconstant, write
\[
                  P(u)=P(0)+u^j A(u),\qquad j\ge1,\quad A(0)\ne0 .
\]
At a nonzero integer with \(P(mt)=P(0)\), one has \(mt\mid A(0)\); with \(P(mt)=-P(0)\), one has \((mt)^j\mid4\). Testing those exact finite divisor menus in \(P\) finds all parameters passing this necessary covering-homology test. The menu is not a sufficiency statement for finite group, and constant \(P\) is not asserted to yield a restriction. This theorem does not assert that arbitrary strong levels are parameterized by such a ray.
