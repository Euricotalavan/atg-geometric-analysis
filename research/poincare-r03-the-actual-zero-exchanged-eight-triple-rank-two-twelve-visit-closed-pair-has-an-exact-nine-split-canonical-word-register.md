# The actual zero-exchanged eight-triple rank-two twelve-visit closed pair has an exact nine-split canonical word register

**R664 — exact necessary canonical parameter-word counts, not a realization or exclusion theorem.** Supply the actual marked simple-threefold ramified-unknot integral-homology-sphere presentation, actual width-four then ordinary-triple-minimizing prepared disk with exactly eight actual ordinary triple values, zero exchanged visits, one actual positive closed normalized pair \(C\) of length twelve, and true rank-two active signed incidence. The exact actual length and homogeneous physical-target-color register @00:19:39.979126Z and the primitive aggregate envelope @00:39:34.006794Z, as refined by the signed determinant kernel @01:05:49.707137Z, give precisely the nine displayed unordered multiplicity-pair profiles as the possible necessary envelope for \(L=12\). There are sixteen ordered profiles: the off-diagonal pairs have both orders; the two diagonal profiles have one. No sufficiency follows from those necessary lists.

For each genuine homogeneous physical color class, let \(s=(n_0,n_1,n_2,n_3)\) count its actual target names with exactly \(i\) normalized visits on \(C\). Here \(\sum_i n_i=4\) and \(\sum_i i n_i=6\). The actual \(P\) list has length twelve, so its two actual parity subsequences each have six visits. Every real target of multiplicity \(i\) on \(C\) has \(3-i\) visits on \(P\), all of the prescribed one parity, by genuine homogeneous target coloring. Independently in every equal-\(i\) group with \(i<3\), choose the target names by first occurrence along the actual \(P\) word. This is a legitimate relabeling of distinct actual targets, not a physical operation. It is free, because each of these names really occurs on \(P\). The actual \(P\) parity-subsequence count of each class is
\[
              A(s)=\frac{6!}{\prod_{i=0}^2((3-i)!)^{n_i}n_i!}.
\]
The two parity orders interleave in the actual orientation of \(P\), with either genuine choice of which color class has index zero. The formula is a count of canonical named words for a chosen assignment, not an assumption that both assigned words are realizable or that a symmetric class needs to be counted twice.

For the actual normalized \(C\) word, the genuine labeled parity-subsequence count is
\[
              B(s)=\frac{6!}{\prod_{i=0}^{3}(i!)^{n_i}}.
\]
Actual within-color names are fixed by the independent \(P\)-first-use naming whenever \(i<3\). Precisely the \(n_3\) names not occurring on \(P\) retain independent name permutation freedom. In these nine profiles, \(n_3\le2\). The actual \(C\) parametrization admits six even shifts and six reflections at even origin, preserving both actual color classes. Independently permute unused \(P\) names in either class. The acting group on the labeled closed words has order \(12\,n_3(s)!\,n_3(t)!\). These choices do not suppress orientation of a genuine local ordinary double-pair incidence, which a subsequent local marked orientation search must retain.

Here is the complete Burnside count for these words. Every supplied split has a singly occurring \(C\) name in at least one color class, and that name is fixed by \(P\) naming. No nonidentity even shift can fix such a word even combined with an unused-name permutation, and no nonidentity unused-name permutation combined with identity shift fixes the word. A reflection of twelve positions preserving the parity classes has exactly two fixed positions in one color and none in the other: for an even origin \(2k\), the reflection induced on the even subword is \(x\mapsto k-x\bmod6\), on the odd subword \(x\mapsto k-1-x\bmod6\). Three of the six choices give the two fixed slots to the first class, three to the second. In a fixed named word on a class, assign its fixed slots actual names, subtract from the prescribed multiplicities, and allocate the remaining transposed pairs to labels with their remaining half multiplicities. If instead the two unused \(P\) names are swapped, each transposed pair must alternate these two names. In the only class with two such names (2002), each has multiplicity three; the swap fixes no word with a fixed slot, and with no fixed slots gives precisely \(2^3=8\) choices. This is because the entire class consists of those two absent-\(P\) full-\(C\) names. Summing over any unused-name permutation gives the exact class reflection fixed-word counts
\[
\begin{array}{c|r|r|r|r}
s&A(s)&B(s)&F_s(0)&F_s(2)\\\hline
0220&45&180&0&4\\
0301&15&120&0&0\\
1030&20&90&6&6\\
1111&60&60&0&4\\
2002&10&20&8&4 .
\end{array}
\]
For 0220 the two fixed slots take the two singleton names and the remaining two transposed pairs take the distinct doubled names. For 0301 there are four odd multiplicities, incompatible with at most two fixed slots. For 1030 three doubled names may occupy the three transposed pairs (no fixed slots), or one of the three names occupies both fixed slots and the other two take its two transposed pairs. For 1111 the singleton and triple names occupy fixed slots in two orders, while the doubled name and remaining triple pair take the other two transposed pairs in two orders. For 2002 the identity permutation fixes four words with two fixed slots, from the two odd-multiplicity names occupying the fixed slots and allocating the remaining two pairs; only the swap fixes the eight no-slot words. Hence the exact orbit count is
\[
 C(s,t)=\frac{B(s)B(t)+3(F_s(2)F_t(0)+F_s(0)F_t(2))}
                     {12 n_3(s)! n_3(t)!}.
\]
This argument accounts for reflection stabilizers, which must not be dismissed by simply dividing all named counts by the parameter-group order. The result is symmetric in the two actual class assignments. Every genuine pair of normalized words can therefore be named into one of the following canonical descriptions, before real local orientation, determinant, actual path and physical face tests.

| Unordered supplied split | \(P=A(s)A(t)\) | \(C=C(s,t)\) | \(P C\) per color assignment per endpoint |
|---|---:|---:|---:|
| 0220\(|\)0220 | 2025 | 2700 | 5467500 |
| 0220\(|\)0301 | 675 | 1800 | 1215000 |
| 0220\(|\)1030 | 900 | 1356 | 1220400 |
| 0220\(|\)1111 | 2700 | 900 | 2430000 |
| 0220\(|\)2002 | 450 | 154 | 69300 |
| 0301\(|\)1030 | 300 | 900 | 270000 |
| 0301\(|\)1111 | 900 | 600 | 540000 |
| 1030\(|\)1111 | 1200 | 456 | 547200 |
| 1111\(|\)1111 | 3600 | 300 | 1080000 |

The exact finite V8 multiset enumerator generates all named \(P\) parity words and canonical first-use representatives, all named \(C\) parity words in both actual color assignments, then compares the literal lexicographic transforms under every genuine parameter shift/reflection with canonical unused-name renaming. The independent Python arithmetic counts fixed assignments of named singleton/doubled/triple slots, by the exact Burnside formulas above. Both full replays give byte-identical counts for all nine profiles. Exact stem under /agent_notes/: poincare-r03-actual-zero-exchanged-eight-triple-rank-two-twelve-visit-canonical-color-word-count. V8 .js @02:20:22.601929Z 1848B, Python -independent.py @02:20:22.557976Z1619B, -output.jsonl @02:20:22.659061Z767B9 lines. Execute the literal V8 source with a collector console, join log lines by LF and append a final LF; run the Python source unchanged. They agree on the exact canonical counts. No actual orientation search or physical realization/exclusion is made by this word-register note. \(\square\)
