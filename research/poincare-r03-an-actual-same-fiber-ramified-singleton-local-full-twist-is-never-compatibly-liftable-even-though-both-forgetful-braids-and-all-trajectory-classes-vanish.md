# An actual same-fiber ramified-singleton local full twist is never compatibly liftable even though both forgetful braids and all trajectory classes vanish

**R677 — explicit genuine local mixed-braid obstruction beyond all earlier integral data and both single-color projections.** Supply any actual connected oriented simple threefold branched surface cover \(p:F_g\to S^2\) with \(n=2g+4\ge4\) genuine lower branch marks, actual ramified and singleton inverse marks. Choose a genuine embedded two-branch-value disk whose actual transported endpoint transpositions are distinct. (Such a disk exists in every connected transitive simple-threefold chart, for example the genuine standard two-block marking of @07:54:08.846544Z.) In its true inverse known disk, we construct an actual embedded arc \(\eta\) connecting the **ramified and singleton points over the same one of those two lower branch values**, avoiding every other actual upper mark. Let \(U\) be its sufficiently small two-mark disk neighborhood. Let \(h_k\) be the genuine \(k\)-fold positive Dehn twist about \(\partial U\), \(k\in\mathbb Z\), supported in its genuine collar and fixing all upper marked points individually; equivalently use the local pure point-push of the singleton around the ramified mark \(k\) times. For every \(k\ne0\),
\[
\boxed{\quad
   [h_k]_{R\cup J}\text{ has no genuinely compatible representative
          for the same actual }p .
\quad}
\tag{1}
\]
This holds despite the fact that its ordinary unmarked map is isotopic to identity, its entire configuration braid on the ramified set alone is trivial, its entire configuration braid on the singleton set alone is trivial, and all individual integral horizontal trajectories in the filled \(F_g\) are zero. In particular its full mixed braid satisfies every exact integral cyclewise condition of @08:17:21.179877Z, and each forgetful full braid separately is realized by the identity. Nevertheless the simultaneous mixed marked class is forbidden. This gives a real obstruction to arbitrary local singleton correction fixing the ramified configuration, not just a statement about the total integral homology. It is not a no-go for every possible two-color cap operation or for all possible spatial width reductions.

## 1. The actual polynomial disk chart and three genuine based meridian paths

Use the true connected local degree-three disk model of @08:23:10.388786Z:
\[
                 P_0(z)=z^3-3z,\qquad
                       E_0=P_0^{-1}(\{|w|\le L\})
\tag{2}
\]
for \(L\) sufficiently large. The supplied genuine lower two-mark disk with its actual embedded branch interval and the connected full inverse disk is genuinely equivalent to this polynomial disk model after one true sheet renaming, exactly as proved there via the transported pair of distinct transpositions and ordinary covering equivalence. The two real branch values are \(p_A=-2\) and \(p_B=+2\). Their true inverse marks are
\[
      R_A=+1,\quad J_A=-2,\qquad
      R_B=-1,\quad J_B=+2 .
\tag{3}
\]
The genuine full inverse of the marked real interval is the real path \([-2,2]\) with successive marks \(J_A,R_B,R_A,J_B\), as checked by its three actual inverse real regular roots. All constructions in this disk will be transferred back to the actual supplied cover, retaining the actual lower and upper markings.

Fix the genuine ordinary lower basepoint \(w_0=0\), so its three true inverse points are \(-\sqrt3,0,+\sqrt3\). Choose the upper root \(\tilde o=-\sqrt3\), on the left sheet, the literal singleton sheet for the negative critical value \(p_A\). Let \(A\) and \(B\) be the actual positively oriented lower geometric meridians about \(-2\) and \(+2\), respectively, using the straight real spoke from \(w_0\) to the corresponding small lower cutoff circle, and the genuine small positive circle and reverse spoke. Both are contained in the actual lower two-mark disk. They are independent elements of an actual free basis of
\[
                 G=\pi_1(S^2\setminus P,w_0)\cong F_{n-1}.
\tag{4}
\]
Indeed extend their actual disjoint meridian spokes to a full geometric system for all the other lower marks in the sphere, choose one of the other meridian generators to omit using the actual single sphere product relation, and retain \(A,B\) in that basis. There is such an omitted other mark since \(n\ge4\). This gives a real independent free-basis description, not an abelianized approximation.

Write \(H\le G\) for the actual stabilizer subgroup of the root \(\tilde o\) in the ordinary threefold punctured cover, as in @08:55:10.224617Z. We record three actual based loops in \(H\):
\[
                        j=A,\qquad
                        r=B A^2 B^{-1},\qquad
                        b_0=B^2 .
\tag{5}
\]
Under the literal ordinary lift they are respectively genuine positive upper meridians of \(J_A,R_A,R_B\), with the following marked based accesses.

* The negative-value meridian \(A\) starting at the left root runs along the left inverse real spoke toward \(J_A=-2\), goes positively once around this actual degree-one point, and returns along the same true left spoke. Thus \(j=A\in H\) is precisely its positive meridian. Its access can be taken along the real interval leftward from \(-\sqrt3\) to a small \(J_A\) circle.
* The positive-value meridian \(B\) starting at the left root goes along the true left inverse spoke toward \(R_B=-1\), goes around the genuine ramified point through the half meridian determined by positive continuation in the actual \(z^2\) chart, and returns along the **middle** inverse spoke to the middle root \(0\). Thus a single \(B\) is the actual path from \(\tilde o\) to the middle sheet point. The second \(B\) continues through the other half-meridian and returns to the left. Cancelling the real intervening middle-spoke retrace shows the based loop \(B^2\) is the genuine positive ramified meridian of \(R_B\) with the left spoke access from \(\tilde o\); its small upper meridian goes once (two lower turns). It can be shrunk to an arbitrarily small circle around that genuine point along the left spoke.
* From the middle root, two negative-value meridians \(A^2\) go once around the true positive critical point \(R_A=+1\), with the middle-real-spoke access. Thus conjugating by the actual left-to-middle path of \(B\) gives \(r=B A^2 B^{-1}\in H\), the genuine positive upper meridian of \(R_A\) based at \(\tilde o\). Its actual access from \(\tilde o\) runs along the left real region, around \(R_B\) along the genuine half-loop prescribed by \(B\), through the middle root region, and on to \(R_A\).

These descriptions are actual based path-lift equalities in the punctured disk. For example at the critical point \(R_B=-1\), the complex expansion \(P_0(-1+z)=2-3z^2+z^3\) is a true positive simple branch model in local coordinates, so the two successive lower positive meridians furnish the two complementary half-turns. The straight real spokes can be compared to arbitrarily short actual normal branch cutoffs by real lifted collars. No choice of the clockwise versus counterclockwise half is inferred independently of the actual positive meridian \(B\); in the indicated polynomial orientation it selects one specific side. In what follows take that side, whichever name is given to it.

## 2. A genuine local arc joining the same-fiber marks, and its based twist action

We next choose the true local upper arc \(\eta\) and its small disk \(U\) so that \(j,r,b_0\) have the exact path comparison needed for a mixed twist. Begin with the two actual accesses of §1 from the left root to \(J_A\) and \(R_A\). Their initial directions can be chosen disjoint except at the root, and their interiors avoid all other true marks. Arrange them in the polynomial disk as follows. The \(J_A\) spoke runs leftward along the real interval. The \(R_A\) access from the root starts rightward but slightly on the chosen side of the lifted \(B\) half turn; it follows a parallel to the real left approach to \(R_B\), bypasses \(R_B\) by that actual half-turn at a small fixed positive radius, then goes along the middle real region toward \(R_A\), on its corresponding side or along the real interval once past the bypass. This is a genuine embedded arc from the root to \(R_A\), after the obvious small smoothing, with the same actual based access class for \(r\) as in §1: no other true mark is crossed by this small displacement, and the bypass has the same genuine angular choice as the actual \(B\) lift. The real portion after the bypass passes through the ordinary middle root region to \(R_A\); no other mark lies there. Importantly, take the \(R_B\) meridian \(b_0\) at a **smaller** upper radius than this bypass, and its left stem on the real left approach, or a parallel on the opposite side. The bypass of the \(R_A\) access stays outside that tiny \(R_B\) circle, and its initial parallel avoids the actual \(b_0\) stem. Thus choose actual based representatives of \(j,r,b_0\) with their two endpoint access branches to \(J_A,R_A\) disjoint from the actual \(R_B\) meridian stem and circle except for the one basepoint.

Join the two endpoint accesses from \(J_A,R_A\) to give an actual spanning arc \(\eta\) between these two marks, but round their joining corner a little to the side of the root so that the root is not on \(\eta\). This rounding is in a genuine tiny ordinary disk about the root and can be chosen disjoint from the departing \(b_0\) stem: the two endpoint accesses bound a small approach sector on the chosen half-turn side of that stem, and one rounds the corner in that sector. It creates no extra loop around a puncture because this tiny ordinary disk is branch-free and contains none of the four points. The resulting genuine \(\eta\) avoids all other true marks and avoids the actual based \(b_0\)-loop representative. Its small actual regular disk neighborhood \(U\) contains precisely \(J_A,R_A\), misses \(\tilde o\), and is disjoint from the chosen whole \(b_0\)-loop. It lies wholly in the actual polynomial inverse disk, including after the marked equivalence. Inside an ordinary small neighborhood of the rounded corner take a short common based path \(\lambda\) from \(\tilde o\) to \(\partial U\). The two original genuine meridian accesses for \(j,r\) are now homotopic rel their marked access ends to this common path followed by the respective two actual inside-\(U\) spokes. This follows by the branch-free tiny-corner rectangle isotopy; outside that little disk the real parallel accesses follow precisely the original paths already checked. The two genuine inside spokes are disjoint apart from their common start at \(\lambda\)'s endpoint; thicken the actual tree neighborhood of \(\eta\) to see them along its two parts. Thus \(j,r\) are the two genuine positively oriented based meridians in that actual two-puncture disk, with precisely a common based access and with their loop words as in (5). This verifies the crucial access property at the actual supplied two-color chart without postulating a free basis consisting of arbitrary conjugates.

Let \(u\) denote the genuine positively oriented based boundary circle of \(U\), transported by \(\lambda\). Since there are exactly the two actual punctures in this disk, the elementary two-puncture disk relation gives
\[
                             u=j r\quad\text{or}\quad u=r j
                     \qquad\text{in }H\le G,
\tag{6}
\]
according to the order of its two real spokes at the access. Either order suffices; in particular its ordinary free-group abelianization in the lower group is
\[
                                 [u]=3[A]\in H_1(G;\mathbb Z)
\tag{7}
\]
by (5). The order in (6) is not assumed from an unrelated chart. It is the true punctured disk boundary calculation at the chosen access.

Let \(h_k\) be the actual \(k\)-fold oriented Dehn twist about \(\partial U\) with support in a sufficiently thin collar of that circle. Choose the sign convention such that its action on the two inside meridian accesses is conjugation by \(u^k\), or equivalently change all \(k\)'s by their negatives; the conclusion covers both. The genuine root is fixed, since it is outside the support. The resulting actual based upper action \(a_k\) on \(H\) satisfies
\[
 \begin{split}
             a_k(j)&=u^k j u^{-k},\\
             a_k(r)&=u^k r u^{-k},\\
             a_k(b_0)&=b_0 .
 \end{split}
\tag{8}
\]
Indeed both genuine inside accesses enter the collar once from the common outside base path, and twisting contributes exactly the same boundary winding to each. Conjugation on an entire based meridian follows by reversing that access on its return. The actual \(b_0\)-loop misses \(U\) and its collar, so is fixed pointwise by the chosen representative. This is therefore an actual proven relative based action, not a proposed algebraic automorphism imported from a disk containing unrelated marks. If carrying the opposite Dehn twist sign on the actual oriented disk, (8) uses \(-k\); every algebraic conclusion below is unchanged.

## 3. A true free-group extension contradiction for every nonzero twist

Suppose \(h_k\) has a genuine compatible representative on the same supplied cover, up to isotopy preserving all actual marked \(R,J\) points. The necessity part of the exact mixed test @08:55:10.224617Z, with the actual constant upper access at the fixed root for the representative \(h_k\), produces an automorphism \(b\) of the actual lower group \(G\) extending this very based action \(a_k\) on \(H\): if a different representative were used, adjust the corresponding actual lower based automorphism by the genuine upper basepoint inner word, exactly as in that theorem. In particular we may use all the equalities (5),(8) without unspecified conjugations. Then
\[
          b(B)^2=b(B^2)=a_k(b_0)=B^2 .
\]
The true free-group unique-square-root property proved in that theorem implies \(b(B)=B\). On the other hand \(A=j\in H\), so
\[
                                  b(A)=u^k A u^{-k}.
\tag{9}
\]
Compare the two evaluations of the actual \(r=B A^2 B^{-1}\in H\):
\[
 \begin{aligned}
      b(r)&=B u^k A^2 u^{-k} B^{-1},\\
      a_k(r)&=u^k B A^2 B^{-1} u^{-k}.
 \end{aligned}
\tag{10}
\]
Their equality would imply that
\[
                             B^{-1}u^{-k}B u^k
\tag{11}
\]
centralizes \(A^2\): the two conjugators of \(A^2\) in (10) are \(B u^k\) and \(u^k B\). In the actual nonabelian free group with \(A\) a free-basis generator, its \(A^2\) centralizer is precisely \(\langle A\rangle\). For completeness this is the elementary free reduced-word centralizer fact for a basis generator (or the Cayley tree axis: commuting with the nonzero translation \(A^2\) preserves its axis and acts by a translation along it, so it is a power of that generator). The word (11) has zero abelianization because it is a commutator; among powers of the primitive basis generator \(A\), only the identity has zero abelianization. Thus (11) would be trivial, and \(u^k\) would commute with \(B\). The same centralizer statement for the other independent free generator then forces \(u^k\in\langle B\rangle\). But by (7) its abelianization is \(3k[A]\), nonzero when \(k\ne0\) and not belonging to \(\mathbb Z[B]\) because \(A,B\) are independent actual basis generators of the free group. This is a contradiction. It proves (1) for every nonzero \(k\) using the true simultaneous based extension restriction, not just homology of the marked boundary. No lower peripheral realization theorem is needed in the obstruction itself beyond the necessity of extending the actual ordinary covering action.

## 4. Genuine disappearance in both forgetful braid projections and in all integral data

The actual disk \(U\) contains just one ramified point \(R_A\) and one singleton point \(J_A\). Its pure full-twist mapping class \(h_k\) has a genuine ordinary disk identity isotope whose configuration motion fixes \(R_A\) and moves only \(J_A\) around it \(k\) times, with all other marks fixed outside \(U\). The equivalence of this motion and the boundary Dehn twist as marked disk classes is the ordinary two-point disk braid description: the pure generator is one full relative turn of the two marked points; it can be performed by a loop of either point about the other, and is also the twist about their encompassing disk. One may explicitly realize this point path by supported ordinary disk isotopy, reaching the same marked endpoint class; reversing orientation changes \(k\)'s sign only. Thus it is a genuine pure mixed configuration braid \(\beta_k\). If it were realizable by an actual compatible ordinary kernel lift, its endpoint must have the same fully marked mapping class \(h_k\) by actual evaluation path-lift comparison (cf. @08:55:10.224617Z §5), contradicting (1).

On forgetting the singleton marks, this actual braid is the constant ramified configuration (all ramified points were held fixed). On forgetting the ramified marks, the only moving singleton travels a loop in the actual known disk \(U\), which contains no other singleton mark; that loop contracts in the actual disk after its ramified puncture has been forgotten. Consequently its full singleton configuration braid is also the identity. In the filled closed surface \(F_g\), the individual singleton loop is integrally nullhomologous because it is contained in a disk, and every other individual trajectory is zero. Therefore the permutation is identity, the total \(T\) is zero, and all the exact cyclewise equalities \(J_i=T/2-2R_i\) of @08:17:21.179877Z hold. This is an explicit actual counterexample to sufficiency of those data for the simultaneous mixed braid image, even after both individual full-color braid classes are known.

The local obstruction is transported through the actual two-mark covering equivalence of §1 to every supplied cover with such a genuine distinct-color pair, which is available in the given connected simple-threefold situation. It forbids this precise local pure singleton-around-corresponding-ramified correction while preserving the fully marked mixed class. It does not rule out a different actual compatible move with more complicated motions of other marks that has the same desired spatial consequence, or prove an obstruction to reducing an arbitrary spanning disk width. QED.
