# Actual singleton winding collars hide exactly their incident residual folds

Let \(V\) be an actual residual orientable handlebody whose boundary is decomposed by disjoint nontrivial seams into \(\pi_1\)-injective bottom pages \(F\) and complementary pages \(W\), with one side of each type at every seam. Suppose a selection of actual seams \(c_i\) has pairwise disjoint **singleton winding collars**: embedded solid tori \(U_i\subset V\) with \(\partial U_i=P_i\cup R_i\), where \(P_i=U_i\cap\partial V\) is an annular collar of just \(c_i\), \(R_i\) is its one real frontier annulus, and the winding of \(P_i\) in \(U_i\) is \(m_i\ge2\). Take the actual remaining part \(V^0\); keep the old page interiors and replace each \(P_i\) by \(R_i\), with its genuine \(F/W\) sides, defining the **normalized** seam \(c_i^0\) at its core. A fold means two distinct actual incident rim lifts of one bottom lift having the same opposite \(W\)-lift.

Then the actual relative folds in \(V\) are precisely the normalized folds in \(V^0\) on two **unreplaced** seam occurrences, with the actual lifts compared by the original page stems. In particular, a normalized fold not already present in \(V\) is genuinely incident to a normalized winding collar; after normalization of an originally no-fold pattern, every actual two-contact disk in \(V^0\) must meet one such normalized collar. This statement uses actual isolated singleton tori, not a cluster with several exterior collars. It does not assert that original no-fold survives normalization, or that these new disks lift to the old top level.

## 1. The true complementary spanning arcs differ by a nonedge residue

The old outside of the disjoint singleton tori is connected: each \(U_i\) has just one connected genuine frontier in that outside, and no \(U_i\) can join two outside components. Each frontier core is nontrivial in \(V\), being the old seam class. Thus actual annular cuts give an injected \(L^0=\pi_1V^0\) and the genuine star amalgam
\[
 L=\pi_1V=L^0*_{\langle p_1\rangle=\langle u_1^{\,m_1}\rangle}\langle u_1\rangle
       *\cdots*_{\langle p_k\rangle=\langle u_k^{\,m_k}\rangle}\langle u_k\rangle ,
\]
where \(p_i\) is a signed actual core and \(u_i\) is a suitable orientation of the actual \(U_i\) core. The graph and its group follow by van Kampen; no abstract choice of cyclic subgroups replaces the annuli. The cut piece is itself a handlebody: it is irreducible by these incompressible annular cuts, and its subgroup of the free \(L\) is free. A compact orientable irreducible manifold of free fundamental group and with nonempty boundary is a handlebody; compress its boundary to incompressible boundary and use the cut free factors, with the remaining spherical pieces balls. In more detail, an injected positive-genus closed boundary group cannot lie in a free group, and any sphere in an irreducible piece with such boundary cuts off a ball by pushing it slightly in. The removed real disk neighborhoods restore a regular neighborhood of the resulting graph of balls and one-handles.

For each seam choose paths from a common basepoint via the fixed \(F\) and \(W\) base stems to the two physical endpoints on the opposite sides of its collar. For \(i\) replaced, choose a proper spanning arc in \(R_i\), and a spanning arc in \(P_i\) with the same endpoints. Their union, after rounding, is a simple loop on \(\partial U_i\) crossing its core slope once, because the two arcs run through the complementary annuli. Its image in \(\pi_1 U_i\) is \(u_i^{k_i}\) for some \(k_i\) coprime to \(m_i\): in any integral meridian–longitude basis, the curve of winding \(k_i\) and the core slope of winding \(m_i\) form determinant \(\pm1\). In particular the spanning-loop difference is **not** in \(\langle u_i^{m_i}\rangle\). Changing marked spanning arcs shifts that exponent by a multiple of \(m_i\); reversing the path can change its sign without changing this conclusion.

Every page group can be based inside \(V^0\), by trimming its real boundary collars and then identifying the new half-collars. It injects there because the original page injects in \(V\). For an unreplaced label \(e\), let \(t_e^0=t_e\in L^0\) be the true \(F\)-to-\(W\) transport. For each replaced label \(i\), use the real \(F\)-side endpoint stem as the based stem for \(U_i\) in the displayed amalgam. The true transports then satisfy
\[
                 t_i=u_i^{k_i}t_i^0,\qquad
 \langle p_i\rangle
       \subset H_F\cap t_i^0 H_W(t_i^0)^{-1}.
\]
Indeed the old spanning arc followed by the inverse of the new one gives the signed loop just computed. Here \(H_F,H_W<L^0\) are the actual page groups and the inclusion of the edge group uses the same endpoint stems. At the chosen \(F\)-lift, the incident fibers for a given label are parametrized by its actual \(H_F/\langle p_i\rangle\) cosets, with the corresponding signed edge subgroup for an unreplaced seam. Both old and normalized patterns have this same source parametrization.

## 2. Normal forms retain exactly the untouched fold addresses

A comparison at one \(F\)-lift can occur only for two occurrences with the same \(W\)-type. With their actual bottom translations \(h,h'\in H_F\), it means equality of \(h t_e H_W\) and \(h't_f H_W\) in \(L\), or equivalently \(t_e w t_f^{-1}\in H_F\) for the indicated \(w\in H_W\) and bottom translation difference. For unreplaced \(e,f\), the equality is entirely in injected \(L^0\), hence identical to the normalized fold comparison, keeping its source distinctness.

If exactly one label is replaced, the expression has a single nonedge \(U_i\)-syllable between \(L^0\) terms, so cannot lie in \(L^0\). If both labels are replaced and different, the two nonedge syllables from distinct true leaf tori cannot cancel in the star-amalgam normal form, again ruling out equality. For the only remaining case, both occurrences have the **same** replaced label \(i\). The expression to test is
\[
           u_i^{k_i}\bigl(t_i^0 w (t_i^0)^{-1}\bigr)u_i^{-k_i}.
\]
Normal form places it in \(L^0\) only when the middle factor belongs to \(\langle p_i\rangle\); then conjugation by \(u_i^{k_i}\) fixes that factor. The equality therefore forces the exact bottom translation difference \(h^{-1}h'\) into the genuine edge group \(\langle p_i\rangle\). These are the same source rim occurrence, not a fold. This proves the fold law including returns to different lifts of the same real rim.

A true two-contact meridian of the normalized cut piece, put in minimal position, lifts with one essential \(F\)-arc and one essential \(W\)-arc and gives precisely a normalized fold, as in [the actual residual four-disk criterion, §1](poincare-r03-residual-no-fold-is-exactly-the-four-disk-condition-after-actual-maximal-compression.md). Thus it cannot use only unreplaced seams if the original was no-fold. The nonedge exponent explains the limitation of a physical descent: the normalized spanning track cannot in general be replaced by an old boundary track through \(P_i\), since they differ by a core power outside the actual meridian contact's edge cyclic. No group hypothesis on the original closed output is used.
