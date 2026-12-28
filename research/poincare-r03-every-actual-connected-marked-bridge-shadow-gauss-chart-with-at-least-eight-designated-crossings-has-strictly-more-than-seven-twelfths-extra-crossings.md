# Every actual connected marked bridge-shadow Gauss chart with at least eight designated crossings has strictly more than seven-twelfths extra crossings

**R672 — exact equality obstruction in the supplied actual connected bridge-shadow chart, not arbitrary forcing.** Retain the actual marked bridge-shadow projection of the lower knot of the genuine simple-threefold presentation, with \(n=2b\ge8\) cyclic alternating shadows and each adjacent pair crossed, one genuine selected shortest designated crossing for each adjacent pair, and \(k=c-n\) actual remaining distinct extra crossing labels. Retain the actual connected full ordinary Gauss interlacement graph and the complete true component/radical/support register of the exact @06:02:57.550490Z theorem, *Every actual connected marked bridge-shadow Gauss chart with at least eight designated crossings has a seven-twelfths extra-crossing budget*. Then the inequality is strict:
\[
                  k>\frac{7n}{12},\qquad
                  c\ge 2b+\left\lfloor\frac{7b}{6}\right\rfloor+1.
\]
In particular equality in the prior bound is excluded whenever \(b\) is a multiple of six (otherwise its integer consequence is unchanged). This theorem does not assert a bounded bridge-shadow chart for arbitrary sources or force stabilization of an arbitrary splitting.

## 1. The exact consequences if equality held

Use the genuine designated interlacement graph \(D\) of the \(n\) actual shortest crossings, which is a subgraph of the actual cyclic adjacent-pair graph. Use the genuine binary row matrix \(A\) of designated-versus-extra interlacement. For each actual component \(C\) of \(D\), let \(V_C\subseteq\mathbb F_2^k\) be the span of its true rows and let \(S_C\) be the set of actual extra labels touched by those rows. Different component row spaces are mutually orthogonal for the ordinary dot product on this actual coordinate vector space; each true extra touches at most two components, by the actual two shadow-visit membership restriction. For multiple designated components the exact predecessor proves the actual strict support surplus \(|S_C|\ge \dim V_C+1\), the genuine local cost lower bounds \(\dim V_C\ge L_C\), and the global inequalities
\[
            k\ge L=\sum_C L_C,\qquad
            2k\ge I=\sum_C|S_C|,\qquad
            4L_C+|S_C|\ge\tfrac72|C|.
\]
The last inequality's equality cases can be read directly from its exact table: isolate cost/support gives at least \(6>7/2\); non-good length-one path at least \(11>7\); length-two at least \(11>21/2\); length-three at least \(16>14\); length-four at least \(21>35/2\); length-\(\ell\ge5\) gives \(5\ell-4\ge(7/2)(\ell+1)\), equality only for \(\ell=5\). A good length-one path (two equal actual endpoint rows of odd squared norm, hence odd support size) gives at least \(7\) for its two vertices.

If \(D\) is a single path or full cycle, the predecessor gives \(k\ge n-2\) or \(k\ge n-3\), respectively. For every \(n\ge8\), \(n-3>7n/12\). Thus we need only consider the case with at least two actual designated components.

Suppose \(k=7n/12\). Then the actual chain
\[
             6k\ge4L+I\ge\tfrac72 n=6k
\]
implies equality in every one of the summand inequalities above. In particular \(k=L\) and \(I=2k\) (both nonnegative defects are separately zero). Each actual extra label touches exactly two distinct actual designated components, since there are \(k\) labels and each touches at most two. There are now only two possible component types:
* a good length-one path, with exactly three distinct actual support coordinates, two equal nonzero rows equal to the indicator of that support;
* a path of length five (six genuine designated vertices), with support size exactly five and local cost \(L_C=4\). Since the actual dimension lies between this cost and its support size minus one, \(\dim V_C=4\).

This deduction does not assume that dimensions of distinct row spaces add directly or that any candidate column masks are actually realizable.

## 2. A good length-one component is impossible in this equality register

First observe that two distinct actual designated components cannot share exactly one true extra support coordinate. If \(S_C\cap S_{C'}=\{z\}\), the definitions of their actual supports provide a row from \(C\) and a row from \(C'\) each nonzero at \(z\). Their dot product is one, the only common coordinate, contradicting the genuine cross-component orthogonality. Therefore any two components sharing a support coordinate share at least two.

Suppose a good length-one component \(C\) exists in the equality register. Its support has exactly three actual labels. Each of these labels touches precisely one other designated component. Group the three labels by this other component; every nonempty group has cardinality at least two by the previous observation. A partition of a three-element set into such groups has exactly one group, of size three. Thus one other component \(C'\) touches all three labels of \(S_C\).

This other component cannot be a good length-one component: its own support would have size three and equal \(S_C\), and its common endpoint row and the common endpoint row of \(C\) would have dot product \(3=1\pmod2\), contradictory.

Consequently \(C'\) is one of the length-five paths. Its actual support has size five and contains the three distinct coordinates \(S_C\). Its four-dimensional actual row space is orthogonal to the nonzero indicator row of \(C\). Within the actual five-dimensional coordinate space on \(S_{C'}\), the orthogonality condition is exactly the single nonzero linear equation that the sum of the three coordinates belonging to \(S_C\) is zero. Its solution space has dimension four, equal to the known dimension of \(V_{C'}\); hence \(V_{C'}\) is exactly that solution space. In particular, for either \(z\in S_{C'}\setminus S_C\), the single-coordinate basis vector at \(z\) belongs to \(V_{C'}\).

But the actual extra label \(z\) touches exactly two distinct components in the equality register, one of which is \(C'\). Its other component \(C''\) is not \(C\) because \(z\notin S_C\). By the definition of the true support of \(C''\), one genuine row of \(C''\) has a one at \(z\). That row has dot product one with the single-coordinate basis vector in \(V_{C'}\), again contradicting actual cross-component orthogonality. Thus no good length-one component can occur in the equality register.

All designated components would then be length-five paths, each with six vertices and local cost four. Their costs sum to \(L=2n/3\), and \(k\ge L>7n/12\), contrary to the assumed equality. This eliminates equality and proves the strict portable bound, with the claimed integer consequence. The proof retains the actual supplied connected marked chart; there is no inference that an arbitrary hypothetical source admits it. \(\square\)
