# Each fixed closed pants-stabilizer fibre has only finitely many actual finite restored point-push gluings

**R572/R573 — uniform count fibre by fibre, not over the entire point-push group.** Supply the actual point-pushed separating level of [the bounded pants-stabilizer factorization](poincare-r03-the-actual-finite-point-push-residual-has-a-bounded-pants-stabilizer-factorization-and-cyclic-kernel-fibres.md), with the chosen capped face genus at least two, the other face positive genus, and the genuine rim \(\gamma\) now at distance at least **four** from both old marked bank disk sets. Fix one of its genuine relative path templates of length \(r\le N\), and fix a tuple of actual closed stabilizer images satisfying the indicated closed relation. Over this fixed tuple there are at most
\[
                         12^{\,2r+3}(2r+3)!
\]
different pointed push maps \(f\) that can have a finite restored (meridional or reciprocal) cap. The same bound holds for the full framed-plus-reciprocal relative gluing classes over this fixed fibre, including all reciprocal integer parameters together. It is independent of the fixed closed tuple; the possible closed tuples themselves are **not** bounded or finite by this theorem. Redundant cyclic exponents can still represent the same map.

## 1. Realization by one actual fixed word of twists

The genuine factorization theorem writes all maps in the fixed fibre as
\[
                         f=U_0^{k_0}\cdots U_r^{k_r} f_0
\]
with \(f_0\) one fixed actual pointed push and each \(U_i\) a fixed actual primitive simple based push, conjugated by the indicated pointed class in that fibre. Choose an actual framed lift \(\widehat f_0\) of \(f_0\) in the boundary-fixed mapping class group of the once-bordered genus-\(h\) face. For each \(U_i\) choose the actual annular neighborhood of a genuine simple based loop realizing it, then remove the true crossing disk to obtain its real pair of pants with boundary \(\gamma,b_{i,+},b_{i,-}\). The framed Birman sequence and [Chen–Salter Proposition 2.7(3)–(4), physical p. 5](https://people.math.harvard.edu/~salter/research/virtualsplitting.pdf#page=5) realize a lift as the two opposite twists
\[
                    T_{b_{i,+}} T_{b_{i,-}}^{-1}
\]
up to a power of the central boundary twist; if the indicated push convention is inverse, interchange the \(+\) and \(-\) labels. These are actual level curves disjoint from \(\gamma\). Both may belong to a separating simple push, and no nonseparating assumption is needed. Any two framed lifts of the same pointed map differ by an integer twist of the actual cuff, which becomes exactly a level twist on \(\gamma\). The genuine reciprocal cap changes the same boundary twist by its actual integer, up to a fixed sign. Thus all genuine framed restored gluing maps in this fixed fibre have the form
\[
   \left(\prod_{i=0}^{r} T_{b_{i,+}}^{k_i}T_{b_{i,-}}^{-k_i}\right)
                         T_\gamma^{u}\,\widehat f_0\,\phi ,
          \qquad u\in\mathbb Z ,
\]
where \(\phi\) is the original marked gluing and the displayed word order is the given actual regluing convention. The central cuff term commutes with each relative lift, so may be moved to the stated position. This expression includes all genuine integer reciprocal parameters and all framing choices, without requiring a unique presentation in cyclic exponents.

The actual new baseline gluing \(\widehat f_0\phi\) still has the same individual distances from the true \(\gamma\) to both disk sets, since the fixed actual push is supported on its face and fixes the cuff. All \(2r+3\) indicated word labels are disjoint from or equal to \(\gamma\). Enlarge the exponent family by allowing the two opposite exponents independently; this is just an over-count of actual full gluing mapping classes and needs no assertion that an enlarged gluing is a point-push cap or an integral homology sphere.

## 2. The finite marked count, and the distinction from a tuple bound

Apply the [actual fixed-word finite-group gluing register](poincare-r03-a-fixed-actual-word-of-level-twists-disjoint-from-a-far-rim-has-a-uniform-finite-group-gluing-register.md) to this ordered list of \(2r+3\) genuine level curves. That theorem allows repeated labels, physically conjugates remaining labels and rebuilds the drilled parent when a short twist is absorbed, and does not require the enlarged baseline or its recipients to be homology spheres. It gives the stated finite bound on the full gluing map classes with finite actual closed group.

The boundary-fixed relative mapping class group of our once-bordered face injects into the mapping class group of the closed real level by extending by identity on the other face. Indeed [Farb–Margalit, Theorem 3.18, physical p. 98 / printed p. 88](https://pagine.dm.unipi.it/~a019210/Farb%20Magalit_Primer%20on%20Teichmuller%20theory.pdf#page=98) describes its entire inclusion kernel by complementary punctured-disk boundary components and pairs of boundaries cobounding complementary annuli. Here the other actual face has positive genus and there is only one relative boundary, so neither type of generator occurs. Equality of full gluing mapping classes after composition by the fixed original gluing therefore implies equality of their actual relative face maps. Forgetting the framing takes these to the actual pointed \(f\). This proves the same finite bound on pointed push maps in the fixed closed tuple fibre.

For example when only one cyclic coordinate varies and all other coordinates are fixed, the resulting pointed push maps are pairwise distinct by infinite order of its simple-loop generator, so there are finitely many possible values of that coordinate, and for a chosen genuine framing only finitely many actual reciprocal integers. More generally the count is on distinct full framed-plus-reciprocal maps and on distinct pointed maps, not on presentations with multiple changing coordinates or on separately redundant framing and reciprocal pairs. The closed stabilizer-image tuple still ranges through an unbounded group relation. Thus this result strictly shrinks every fixed fibre of the earlier finite-cap normal form to a uniform finite marked register; it supplies neither a bound on the number of such fibres nor arbitrary simply connected source recognition. \(\square\)

