# The actual clean full-rank exterior seam tree has a nonnegative branch-slack flow and a half-cost root-genus bound

Supply the actual full-rank inactive pure-A lower B₀ with n proper A strings, genuine whole disjoint S,hS, clean essential seams, lower C sphere and genuine exterior known E₀ ball, from the exact unique complementary A-bank register [unique complementary occupied bank](poincare-r03-every-actual-full-rank-disjoint-orbit-inactive-ball-has-a-unique-complementary-a-occupied-cut-bank-and-a-marked-even-tip-patch-register.md). The actual exterior face family may now have arbitrary negative Euler cost, not just annuli or one pants. Let H be the real C-region dual tree, T_E actual exterior cut tree rooted at the unique actual A-containing R_A, and for each genuine exterior face/edge e let b_e be its number of actual boundary cuffs and p_e its genus. Let κ_E=Σ_e(2p_e+b_e−2) be the genuine exterior cost (clean, nonempty proper faces, so all χ≤0). All H leaves map to R_A as in [annular marked branch path](poincare-r03-an-actual-clean-full-rank-carrier-with-annulus-only-exterior-has-a-genuine-complementary-a-ball-and-toral-branches-in-a-marked-path-register.md). Define for each oriented edge away from root:
- T_e its actual farther-side subtree;
- a_e number of connected components of the full actual H preimage graph of T_e, i.e. the physical connected groups of actual C patches joined along their actual seams internal to T_e;
- s_e=b_e−2a_e.

Then the following exact constraints hold without any generic graph-to-geometry inference:
1. Every actual exterior edge satisfies b_e≥2, 1≤a_e≤floor(b_e/2), and s_e≥0 with s_e≡b_e mod2. Each actual preimage component uses at least two of the genuine outside cuff edges of its face. In particular no one-cuff exterior piece, of ANY genus, is possible in this supplied clean full-rank case.
2. For a genuine exterior vertex v≠R_A, with parent edge q and actual child edges e, its exact number c_v of actual C patches and true boundary genus h_v are
                        c_v=a_q+Σ_children(b_e−a_e),
                        h_v=Σ_incident p_f+b_q−a_q+Σ_children(a_e−1).
Its actual slack flow satisfies
                        s_q ≥ Σ_children s_e.
The difference equals the actual sum of (degree_H D−2) over its genuine C patches, all of which are planar annuli or surfaces with at least three cuffs.
3. For the actual root R_A,
                        c_A=1+Σ_root children(b_e−a_e),
                        h_A=Σ_root children(p_e+a_e−1),
                        2 h_A ≤ κ_E.
Moreover Σ_root children s_e ≤ n−2. (Thus in this supplied clean, nonempty exterior situation n≥2.) So the total positive slack in the genuine exterior branches is bounded by the available occupied strings and cannot appear from a branch with zero entering slack. Odd-cuff faces require positive slack, and annular faces have s=0. In particular an odd-cuff face cannot descend from an annulus WITHOUT an intervening larger-slack edge: in fact the nonnegative flow makes every farther descendant of a zero-slack edge itself zero-slack.
4. If κ_E≤1, the actual A-containing exterior bank is a genuine known lower BALL, recovering the previous exact annular and one-pants cases. If κ_E≤3 it has boundary genus at most1, hence is a genuine classical ball or toral bank (not necessarily ST). For arbitrary cost, this is a physical root-genus restriction, not a claim it admits a disc system or a source-preserving cap.

## Proof

The map from H to T_E is real: each connected C patch lies in the C boundary of one actual exterior cut bank, each projected exterior face has b_e genuine cuff circles, and each cuff gives one actual H edge joining the two adjacent patches mapping to the endpoints of that exterior face. The genuine lower cut graph is a tree because E₀ is known ball; H likewise is a tree of actual circles cut on known C. Every H leaf is a disk, and zero actual A tips would contradict injection of its essential seam into Y by the two real branchfree disk lifts. Thus all H leaves carry a pair of actual A tips and map to the actual single R_A. Distinct H leaf patches carry distinct pairs of tips, so at most n leaves. This uses the genuine parity register, not a chosen sign labeling.

For any edge e, its farther H-preimage has no full-H leaf and exactly b_e outside incident edges (the actual cuffs of P_e). Each connected component of it is a finite tree and must use at least two outside edges: otherwise its sum of full degrees is ≤2V−1, so some vertex would be a full H leaf, impossible. It follows that b_e≥2, a_e≥1 because that genuine farther bank has actual C patches, and 2a_e≤b_e. There is no hypothesis that the farther preimage is connected; multiple components are counted exactly. Their total internal edge count is Σ_{f internal to T_e} b_f, so their total vertex count is Σ_internal b_f+a_e. For a parent subtree subtract the counts of its immediate children to obtain c_v=a_q+Σ(b_e−a_e). For the root use H connected and its total edge count Σ_all b_f, giving c_A=1+Σ(b_e−a_e). All these are literal counts of the genuine C regions, including those with several cuffs.

Every cut vertex has connected boundary by actual lower Mayer–Vietoris H₂=0 (edge faces have nonempty boundary) and classical embedding. Its true boundary is assembled from its incident genuine projected faces (possibly higher genus) and its c_v planar C patches. Each cuff is precisely an incidence between a face and one C patch on that bank. Thus the actual boundary Euler formula is
               2−2h_v=2c_v + Σ_incident(2−2p_f−2b_f),
or h_v=1−c_v+Σ_incident(p_f+b_f−1). Substitution gives the exact genus formulas above. No abstract surface gluing is used to classify an unknown bank beyond its true boundary genus.

For each nonroot v its actual C patches are nonleaves, so their individual degree in H is at least2. Summing their actual degrees gives b_q+Σ_child b_e, hence
           Σ_{D mapping to v}(degree_H(D)−2)
           = b_q + Σ_e b_e −2c_v
           = (b_q−2a_q)−Σ_e(b_e−2a_e)
           = s_q−Σ_e s_e ≥0.
This is the stated nonnegative flow. For the root the corresponding sum equals −2−Σ_root s_e. A root degree1 patch contributes −1; degrees≥2 contribute nonnegative. (Nonempty seam family gives no isolated H vertex.) Hence if L is the number of actual H leaves, −L ≤ −2−Σ_root s_e, or 2+Σ_root s_e≤L≤n. This proves the root slack budget. The degenerate empty exterior cut family cannot occur in the genuine connected positive χ setting with inactive N, as the previous occupancy theorem notes; alternatively its only root H vertex would be isolated and not satisfy the leaf argument.

Finally a_e−1≤(b_e−2)/2 by true preimage constraint, and p_e integer. Therefore
              2h_A = Σ_root(2p_e+2a_e−2)
                    ≤ Σ_root(2p_e+b_e−2) ≤ κ_E .
All individual costs nonnegative by cleanliness and negative-Euler/annular surface types. This proves the actual half-cost bound. Boundary genus0 gives a genuine ball and genus1 a genuine classical toral bank in the known lower S³, but nothing here determines an internal compressing disk or the branch tangle.
