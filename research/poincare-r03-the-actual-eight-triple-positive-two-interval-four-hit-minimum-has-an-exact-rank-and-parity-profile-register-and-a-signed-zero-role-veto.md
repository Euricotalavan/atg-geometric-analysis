# The actual eight-triple positive two-interval four-hit minimum has an exact rank and parity profile register and a signed zero-role veto

**R661 — exact necessary arithmetic and genuine portable zero-role obstruction, not a full eight-triple census.** Retain the actual fixed marked width-four simple-threefold spanning disk minimum, and supply exactly eight genuine ordinary target triples, with positive ordinary visits of both \(P,E\) and no positive closed normalized components. The actual displayed physical graph and normalized target graph are connected by the exact eight-triple connectivity theorem @00:43:42.312820Z. The actual signed active incidence has rank one or two, by the genuine primitive incidence and two-active rank theorem @22:44:02.352407Z. We give the exact finite multiplicity/color register, including the exceptional eight-triple unbalanced rank-one parity type; also a genuine role obstruction for any positive length with identically zero even row.

## 1. Full active rank two

Let \(n_i\), \(i=0,1,2,3\), count actual true targets with \(i\) genuine \(P\)-visits and \(3-i\) genuine \(E\)-visits. The genuine target connectivity implies \(n_1+n_2>0\) (some actual target used by both positive lists). The actual mod-two matrix has rank two if and only if \(n_0+n_2>0\) and \(n_1+n_3>0\); by primitivity this is equivalent to integral rank two. Thus
\[
  n_i\ge0,\quad\sum n_i=8,\quad l_P=n_1+2n_2+3n_3,\quad l_E=24-l_P .
\]
The exact true color theorem forces homogeneous pair colors at all targets, with four true target labels of each color and both actual lists alternating. Fix the first actual \(P\) visit's color 0. If \(l_P\) is odd, the first \(E\) visit has opposite color; if even, either offset is possible (true parity theorem on their marked lengths). Let \(u_i\) count the color-0 true labels of multiplicity \(i\) on \(P\). Necessarily
\[
          0\le u_i\le n_i,\quad \sum_i u_i=4,\quad
                u_1+2u_2+3u_3=\lceil l_P/2\rceil .
\]
These are exact necessary numerical profile conditions, with no realization assertion. Direct integer enumeration over \(n_0,n_1,n_2\) with \(n_3=8-n_0-n_1-n_2\), then \(u_0,u_1,u_2\) with \(u_3=4-u_0-u_1-u_2\), gives:
\[
\begin{array}{c|r|r|r}
l_P\ \text{(also }24-l_P\text{)}&n\text{ profiles}&\text{with some }u&(n,u)\text{ profiles}\\\hline
1&1&1&1\\2&1&1&1\\3&2&2&2\\4&3&2&3\\5&5&5&6\\6&5&5&8\\7&8&8&12\\8&8&7&14\\9&10&10&16\\10&10&9&16\\11&12&12&20\\12&10&10&22
\end{array}
\]
Use each row \(l_P<12\) twice (once at each indicated length); symmetry follows by exchanging the multiplicities \(i\leftrightarrow3-i\), and if the length is odd exchanging the two homogeneous color names as needed to place the new \(P\) start at color 0. The exact full counts are 140 \(n\)-profiles, 134 with a feasible \(u\), and 220 \((n,u)\)-profiles. To reproduce independently:
```js
let R=0,H=0,U=0;
for(let n0=0;n0<=8;n0++)for(let n1=0;n1<=8-n0;n1++)
for(let n2=0;n2<=8-n0-n1;n2++){
 let n3=8-n0-n1-n2,L=n1+2*n2+3*n3;
 if(!(n1+n2)||!((n0+n2)&&(n1+n3)))continue;
 R++;let k=0;
 for(let u0=0;u0<=n0;u0++)for(let u1=0;u1<=n1;u1++)
 for(let u2=0;u2<=n2;u2++){
  let u3=4-u0-u1-u2;
  if(u3>=0&&u3<=n3&&u1+2*u2+3*u3===Math.ceil(L/2))k++;
 }
 H+=+(k>0);U+=k;
}
console.log(R,H,U); // 140 134 220
```
At a complete normalized-word level one may split the concatenated actual \(P,E\) lists into their two homogeneous color subsequences. Each subsequence consists of four true labels each repeated three times. Naming each color's actual labels by first occurrence gives
\[
           12!/(3!^4\,4!)=15400
\]
words per subsequence, hence \(237,160,000\) word pairs per chosen actual length/initial-color profile before the rank/connectivity filter. There are 12 odd possible \(P\) lengths with opposite first colors and prescribed opposite endpoint label \(p=2\); 11 even \(P\) lengths with either initial \(E\) color and either actual adjacent endpoint \(p=1,3\). Thus this direct overinclusive full-rank generation would have 56 marked profiles (13,280,960,000 word pairs before filtering), not just the 134 multiplicity profiles. No such whole native search is claimed here.

## 2. Rank-one length, balanced and unbalanced parity register

Use \(A\) for the actual interval with odd multiplicity at all targets, \(M\) for the other. The genuine rank theorem gives \(k\) actual doubled \(M\) targets, \(l_A=24-2k,l_M=2k\), with \(k>0\) even and \(k\le8\). In particular \(k=2,4,6,8\). This is portable from the old rank theorem: each true doubled label occurs twice in one actual \(M\) parity subsequence, and the two subsequences both have length \(k\), forcing \(k\) even. Both \(A=P\) and \(A=E\), and both actual \(p=1,3\), are retained.

Let \(n_0,n_1\) be the numbers of distinct true labels on the two actual \(A\) position parity subsequences, and \(k_0,k_1\) their numbers of doubled-\(M\) labels. Each full-\(A\) label occurs three times and each doubled-\(M\) label once on \(A\). Consequently \(n_0+n_1=8,\ k_0+k_1=k,\ 0\le k_i\le n_i\), and the equality of the two actual \(A\) parity-subsequence visit counts gives
\[
                       3(n_0-n_1)=2(k_0-k_1).
\]
As \(k\) is even, \(n_0-n_1\) must be a multiple of four. The difference cannot be eight (it would require \(k_0-k_1=12>k\)). Difference four requires \(n_0=6,n_1=2,k_0-k_1=6\); then necessarily \(k_0=6,k_1=0,k=6\), and the negative case is its analog. The remaining balanced case is \(n_0=n_1=4,k_0=k_1=k/2\). Thus the exact parity alternatives are balanced at each \(k=2,4,6,8\), and only at \(k=6\) the two exceptional parity orientations with six doubled labels and no full label on one \(A\) parity, and the two full labels on the other.

The genuine signed \(M\) row must vanish whenever \(k<8\), by the existence of a full \(A\) target. At \(k=8\) the only actual signed ratios are \(B_M=0\) or \(B_M=\pm2B_A\), holding uniformly at every actual target. The nonzero alternatives require homogeneous pair color; the zero alternative allows either homogeneous or heterogeneous in the algebraic kernel, with actual further role restrictions below. Homogeneous pair color forces the actual \(A\) and \(M\) parity partitions on doubled labels to agree up to a single offset, so the exceptional unbalanced \(k=6\) type is excluded in that homogeneous branch. Heterogeneous pair color gives the exact genuine affine formula \(r(y)=1+x_A+x_{M,0}+a(y)+m(y)\pmod2\) for the common physical \(M\) role, and has \(B_M=0\), including \(k=8\). These formulas are the actual local color proof of the old rank theorem, not new mode independence assumptions.

For clarity the balanced exact canonical word counts before further local mode/geometric pruning can be generated by naming the four labels in each actual \(A\) parity separately (within that parity name the doubled labels in their first occurrence order, and the full labels in their first occurrence order). Set \(j=k/2\). Its \(A\) subsequence contains \(j\) singly occurring labels and \(4-j\) triply occurring labels; the word count per parity is
\[
       f_j=(12-2j)!/(6^{\,4-j}(4-j)!\,j!).
\]
Choose any \(j\)-element subset of the \(2j\) doubled labels for the actual even \(M\) position subsequence, and independently permute the two occurrences of each such label in their true parity subsequences. The exact count per actual \(A\) identity and marked \(p\) is \(f_j^2\binom{2j}{j}((2j)!/2^j)^2\). The number aligned replaces the binomial factor with 2. These give:
\[
\begin{array}{c|r|r|r}
k&f_j&\text{balanced generated}&\text{aligned}\\\hline
2&2800&15680000&15680000\\
4&280&16934400&5644800\\
6&20&64800000&6480000\\
8&1&444528000&12700800
\end{array}
\]
For each of the two unbalanced \(k=6\) orientations, the all-single parity has a unique first-use word, while the other two-label triple-occurrence parity has \(6!/(6^2\,2!)=10\) possible words; the \(M\) parity partition/permutation count is \(\binom63(6!/2^3)^2=162000\). Thus 1,620,000 per orientation, none aligned. These are pre-geometric exact word counts.

## 3. Actual portable exclusion of a constant shared-role zero row

More generally retain a genuine four-hit connected physical display with exactly two positive normalized intervals, active rank one and zero signed \(M\) row, regardless of even \(t\). We show that the actual shared \(M\) role cannot be constant over all its doubled labels.

Indeed if it were constant, that true ordered member has exactly \(k>0\) actual physical selfpoints and has no crossings with either \(A\) member or with the other (disjoint) \(M\) role. This follows from the true three-point incidence: at each doubled label the two nonshared points are both on the other \(M\) member, one on each \(A\) member, and there are no other \(M\) visits. If this member has no cuff endpoint, its whole connected trace is a disconnected physical display component. Otherwise take its standalone actual embedded graph with \(k\) degree-four selfpoints and its actual two degree-one endpoints. The true cuff endpoint lies in its exterior face, and every other cuff point is outside its bounded faces. Because no other display track can cross or meet this member, any other actual displayed graph inside any of its bounded faces would be disconnected from the true cuff, contradicting the supplied connectedness. Thus each bounded face of this standalone graph is a genuine bounded original root face away from the cuff; the actual zero-visit cleanup removes any omitted clean circles as previously. Its dart length is even and at least four by the genuine weighted face conditions and terminal digon obstruction (a backtracking two-dart face would require a standalone isolated edge, impossible with \(k>0\); ordinary loop edges excluded by consecutive-repeat parity). This includes the case where its other degree-one singleton endpoint lies in a bounded face, counted with its literal pendant backtrack. Euler gives exactly \(k\) bounded faces and \(4k+2\) total darts, so the exterior face length is at most two. Yet the cuff's genuine pendant edge contributes both its darts and, since the next vertex is a true degree-four selfpoint, the exterior facial walk must contain another dart. Contradiction. Thus both actual shared physical roles occur.

In the heterogeneous affine mode, if the true \(A,M\) doubled-label parity partitions align (either offset), the formula for \(r(y)\) is constant. These actual modes are therefore excluded by the preceding portable argument. In the balanced rank-one parity type both true parity-0 sets on the doubled labels have size \(k/2\), so their symmetric difference has even cardinality. The two heterogeneous role counts, differing at most by a simultaneous role flip from this symmetric-difference partition, are both nonzero even integers. This is a genuine necessary parity-role count in addition to signed-rank constraints. In particular for \(k=4\) each role has exactly two selfpoints in every heterogeneous actual mode.

The actual block-free \(k=4\) roster from @01:07:19.169127Z contains the parameter chord-complete word \(02130213\). If \(M=P\) and the actual pair colors are heterogeneous, its genuine proper R–R ordered member then has exactly two own self-chords. They interlace, because the true full \(M\) parameter interlacement graph is \(K_4\). Closing this actual proper member by its genuine exterior arc on the doubled disk creates no interior crossing; each self-chord must have even mutual interlacement with the other self-chords of that same closed member (smooth the two genuine parameter returns and use zero mod-two intersection on the sphere). But its two own self-chords interlace once. This is impossible. Therefore that one actual \(M=P\) heterogeneous mode of this word is excluded, not the homogeneous modes or the \(M=E\) row.

The already proved actual portable \(k=2\) obstruction @00:57:33.254889Z excludes that entire rank-one length pair, while @01:05:40.733981Z excludes all consecutive-block \(k=4<t\) words. The remainder above is an exact necessary structure; no all-\(k\), rank-two, eight-triple, arbitrary width or source forcing conclusion is inferred. \(\square\)
