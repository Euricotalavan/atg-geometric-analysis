# Sixteen clasps at a four-vertex center

Use the hypotheses of [the four-site restoration theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ce0ca2b6c8a34183aebdd40371090b224904da2a/research/a-fibered-axis-and-four-site-restoration.md), including the R832 mixed prime allocation. Thus the source $Q$ is a hypothetical closed oriented irreducible nonstandard simply connected three-manifold of Heegaard genus $G\ge3$. The actual pure rational planar chart has nonzero meridian degrees, a clasp-only spanning disk system without triple points and a four-vertex active central block $B$.

**Claim, conditional on the two earlier drafts.** There are at least **16 physical clasps** internal to $B$. In particular
$$
G=3,\qquad
\beta(\Gamma[B])\ge13,\qquad
\beta(\Gamma)\ge4G+13=25 .
$$
With $b$ original labels this gives $|E(\Gamma)|\ge b+24$. The four-site hypothesis is essential to this argument. The result is a lower bound and supplies no chart attaining it.

## 1. Why both previous steps matter

* [Fifteen clasps, §§1–5](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md) gives a complete graph on $B$, each one-site graph of rank at least $G$, and four tests leaving exactly twelve possible signed linking patterns at cost 15 and none below. Use order $01,02,03,12,13,23$ and cost $\sum_{i<j}\max(1,|z_{ij}|)$ with the cost of a zero entry increased from one to **two**. Every physical count dominates the corresponding cost, since each pair has contact.
* [Four-site restoration, Theorem B](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ce0ca2b6c8a34183aebdd40371090b224904da2a/research/a-fibered-axis-and-four-site-restoration.md) identifies the central book after page-capping the hanging branches with an ordinary four-holed book in $Q$, and gives $G=3$. Its linkings are the old central linkings by the integral branch comparison. This supplies **both** $R(Q)=1$ and $\lambda(Q)=0$ for the central calculation. Here $R$ denotes undecorated complex framed instanton dimension and $\lambda$ is Casson–Walker in the normalization restricting to Casson. For the rank use [Baldwin–Sivek, Theorem 4.2](https://msp.org/gt/2018/22-7/gt-v22-n7-p13-s.pdf) and the Euler characteristic. For Casson the irreducible representation count is empty.

We apply [the trace bound](a-trace-bound-for-ordinary-four-holed-books.md) with $Z=Q$, $r=1$. We keep its notation. In fact the exclusion below works for **any** integral homology sphere of framed rank one and Casson invariant zero with these twelve ordinary four-holed markings. No nonlocality of the four cores is used in the exclusion itself.

## 2. Enumeration by trace

Take representatives up to permutation and simultaneous sign reversal. Relabelling and reversing the ambient orientation preserve the source conditions. The calculation tries all ordered pairs $x,y$ and both signs allowed in §3 of the trace bound and takes the smallest bound. In the table $d=\epsilon-c_x$, the next two entries are $U_x$ and $U(Y')$, and the trace limit is eight times their sum with $|d|$, minus two. The last column counts actual tests, retaining possible duplicate representatives of a cyclic word.

| Row | Linkings | $(x,y,d)$ | $U_x$ | $U(Y')$ | Limit | Tests |
|---:|:---|:---|---:|---:|---:|---:|
| 1 | $(-6,-3,-1,1,2,2)$ | $(2,0,1)$ | 12 | 189 | 1614 | 296 |
| 2 | $(-6,-3,1,1,2,2)$ | $(2,0,-1)$ | 12 | 379 | 3134 | 620 |
| 3 | $(-6,-3,2,2,-1,1)$ | $(2,3,1)$ | 12 | 25 | 302 | 6 |
| 4 | $(-6,-2,-1,-1,2,-3)$ | $(3,2,1)$ | 58 | 219 | 2222 | 73 |
| 5 | $(-6,-2,1,1,0,3)$ | $(2,3,-1)$ | 26 | 45 | 574 | 14 |
| 6 | $(-6,-1,-1,-1,2,-4)$ | $(0,2,7)$ | 652 | 1105 | 14110 | 2192 |
| 7 | $(-5,-2,-1,2,0,3)$ | $(3,0,-1)$ | 58 | 79 | 1102 | 68 |
| 8 | $(-5,-2,0,0,1,-3)$ | $(3,1,1)$ | 22 | 93 | 926 | 44 |
| 9 | $(-5,-2,1,1,0,4)$ | $(1,0,3)$ | 28 | 139 | 1358 | 43 |
| 10 | $(-5,-1,0,0,1,4)$ | $(1,0,3)$ | 36 | 161 | 1598 | 80 |
| 11 | $(-4,-4,-1,-1,-3,2)$ | $(3,1,1)$ | 86 | 519 | 4846 | 243 |
| 12 | $(-4,-1,2,3,3,-2)$ | $(2,1,1)$ | 12 | 63 | 606 | 52 |

For example row 6 has $c_0=-8$, $z_{02}=-1$, $\epsilon=-1$. The first pants triple is $(33,-10,14)$. Varying the last coefficient gives $14\cdot23+330=652$. The new slopes have pairs $(-55,7),(10,1),(37,1)$. Varying the last gives $37\cdot15+550=1105$.

At axis 0 the three off-diagonal entries of $F$, indexed by the opposite inner label $i$, are $n_{i0}$. In every row they are distinct, excluding the identity and single-type powers modulo full twists. It remains to check positive run lists in $U=\sigma_1$ and $V=\sigma_2^{-1}$. Start with a longest **$U$** run by cyclic rotation. There is no restriction on how long a $V$ run can be relative to that one. In the coordinates interchanging the two shears, let the current product have rows $(a,b),(c,d_0)$. Appending $U^u V^v$ changes the second column to $(B,D)=(b+ua,d_0+uc)$ and then the first to $(a+vB,c+vD)$. Thus for trace at most $T$,
$$
1\le u\le\frac{T-a-d_0-b}{a+c},\qquad
1\le v\le\frac{T-a-D}{B}.
$$
These are exact bounds because $v\ge1$ and entries are nonnegative. Every further pair strictly increases trace. The test for continuing a list uses $u=v=1$ for the next pair. The search keeps going through intermediate nonpure words and repeated periods.

Track the permutation and the signed crossing count for each opposite strand. At each pure list halve the three counts to get the three pair linkings. A common translation and a possible simultaneous sign must give the prescribed entries of $F$ up to the strand assignment. Equivalently the successive gaps of the sorted triples agree as unordered pairs. After this preliminary test the program tries the six assignments and both signs explicitly. Here there is always a unique match as the two gaps are positive and unequal. The common translation gives the required power of the full twist.

## 3. Surgery value of the moment

We test only the core at label **0** in the original central book, regardless of the $x,y$ used in the trace bound. Let $\Delta(t)=\Delta(t^{-1})$ be its Alexander polynomial normalized to $\Delta(1)=1$, and $A=\Delta''(1)/2$. Put
$$
(a,b,c)=(n_{01},n_{02},n_{03}),\quad
D=ab+bc+ca,\quad p=|D|=|c_0| .
$$
For all twelve rows $p>0$ and every absolute entry of the triple exceeds one. The page surgery on this core has signed coefficient of magnitude $p$ and gives $P(a,b,c)$. Set
$$
\begin{aligned}
S&=\operatorname{sgn}a+\operatorname{sgn}b+\operatorname{sgn}c-\operatorname{sgn}(Dabc),\\
L&=\frac1{24}\left(a+b+c-3S+\frac{abc+2(a+b+c)}{D}\right).
\end{aligned}
$$
Then $|\lambda(P(a,b,c))|=|L|$. Indeed use the zero-center keychain surgery diagram with leaves $a,b,c$ of [Fifteen clasps, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md). In [Bar-Natan–Lawrence, §5.2, (28)](https://arxiv.org/abs/math/0007045) the Euler parameter is $e=\sum 1/a=D/(abc)$ with cyclic summation. Reduce each fraction modulo integers and transfer its integer part to the bundle invariant, leaving $e$ unchanged. Their Dedekind symbol at $1/a$ equals $a+2/a-3\operatorname{sgn}a$. Substituting $\sum 1/a^2=e^2-2(a+b+c)/(abc)$ and dividing their Walker invariant by two yields the stated magnitude.

In the normalization obtained from [Wu, Propositions 2.3–2.4](https://msp.org/gt/2011/15-2/gt-v15-n2-p15-s.pdf) by multiplication by $-1/2$, the contribution of the lens term for coefficient $m$ is $-\operatorname{sgn}(m)(p-1)(p-2)/(24p)$ and the knot term is $A/m$. Since $\lambda(Q)=0$, allowing either orientation gives the necessary condition
$$
A\in\left\{\frac{(p-1)(p-2)}{24}\ \pm\ pL\right\}. \tag{1}
$$

## 4. Independent value from the braid

Write $D_v(h)$ for the Fox determinant of [the trace proof, §4](a-trace-bound-for-ordinary-four-holed-books.md) at $t=\exp(h)$ and character $e_0+v e_1$. The meridian vectors here refer to the original book. For the matched assignment of the three initial strands, the initial weights are $\eta(M_{i0}+v M_{i1})$. A full twist adds their sum to the time exponent, whose initial value is one. The two explicit matrices there suffice to compute $D_v$.

If $z_{03}\ne0$, all three linkings incident to 0 are nonzero in these rows. Put $P(h)=D_0(h)$. The three unchanged caps give
$$
P(h)\doteq
\frac{\prod_{j=1}^3(\exp(z_{0j}h)-1)}{\exp(h)-1}\,\Delta(\exp h).
\tag{2}
$$
Here the unit is $\pm\exp(\rho h)$ for some $\rho$. Signs of individual exponents cost only a unit.

Rows 8 and 10 have $z_{03}=0$. A direct substitution would vanish. Use instead $P(h)=12\,\partial_v D_v(h)|_{v=0}$. To see the correction, first forget 3 and then 2 by meridional filling, retaining two independent variables for 0 and 1. The core factors in the torsion are
$$
\big(\exp(v z_{31}h)-1\big)
\big(\exp((z_{20}+v z_{21})h)-1\big).
$$
The calculation takes place first in the field of two independent variables, where these are nonzero. It gives a Laurent polynomial identity before the substitution. Differentiating at $v=0$ hits just the first factor since it vanishes there. The two-component torsion at the remaining specialization is $(\exp(z_{10}h)-1)\Delta(\exp h)/(\exp(h)-1)$ up to a unit by filling 1. This is the Torres specialization, obtained here by the same solid-torus gluing. Hence (2) holds with its vanishing factor replaced by $12 z_{31} h$, a nonzero multiple of $h$. The dependence of the Laurent unit on $v$ adds nothing, again by vanishing.

Let $P_j=P^{(j)}(0)$. Then $P_0=P_1=0$ and $P_2\ne0$. Extract the coefficient of $h^2$ in the logarithm after dividing $P$ by $(P_2/2)h^2$. All unit factors contribute at most a linear term. Since $\log((\exp(wh)-1)/(wh))=wh/2+w^2h^2/24+O(h^3)$ and $\Delta(\exp h)=1+Ah^2+O(h^4)$, the result is
$$
A=\frac{P_4}{12P_2}-\frac{P_3^2}{18P_2^2}
       -\frac{z_{01}^2+z_{02}^2+z_{03}^2-1}{24}.
\tag{3}
$$
In the two exceptional rows the replacement factor contributes zero to the squared-weight sum, just as $z_{03}=0$ requires.

The implementation stores derivatives of orders zero through four as integers. The $j$th derivative in $h$ of each Laurent monomial at zero has degree at most $j$ in $v$. Thus the combination of evaluations at $-2,-1,1,2$ with coefficients $1,-8,8,-1$ gives exactly twelve times the first derivative in $v$ through this order. This uses no floating point or approximation.

## 5. Reproduction and conclusion

Run the [standalone Python check](check_four_holed_trace.py) with Python 3.10 or later and assertions enabled.

~~~sh
python3 research/check_four_holed_trace.py
~~~

The script re-enumerates signed costs 6 through 15, checking the coefficient counts of $(2t/(1-t)+t^2)^6$ and the twelve orbits of size 48. It recomputes the table and the two moment formulas. Among 2,149,663 pure run lists reached through trace 14,110, exactly 3,731 marked cases require the moment test. **None** of (3) belongs to (1). The code also checks the leading derivative against the cap factors, integrality of each moment and the counts per row.

As a positive control for the moment calculation, take row 6 and the run list $(47,1,3,1,7,1,6,2)$. It is pure with crossing totals $(0,6,52)$, strand assignment $(2,3,1)$ and full-twist correction $-8$. The moment is $-200$, allowed by (1). Its trace $31{,}370$ exceeds $14{,}110$, so the trace test is doing real work. This is an algebraic control with no asserted realization in the source.

Together the two tests rule out cost 15. The cycle rank of the central graph is at least $16-4+1$. The four one-site graphs add at least $4G$ since they meet the center at single vertices. The original clasp graph is connected. Indeed the original page rims span rank $b-1$ in the meridian basis by the pure planar bundle. A disconnected graph would make their matrix block diagonal, with the page-degree vector restricting to a nonzero kernel vector on every block. Hence $\beta=|E|-b+1$. The geometric reduction, the Floer inputs of the two-filling bound and the torsion and surgery identities are separate from the finite verification.
