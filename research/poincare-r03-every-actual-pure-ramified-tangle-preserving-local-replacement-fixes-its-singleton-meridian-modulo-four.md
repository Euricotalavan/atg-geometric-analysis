# Every actual pure ramified-tangle-preserving local replacement fixes its singleton meridian modulo four

**R630 — exact abelian winding and a true marked singleton slope obstruction.** Supply a genuine transitive simple-threefold boundary cover of a four-contact sphere as the boundary of an actual lower trivial two-string ball, with its true upper known ball and its two actual ramified and two actual singleton trivial-tangle arcs. Retain the actual liftable pure lower mapping class group \(L\), and the two genuine upper virtual maps
\(\Phi:L\to\operatorname{PMod}(S_{0,4}^{\rm ram})\), \(\Psi:L\to\operatorname{PMod}(S_{0,4}^{\rm sing})\), after forgetting the complementary four endpoint marks. The true ramified virtual map is onto. Put \(N=\ker\Phi\), and denote by \(m\) the real lower meridian, by \(\alpha\) the true ramified upper meridian and by \(\beta\) the true singleton upper meridian. Then
\[
         \left[\Psi(N)\right]_{\rm ab}=2\mathbb Z^2
          \ \subset\ H_1(\operatorname{PMod}(S_{0,4}^{\rm sing});\mathbb Z),
\]
where the left side means the **image in the ambient abelianization**, not the abstract abelianization of \(N\). Consequently every \(\Psi(n)\) for \(n\in N\) acts by \(\pm I\bmod4\) on the integral lattice of the true singleton pillow double.

More generally, for any actual pure \(g\in L\) whose upper lift extends across the actual ramified tangle, the new true singleton meridian \( \Psi(g)\beta\) is congruent to \( \pm\beta\bmod4\) in the genuinely marked auxiliary torus. In particular
\[
                    \Delta(\beta,\Psi(g)\beta)\equiv0\pmod4 .
\]
Thus a genuine singleton rational-cap change at marked distance two cannot be obtained by such a pure local replacement, even allowing preservation of the ramified meridian instead of the full ramified marking. This is a marked local obstruction, not a restriction on all global knot replacements or a sufficiency statement for distance divisible by four.

## 1. Exact abelianized kernel image on the actual Hurwitz cover

Use the genuine normalized actual \(H=\mathbb P^1-\{0,-2,-1,-3/2,-3,\infty\}\) and its actual maps, as checked in [the ramified lifting theorem](poincare-r03-the-actual-transitive-four-contact-sphere-cover-has-an-explicit-surjective-ramified-mark-virtual-homomorphism-with-nontrivial-kernel.md) and [the singleton virtual theorem](poincare-r03-the-actual-four-contact-singleton-virtual-homomorphism-is-injective-and-forbids-nontrivial-pure-singleton-tangle-preserving-local-replacements.md). In the corresponding labelled lower, ramified and singleton moduli spheres \(M_0,M_R,M_J\) with punctures \(0,1,\infty\), these maps are
\[
 s(c)=-\frac{(2c+3)^3}{c^3(c+2)},\qquad
 t(c)=-\frac{2c+3}{c(c+2)},\qquad
 u(c)=-\frac{2c+3}{c(c+2)^3}.
\]
They identify \(\pi_1(H)\) via \(s_*\) with the genuine \(L\), and \(\Phi,\Psi\) correspond respectively to \(t_*,u_*\). In particular \(t_*\) is genuinely onto. These are the actual based maps of the two sets of marked endpoints, not an abuse of two abstract free groups. Their three pairs of missing points correspond to the same respective cusp \(i=0,1,\infty\) for all three maps. On each pair \(t\) has local degree one at both points, while \(u\) has local degrees one and three in some order, exactly as in the verified singleton table. All local peripheral orientations are positive under these holomorphic maps. Alternatively the winding-coordinate check follows from the exact identities
\[
                        su=t^4,\qquad (s-1)(u-1)=(t-1)^4 ,
\]
obtained by multiplication of the displayed formulas and their displayed linear-factor complements.

For each \(i\in\{0,1,\infty\}\) let \(p_i,q_i\) be the positive actual peripheral classes in \(H_1(H;\mathbb Z)\) for the two cusps of respective \(u\)-degrees \(1,3\). Their only relation is that the sum of all six classes is zero. In each target the three positive cusp classes give generators \(E_0,E_1,E_\infty\) with the one sum relation. If \(a_i,b_i\) are any integer coefficients of \(p_i,q_i\) in a class with \(t_*\)-image zero in target H1, all three \(a_i+b_i\) equal one integer \(a\), since the actual target has only that one relation. Its \(u_*\)-image is
\[
             \sum_i(a_i+3b_i)E_i=\sum_i (a+2b_i)E_i
                       =2\sum_i b_i E_i.
\]
Changing the coefficient representative by the true total-sum relation does not change either image. This proves containment in \(2\mathbb Z^2\). Conversely the three true differences \(q_i-p_i\) have zero \(t_*\)-image in abelianization and \(u_*\)-image \(2E_i\), generating all of \(2\mathbb Z^2\). Each such class is represented by an element of the **actual group kernel** of \(t_*\), not just by an arbitrary cycle in the kernel of the abelianized map: take any based representative word \(w\). Since \(t_*(w)\) is in the target commutator subgroup, write it as a finite product of commutators and lift those commutator factors separately using the genuine onto \(t_*\). The resulting word \(c\) is an actual product of commutators upstairs with \(t_*(c)=t_*(w)\). Then \(c^{-1}w\in\ker t_*\) with unchanged H1 class, as required. This proves exactness of the indicated ambient abelian subgroup.

## 2. The actual mod-four lattice and the ramified-tangle stabilizer

The actual pure four-point sphere group is the fundamental group of its ordered thrice-punctured moduli sphere. Its two positive peripheral twists at two of the three different standard cusp partitions generate a free group of rank two. Choose the purely integral genuine singleton torus basis by the two usual essential sphere curves from joining arcs with disjoint interiors sharing one marked endpoint. Their pillow-double directions have distance one. A sphere full twist around either curve has two degree-one annular lifts and acts as the square of the corresponding primitive torus twist. In this actual oriented basis their lattice matrices may thus be written, up to the respective orientations of the twists,
\[
           \begin{pmatrix}1&2\\0&1\end{pmatrix},\qquad
           \begin{pmatrix}1&0\\-2&1\end{pmatrix}.
\]
Changing the choice of lift of any map changes its action only by the actual deck \(-I\). The two displayed reductions modulo four commute and have order two, independently: in the canonical representative with diagonal entries \(1\) modulo four, the off-diagonal entries are the independent \(0/2\) values. In particular the mod-four reduction modulo \(\{\pm I\}\) on the true pure group is exactly the reduction of its two peripheral abelian winding numbers modulo two. By §1 each \(\Psi(n)\) for \(n\in N\) therefore acts \(\pm I\bmod4\). This assertion is independent of an overall unimodular change of the actual singleton basis: the indicated scalar subgroup is central. It does not depend on claiming a particular lift has a preferred sign.

For the more general ramified-tangle-preserving \(g\), extension across the actual marked trivial ramified tangle implies preservation of its genuine separating meridian \(\alpha\): double that actual trivial tangle to a solid torus and use preservation of its actual meridian, exactly as in the checked singleton extension criterion. In the pure sphere group the stabilizer of this essential curve is its infinite cyclic twist subgroup (cut the sphere into the two twice-marked disks; twists about the shared boundary give precisely the pure stabilizer). The original actual lower twist satisfies \(\Phi(T_m)=T_\alpha\) after forgetting singleton marks, by its genuine three degree-one annular lifts of which only the ramified meridian is essential in that marking. It also satisfies \(\Psi(T_m)=T_\beta^3\) by the same three real cuffs in the singleton marking. If \(\Phi(g)=T_\alpha^k\), put \(n=g T_m^{-k}\in N\). Since the right factor \(T_m^{-k}\) fixes the actual singleton rim under \(\Psi\), the two genuine images \(\Psi(g)\beta,\Psi(n)\beta\) are the same slope. Its actual primitive vector is therefore congruent to \(\pm\beta\) modulo four. Determinants with the primitive \(\beta\) give exactly the claimed distance divisibility. Passing to the inverse gluing convention gives the same restriction. This proves the genuine marked obstruction for every such pure ramified-preserving local replacement and does not presume any other upper meridian is physically realizable. \(\square\)
