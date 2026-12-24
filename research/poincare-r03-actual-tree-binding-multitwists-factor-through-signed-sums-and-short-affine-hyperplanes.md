# Actual tree-binding multitwists factor through signed sums and short affine hyperplanes

Use the [actual two-sided tree-binding construction](poincare-r03-actual-tree-bindings-with-at-most-one-root-have-a-hyperbolic-common-outside.md) and its [simultaneous systole-one outer horotori](poincare-r03-actual-two-sided-tree-bindings-have-a-weighted-short-outer-restoration-gate.md) for one given distance-at-least-three splitting of genus \(g\). Fix the marked old cuff-edge set, the common hyperbolic outside \(N\) and each genuine outer torus with primitive fibre slope \(f_J\). Modify the *original Heegaard gluing* by arbitrary integral twists with exponents \(n_i\) along the disjoint old cuffs. For each original tree block \(J\) there are fixed signs \(\epsilon_i\) and a signed total
\[
 t_J=\sum_{i\in J}\epsilon_i n_i .
\]
On the same actual outer torus the resulting attached piece is still a solid torus and its actual meridian, oriented by the fixed positive section coefficient, is
\[
 \mu_J(t_J)=\mu_J(0)-m_Jt_J f_J,\qquad
 \Delta\big(\mu_J(t_J),\mu_J(t'_J)\big)=m_J^2|t_J-t'_J|.
\]
Thus the actual closed type, relative to \(N\), depends only on the block totals. If the moved manifold has finite fundamental group, its exponent vector belongs to a finite union of the affine hyperplanes \(t_J=t\); for each named block it suffices to use at most
\[
 \min\left\{\left\lceil 12/m_J\right\rceil,\ 
               1+\left\lfloor24\sqrt3/m_J^2\right\rfloor\right\}
\]
values of \(t\), and blocks with \(e_Jm_J>24\sqrt3(g-1)\) need not be used. When \(N\) has one cusp and \(m_J\ge2\), at most one total has cyclic original group, in particular at most one total has trivial group. Multiple integer vectors can realize the same total. No assertion is made that the moved gluing keeps the seed's distance.

## 1. The actual old meridians and elimination in a marked section

Keep each twist supported in its actual old annular collar, and drill the core of that collar. The two banks away from it and the two actual annular mouths are unchanged. In its normal disk a meridian is one turn about the drilled point; inserting the annular twist into one of the two glued half-collars adds \(n_i\) signed turns in the level-core direction before that circuit closes. This gives the usual level-collar meridian change \(\mu_i(0)\mapsto \mu_i(0)+\epsilon_i n_i f_i\) on the **same drilled torus**, with sign fixed by the chosen orientations; see the local Heegaard gluing/surgery rule in [Calegari, *Floer theories*, Theorem 1.4 proof, physical PDF p. 3](https://math.uchicago.edu/~dannyc/courses/heegaard_2020/floer_theory_notes.pdf#page=3). The normal disks and collars are disjoint, so these are simultaneously the genuine fillings of the fixed level drill, not just meridian changes on abstract tori. The fibre \(f_i\) in each inner cusp is the oriented restriction of the same regular fibre \(f_J\) of the binding. On reversing a section orientation the corresponding sign is absorbed into \(\epsilon_i\).

The actual restored base of a tree block is a disk. In the model of the fixed drilled binding omit one additional small interior disk about its exceptional point, or about a regular point if \(m_J=1\). This is a genuine additional solid-torus collar \(V_*\); the remainder outside all the inner tori is a trivial oriented circle bundle over a disk with holes. Choose a section there. Orient its outer circle \(s_o\), extra inner circle \(s_*\), and old inner circles \(s_i\) as boundary circles of this one oriented base. In first homology, \(s_o+s_*+\sum_i s_i=0\). The real meridian of \(V_*\) is \(m_J s_*+\beta_*f_J\), after orientation so that \(m_J>0\), with \(\gcd(m_J,\beta_*)=1\). If the extra point is regular use \(m_J=1\); no singular fibre is introduced there. Each old restored meridian has geometric fibre distance one, so orient it with section coefficient \(+1\); the signed collar formula gives \(s_i+(\beta_i+\epsilon_i n_i)f_J\).

All the old restorations are transverse with distance one and merely cap the corresponding base holes by regular fibre disks. The resulting attached piece is an actual Seifert solid torus over the disk with its one possible exceptional fibre of unchanged order \(m_J\). Its outer meridian is the primitive kernel class with positive section coefficient in the actual outer torus: eliminating the inner section classes gives
\[
 m_Js_o-\left(\beta_*+m_J\sum_i(\beta_i+\epsilon_i n_i)\right)f_J .
\]
This is primitive by \(\gcd(m_J,\beta_*)=1\) and indeed generates the kernel because the attached piece is a solid torus. The determinant in the basis \((s_o,f_J)\) gives the asserted intersection. For identical totals the outer meridians are identical; matching meridians give an actual relative-homeomorphism of the resulting solid-torus fillings fixing the full marked outside \(N\). This conclusion does not claim equality of the new embedded levels.

## 2. The actual finite-group hyperplanes and the one-cusp gate

If every genuine outer slope has length \(>6\), slightly shrink the simultaneous horotori and apply [Lackenby, *Word hyperbolic Dehn surgery*, Theorem 3.1, physical PDF p. 12](https://arxiv.org/pdf/math/9808120#page=12) to the true simultaneous solid-torus filling of \(N\). Its group is infinite. For a given block, every \(\mu_J(t)\) has the same perpendicular component relative to its primitive fibre, nonzero since their geometric intersection is \(m_J\). The parallel component moves by a lattice step of length \(m_J\ell(f_J)\). Therefore the real interval of \(t\) whose slope length is at most six has length strictly smaller than \(12/(m_J\ell(f_J))\le12/m_J\), or is empty. This gives the first count. For two short values, the parallelogram of their lattice vectors has area at most \(36\), whereas each unit for the determinant has area at least \(\sqrt3/2\); thus \(m_J^2|t-t'|\le24\sqrt3\), giving the second count. The unchanged weighted end estimate and \(\Delta(\mu_J(t),f_J)=m_J\) imply that any named short block has \(e_Jm_J\le24\sqrt3(g-1)\), exactly as for the original restoration. This proves the stated necessary hyperplane union without requiring any new distance hypothesis.

If there is only one block, the oriented finite-volume hyperbolic outside has one torus boundary and is irreducible and non-Seifert. The [Culler–Gordon–Luecke–Shalen Cyclic Surgery Theorem, physical PDF p. 2](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=2) applies to its two actual closed fillings with cyclic groups, allowing the trivial group. Two different totals would have distance at least \(m_J^2>1\) if \(m_J\ge2\), so at most one total is possible. For \(m_J=1\) it likewise allows at most two consecutive totals. No existence of such a filling is asserted.
