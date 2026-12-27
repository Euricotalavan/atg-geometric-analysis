# The actual genus-two seam subgroup of a partial double with malnormal complementary face has an exact three-condition malnormality test

**R614 — exact amalgam criterion separating own-side malnormality, true cross incidences and four alternating relations.** Let \(F\) be a group with two actual subgroups \(P,Q\), and put \(C=P\cap Q\). Assume \(P\) is malnormal in \(F\). In the ordinary double \(U=F_1*_{P}F_2\), use the true copy markings of the factors, and let \(R=Q_1*_{C}Q_2\) be its canonical injected subgroup (the inclusions of the two indicated subgroups and common \(C\) are literal, not chosen up to arbitrary isomorphism). Then \(R\) is malnormal in \(U\) **if and only if** all three following actual subgroup conditions hold in \(F\):

1. \(Q\) is malnormal in \(F\).
2. For every \(f\in F\), a nontrivial intersection \(Q\cap f P f^{-1}\) implies \(f\in QP\).
3. There is no equality
   \[
                   p\,q'=q\,p'
   \]
   with \(p,p'\in P-C\) and \(q,q'\in Q-C\). Equivalently no reduced four-syllable alternating word in the true \(P,Q\) with all four syllables outside their common \(C\) dies in the actual \(F\).

In particular the test is valid for the actual partial ordinary double of either rational bank of a normalized punctured-torus amalgam, when its actual complementary face subgroup is malnormal. Here \(F\) is the real handlebody group, \(P\) the actual complementary face group, \(Q\) the actual once-punctured-torus \(J\) group, and \(C\) the real common cuff. The natural \(R\) is the group of the actual closed genus-two \(D(J)\) boundary of that partial double, with its genuine two half-copy inclusions. No assertion is made that conditions 1--3 are automatically true in that residual, even if its two original face subgroups happen to be individually malnormal. The theorem is purely the stated marked group criterion; it does not deduce an embedded annulus or actual source recognition from an abstract alternating relation.

## 1. The two exact Bass--Serre subtrees

By ordinary normal form the natural map \(R=Q_1*_{C}Q_2\to U\) is injective: every reduced alternating word in the \(Q_i\) with syllables outside \(C\) is an alternating word in the \(F_i\) with syllables outside \(P\), because \(P\cap Q=C\). Its actual intersections satisfy
\[
                  R\cap F_i=Q_i,\qquad R\cap P=C .
\]
Indeed a reduced word of length at least two from \(R\) has ambient alternating length at least two, so cannot lie in a single vertex factor; a length-one word in the opposite vertex factor can lie in \(F_i\) only through the actual identified \(P\), where its \(Q\)-part is just \(C\). This is an equality for the indicated based copies.

Let \(T\) be the Bass--Serre tree of \(U\): vertices of its two types are the actual left cosets \(U/F_i\) and edges are \(U/P\). With the actual reference edge \(P\), its endpoints are the two indicated \(F_i\). Let \(T_R\) be the genuine embedded subtree given by the ordinary Bass--Serre tree of \(R\) under the coset maps \(R/Q_i\to U/F_i\), \(R/C\to U/P\). They are injective by the two exact subgroup intersections just proved, and respect incidences, hence give a connected simplicial subtree. In particular the \(R\)-stabilizer of the reference type-\(i\) vertex is the literal \(Q_i\), and the incident edges of \(T_R\) at that reference vertex are exactly \(qP\) for \(q\in Q_i\). There is no inference from an arbitrarily immersed subgroup graph here.

The stabilizer of an actual ambient edge \(gP\) is \(gPg^{-1}\). At a common actual vertex \(gF_i\), its two distinct incident edges have respective stabilizers \(g f_1 P f_1^{-1}g^{-1}\) and \(g f_2 P f_2^{-1}g^{-1}\), with \(f_1P\ne f_2P\) in the true \(F_i/P\). Their intersection is trivial by malnormality of \(P\) in \(F_i\). The action has no inversions, preserving vertex types. It follows that the fixed subtree of any nonidentity elliptic element in \(T\) is either a single vertex or a single edge with both endpoints: it is a nonempty connected subtree, and containing two distinct adjacent edges would give the prohibited intersection. If such an element preserves the actual invariant subtree \(T_R\) (or a translated one), it fixes a vertex of it: project an actual fixed vertex along the unique closest vertex in that nonempty connected subtree. Equivariance and uniqueness of this projection give the assertion. A hyperbolic element preserving one of these subtrees has its full axis in it, by convexity of a subtree of a tree and the segments joining successive vertices of its orbit. These elementary tree assertions are valid whether or not the indicated actions are minimal.

## 2. Necessity of all three conditions

Suppose first that \(Q\) is not malnormal in the actual \(F\). Choose \(f\in F-Q\) with a nonidentity \(h\in Q\cap fQf^{-1}\). In a single actual \(F_i\), the same \(f_i\) is outside \(R\) by \(R\cap F_i=Q_i\), while \(h_i\) is in \(R\cap f_i R f_i^{-1}\). Thus \(R\) is not malnormal. This proves condition 1 is necessary.

Suppose condition 2 fails, so \(f\notin QP\) and \(1\ne q=f p f^{-1}\in Q\) with \(1\ne p\in P\). In \(U\) the actual \(p\) is shared, so
\[
        q_1=f_1 p f_1^{-1},\qquad q_2=f_2 p f_2^{-1},
        \qquad
        q_1=(f_1 f_2^{-1})\,q_2\,(f_1 f_2^{-1})^{-1}.
\]
Here \(q_1,q_2\) belong to the true \(R\). But \(f_1 f_2^{-1}\notin R\): since \(f\notin QP\) in particular \(f\notin P\), its displayed word is reduced of length two in the actual ambient amalgam. A representative in \(R\) must then have an ambient reduced word of equal length with the same alternating vertex types and syllables \(q'_1\in Q_1-P,\ q'_2\in Q_2-P\). By the uniqueness of normal form modulo the actual edge subgroup \(P\), equality of these reduced words would imply \(f_1=q'_1 p_0\) with \(p_0\in P\), contradicting \(f\notin QP\). This argument is independent of the possible choice of first/last edge multipliers; they are absorbed into these genuine syllables, and only the actual left coset \(f_1P\) matters at the initial vertex. Thus the displayed nonidentity conjugacy gives a nonmalnormal overlap, so condition 2 is necessary.

Suppose condition 3 fails: \(p q'=q p'\) with all four actual syllables outside \(C\) in their indicated subgroups. In the genuine \(U\), the two \(P\)-elements \(p,p'\) are shared, so
\[
                   q_i=p\,q_i'\,(p')^{-1}\quad(i=1,2).
\]
Taking the true reduced word \(h=q_1 q_2^{-1}\in R\) gives
\[
                  h=p\,(q'_1(q'_2)^{-1})\,p^{-1}.
\]
Both two-syllable words are nontrivial since \(q,q'\in Q-C\) lie outside the actual \(P\). But \(p\notin R\) by \(R\cap P=C\). Therefore this is a genuine nontrivial overlap \(R\cap pRp^{-1}\) for an element outside \(R\), violating malnormality. This proves condition 3 is necessary without any topological assertion about the origin of such a relation.

## 3. Sufficiency, covering elliptic and hyperbolic overlaps

Assume all three conditions, and suppose \(1\ne h\in R\cap gRg^{-1}\) for an actual \(g\in U-R\). The element preserves both genuine subtrees \(T_R\) and \(gT_R\).

If \(h\) is hyperbolic, its full axis is contained in both subtrees. In particular they share an actual edge \(rP=g sP\) for \(r,s\in R\), and another edge adjacent along that axis at either endpoint. Conjugate the configuration on the left by \(r^{-1}\) and replace \(g\) by
\[
                         k=r^{-1} g s \in P .
\]
This adjustment sends the first tree to \(T_R\), the translated tree to \(kT_R\), and their shared first edge to the reference edge \(P\). It does not make \(k\) an element of \(R\), because multiplying the original \(g\) on either side by an element of \(R\) cannot do so. In particular \(k\in P-C\). It fixes the two endpoints of the actual reference edge. The next shared edge adjacent at a chosen type-\(i\) reference vertex therefore has both forms
\[
                              qP=k\,q'P
\]
with \(q,q'\in Q_i\), by the exact incident-edge description of \(T_R\) and \(kT_R\). This edge differs from the reference edge, so \(q,q'\notin P\), hence are in \(Q_i-C\). The equality of actual cosets gives \(k q'=q p'\) for some \(p'\in P\). If \(p'\in C\), then \(k=q p'(q')^{-1}\in Q_i\), contradicting \(k\in P-C\). Hence \(p'\in P-C\). The resulting forbidden four-syllable relation in the actual \(F_i\), read in its given copy of \(F\), violates condition 3. This excludes the hyperbolic overlap case.

If \(h\) is elliptic, there is a genuine fixed vertex \(v\in T_R\) and a genuine fixed vertex \(w\in gT_R\), by the projection property of §1. If they are equal, the two actual subtrees already share a fixed vertex. If they differ, the fixed subtree has at most one edge by the genuine \(P\)-malnormality calculation, so \(v,w\) are adjacent endpoints of an \(h\)-fixed edge. Write \(v=rF_i\) for \(r\in R\), conjugate by \(r^{-1}\), and write that incident edge at the new reference vertex as \(fP\) with actual \(f\in F_i\). Now
\[
                    1\ne r^{-1} h r\in Q_i\cap fPf^{-1},
\]
the two factors being its actual reference vertex stabilizer in \(T_R\) and the actual ambient edge stabilizer. Condition 2 forces \(f\in Q_iP\), so the actual edge \(fP\) is one of the edges of \(T_R\) at that vertex. Consequently the other endpoint of our original fixed edge also lies in \(T_R\). Since that endpoint was \(w\in gT_R\), this makes the two genuine subtrees share an actual fixed vertex in this case as well.

At a common fixed vertex of type \(i\), write it as \(rF_i=g sF_i\) with \(r,s\in R\), and adjust the configuration by \(r^{-1}\) as above. This gives \(k=r^{-1}g s\in F_i\) but \(k\notin R\), hence \(k\notin Q_i\). The nonidentity adjusted \(h'=r^{-1}h r\) fixes the actual reference vertex and belongs to each of \(R,kRk^{-1}\). Its actual stabilizer in the first is \(Q_i\), and in the second is \(kQ_i k^{-1}\), because \(k\in F_i\) fixes that reference vertex. Thus
\[
                            1\ne h'\in Q_i\cap kQ_i k^{-1}.
\]
This contradicts condition 1 on the actual \(Q_i\subset F_i\). The elliptic overlap case is excluded too. Every nonidentity element of a group acting without inversions on a simplicial tree is elliptic or hyperbolic as used here, so these two cases exhaust possible overlaps. This proves the exact criterion.

## 4. Exact partial-double application, without assuming the extra conditions

In the actual marked punctured-torus cap-amalgam of [the finite atoroidal normalization](poincare-r03-a-genuine-one-port-primary-minimum-double-failure-has-a-finite-atoroidal-normalization-to-three-marked-residual-types.md), or its actual two-bank descents, fix either actual rational handlebody bank. Let \(P\) be the true complementary one-cuff face subgroup and \(Q\) the genuine shared \(J\)-face subgroup, based at a real point on the common cuff, and \(C\) its actual infinite cyclic subgroup. Both face maps into the actual handlebody group \(F\) inject. The real partial doubling across the actual complementary face gives the ordinary actual group \(U=F*_PF\). The actual boundary of this partial double is the genuine \(D(J)\), made from the literal two copies of \(J\) glued on their common cuff, and its actual subgroup \(Q*_C Q\to U\) injects by the two-sided relative boundary-incompressibility and [the genuine lower-genus separator double theorem](poincare-r03-the-actual-nonvacuous-one-port-atoroidal-residual-types-have-injective-low-genus-separators-in-their-ordinary-doubles.md). In particular \(P\cap Q=C\) in the actual \(F\): an \(x\in P\cap Q-C\) would give the reduced nonidentity \(x_1x_2^{-1}\) in the real \(D(J)\) surface amalgam, becoming the identity in the real partial-double amalgam \(F*_P F\), impossible. This verifies the actual marked intersection needed in the group criterion, not an arbitrary imposed free-product structure.

If \(P\) is malnormal in this actual free group \(F\) (as arranged on the normal bank in the finite descent, or supplied on the successful face), the above exact criterion therefore tests malnormality of the true genus-two boundary subgroup in the real partial double. Conditions 1, 2 and 3 are concrete additional possibilities to be checked in the actual geometry, and we have **not** inferred any of them merely from \(P\)'s malnormality or from both original face injections. In particular no hyperbolicity of the full ordinary double is deduced here. \(\square\)
