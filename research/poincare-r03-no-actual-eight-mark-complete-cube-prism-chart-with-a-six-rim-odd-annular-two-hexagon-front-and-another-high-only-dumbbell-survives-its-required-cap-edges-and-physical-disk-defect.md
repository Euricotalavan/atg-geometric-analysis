# No actual eight-mark complete cube-prism chart with a six-rim odd-annular two-hexagon front and another high-only dumbbell survives its required cap edges and physical disk defect

**R735 strengthened exact scoped closure.** Supply the genuine globally eight-mark one-physical-sphere original-prime complete d0/d1 disk chart, coherent cube/single-prism lowest register, total defects (4,8,4). Supply a genuine first M2 normalized one-annular one-disk torus of local intermediate defect four with actual complete unmarked essential annular F_h, two genuine monogon rim occurrences and complete unmarked square X_h. Its true d1 roster is exactly two H6 and the h0 ribbon is the actual high-only dumbbell111. Suppose the remaining global positive intermediate defect is carried by two other H6 on a genuine SECOND normalized M2 side whose actual retained patch likewise consists only of these two high disks and their actual h0 dumbbell111, with two true length-one leaf rim occurrences and one outside length-four rim occurrence. The latter can be another supplied odd-annular torus or the spherical chart with two marked monogon disk caps plus one square. We only use the true rim occurrences, not the second leaf markers' distinct physical face identities or any second-annulus separation. Then the actual chart is impossible.

This strengthens and supersedes for this particular scope the earlier two-annulus three-piece finite test @14:04:51.962395Z13183B. No assumption that arbitrary charts have this second high-only dumbbell, and no elimination of secondary theta-with-square or mixed high rosters. Other upper faces may have positive defect; the physical disk pressure below simply uses their nonnegative actual defect, not that they are zero.

## 1. Actual M1 allocation and direct sole-local-eight veto

There are precisely four actual positive-defect H6 disks globally, so global F1=8 and every true positive normalized M1 local defect a multiple of four give one local-eight boundary T or two local-four boundaries.

If all four high disks lie on one actual T of local eight, its c+2g=4 with c0 impossible in the supplied complete active chart; thus at most four actual distinct complete lower cap faces. The two supplied M2 dumbbells have no intermediate squares: their six distinct genuine h0 paired bands account for all twelve high h0 occurrences. Every such band pairs two different real lower cap faces on a single true M0 sphere, and two distinct bands cannot repeat the same pair of coherent cube/prism faces since each such pair shares at most one actual whole h0 edge and there is just one real M2 sector per seam. Thus these SIX distinct simple edges lie on at most FOUR genuine cap faces of T. Fewer than four impossible by this elementary count; on four they form the full K4. Its connectedness puts all on the same real cube/prism boundary. But neither coherent cube nor hexagonal prism has four pairwise adjacent actual faces: a cube clique has at most one face of each of its three opposite axes; on a prism the rectangles form a six-cycle and the two end hexes are not adjacent, so maximal cliques consist of one hex and two neighboring rectangles. Contradiction. No actual global ordinary labels on a possible torus are used.

If the first two H6 share one M1 of local four, their actual L'=6 first M2 configuration is excluded by the genuine shared local-four direct lower-corner proof @12:36:43.912145Z10154B §2 and its c1 torus case @12:29:16.218120Z8354B §4. Otherwise the four H6 must allocate as H_i,K_i on the two local-four M1 components T_i. H_i is from the first M2 and K_i from the second. Both actual T_i are spherical with three caps, since their high selfpair h0 edges need two distinct true lower cap faces. This is exactly the real six-cap placement argument of @14:04:51.962395Z13183B §§1–2: each H_i and K_i selects a distinct theta route for its respective genuine length-one leaf occurrence, the two selfpair cap edges connect all three actual cap faces of T_i, and the direct first M2 bridge joins the actual two triples. Thus all six distinct actual lower cap faces lie on one coherent cube or prism. All native orientation and true h0 mono endpoint constraints and required actual physical d0/d1/d2 connections in that source still apply. The two second-dumbbell leaf markers fk0,fk1 record their respective true length-one occurrences separately (as before), but we do NOT assume those two are physical annular ends, on distinct sides of anything, or otherwise distinct connected faces.

## 2. Exact strengthened finite test on the real first annular sides

Use the exact deterministic JavaScript fenced source of @14:04:51.962395Z13183B. Its real ordinary geometry and native placements are unchanged. Replace ONLY the final marker-separation block beginning with `    let valid=0;` and ending with `    if(valid)stat.physical++;` immediately before the end of orient's body, by the following code. This deliberately FORGETS the second-dumbbell leaf separation and tests only the genuine first F_h rim separation. For every such remaining candidate it checks that all four actual high disks and the two actual lower hex cap faces are in the SAME connected component of the known true physical adjacency graph. No additional or guessed connection through unassigned caps is inserted.

```js
    if(rt('fh0')!==rt('fh1')){
      stat.physical++;
      let roots=['h0','k0','h1','k1','dv','dw'].map(rt);
      let same=new Set(roots).size===1;
      stat.allLowHigh=(stat.allLowHigh||0)+Number(same);
      if(!same)throw Error("remaining high and hex physical component not connected");
    }
```

In the prism O,O rows the two actual hex faces are v,w, so their genuine physical d0 face nodes are dv,dw, exactly the actual names used by the earlier code. For a cube we need not invent hex face identities: its orientation stage has zero survivors; in all non-OO prism rows there are zero physically separate first F_h sides. This is verified by the actual output, not supplied as an assumption. Here is the result of freshly executing that precise derivative:

```json
{
  "CSS": {
    "assign": 720,
    "pairs": 6912,
    "orient": 0,
    "mono": 0,
    "physical": 0
  },
  "PSS": {
    "assign": 720,
    "pairs": 432,
    "orient": 27648,
    "mono": 1728,
    "physical": 0
  },
  "PSL": {
    "assign": 720,
    "pairs": 864,
    "orient": 0,
    "mono": 0,
    "physical": 0
  },
  "PSO": {
    "assign": 1440,
    "pairs": 864,
    "orient": 0,
    "mono": 0,
    "physical": 0
  },
  "PLS": {
    "assign": 720,
    "pairs": 864,
    "orient": 0,
    "mono": 0,
    "physical": 0
  },
  "POS": {
    "assign": 1440,
    "pairs": 864,
    "orient": 0,
    "mono": 0,
    "physical": 0
  },
  "POO": {
    "assign": 720,
    "pairs": 2880,
    "orient": 1152,
    "mono": 96,
    "physical": 96,
    "allLowHigh": 96
  }
}
```

All 96 remaining necessary finite rows thus lie in the prism opposite-label O,O placement, with both actual hex faces used, and have this single required connected family of all four actual H6 and both actual lower hex disks. This is a true finite necessary register, not 96 realizations. All sources and replacement delimiters are literal; no new model of cap adjacency or order has been substituted.

## 3. Actual physical disk-side defect contradiction

Cut the genuine physical S along a regular core c of F_h. The two actual disk sides each contain one unmarked annular strip of F_h with its old positive single-corner rim, and all other actual faces lie wholly on one side, because the core lies compactly inside the interior of F_h. The annulus is unmarked and its real rim length is one, so the actual phase sign along c's lower loop is one by @13:56:13.744046Z6843B. Each actual physical disk side projects to a real singular mod-two disk with that boundary, its literal singleton contacts the only branch hits. Its mark count is odd. The actual face-defect Euler identity on a disk side D, with its uncut valence-four graph and real regular boundary, gives
\[
 \sum_{G\subset D}\delta(G)=3m_D-4,
\]
where the strip of F_h has defect one and every other face local defect is nonnegative by the supplied global mark normalization. Thus each odd side count has at least three marks (3m_D-4≥1). Since the sum is eight, they are 3 and5, and each actual physical disk side has total defect at most eleven.

In every one of the remaining finite necessary rows of §2, all four genuine physical H6 disks and both actual lowest hexagonal disks lie in one connected physical family off the F_h core. The paths are exactly the retained physical adjacencies of the earlier source, among real d0/d1 faces and their actual complete d2 rim/disk sides (with F_h tracked only at its separate rim occurrences); no path goes through the deleted open annulus from one side to another. Consequently this whole family lies on ONE actual disk side. Each of its six disks has defect two; the family alone has defect twelve, greater than the entire possible eleven on that disk side. Contradiction even if all other defects vanish. In particular no second-leaf separation, annular-bank cap replacement, assumed source ball, or missing cap pairing needs to be imposed on these residual rows.

This completes the named high-only second-dumbbell branch for either one or two actual global positive M1 components. It includes the earlier two distinct odd-annular M2 c1 tori with monogon annular rims and square X, but also permits second marked monogon disk leaves. It leaves secondary middle squares/other high allocations, actual eight-rim first H6 dumbbells with an intermediate square on their bridge, and arbitrary chart/source forcing genuinely unresolved. QED author, pending exact whole hostile and raw derivative replay.