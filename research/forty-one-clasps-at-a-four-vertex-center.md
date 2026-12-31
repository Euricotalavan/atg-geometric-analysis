# Forty-one clasps at a four-vertex center

**Conditional lower bound.** Assume the actual four-vertex active center of the [four-site restoration theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ce0ca2b6c8a34183aebdd40371090b224904da2a/research/a-fibered-axis-and-four-site-restoration.md), including the hypothetical irreducible nonstandard simply connected source $Q$ of Heegaard genus $G\ge3$ and the supplied planar clasp system. Use the geometric and instanton inputs of [Fifteen clasps](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md) and the [trace bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/a-trace-bound-for-ordinary-four-holed-books.md) with its [distance-one extension, §4](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/distance-one-instanton-ranks-on-a-homology-solid-torus.md). Then
$$
 G=3,\quad |E(\Gamma[B])|\ge41,\quad
 \beta(\Gamma[B])\ge38,\quad \beta(\Gamma)\ge50 .
$$
In particular $b$ original labels require at least $b+49$ physical clasps. We make no assertion of attainment or of a reduction of all central blocks to four vertices.

The proof uses a [single trace integer for four Alexander moments](one-fricke-integer-for-four-alexander-moments.md). Only 20 run lists pass the moment and trace screens for full Laurent polynomial checks. The [markings and group relations](four-holed-markings-through-40.md) are also supplied separately for independent checks.

## 1. Initial constraints

The [cost-16 argument, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/sixteen-clasps-at-a-four-vertex-center.md) explains the geometric inputs. The center becomes an ordinary four-holed book in $Q$ with unchanged central signed linkings. In particular $G=3$, the undecorated complex framed instanton rank $R(Q)=1$, and the Casson invariant $\lambda(Q)=0$. Each fully operated central root lies in no ball. Indeed its page cap loses the $Q$ summand by the one-site active comparison, whereas a surgery supported in a ball would retain it. Thus the nonlocal-knot inputs apply to the very knots in this book.

In order $01,02,03,12,13,23$ let the linkings be $(a,b,c,d,e,f)$, temporarily reusing letters only for the enumeration. Each pair meets physically. Charge $|z|$ for a nonzero linking and two for zero. The total cost is a lower bound on the number of central clasps. Among all permutations and simultaneous sign changes take the lexicographically first representative. In particular $a<0$ has largest absolute value, as the all-zero tuple is singular. We have $b\le c$ by swapping 2 and 3, and $b\le d,e$ by choosing the ends of 01 and the next vertex. Cost at most 40 requires $a\ge-35$.

The common cofactor of the zero-row-sum matrix $M$ with off-diagonal $-z_{ij}$ must be $\tau=\pm1$. Put $X=a+b+c$, $Y=a+d+e$, $J=XY-a^2$. Deleting label 3 gives
$$
 \tau=J(b+d+f)-Xd^2-Yb^2-2abd.
$$
Hence loop over the first five entries and solve for $f$ at both signs. If $J=0$ and the constant is a unit, try every affordable $f$ as well. Check the full canonical condition. The three pants coefficients after the page cap at $x$ are
$$
 n_{xi}=\tau(c_xz_{jk}+z_{xj}z_{xk}),\qquad
 \{x,i,j,k\}=\{0,1,2,3\},\qquad c_x=M_{xx}.
$$
Apply the four exclusions A–D of [Fifteen clasps, §4](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md) at each label. This leaves 5,113 representatives, all at costs 15 through 40.

## 2. The target integer and the trace limit

Now use $a,b$ for the nonnegative gaps of the sorted triple $p_i=n_{i0}=F_{jk}$ from the [Fricke calculation](one-fricke-integer-for-four-alexander-moments.md). Fix the outside at 0. Its formula (1) makes each $A_x=\Delta_x''(1)/2$ affine in a single integer $N$, with slope $\tau c_x$.

At each $c_x\ne0$ write the pants triple as $(u,v,w)$ and put
$$
\begin{aligned}
 D&=uv+vw+wu=\tau c_x,\quad m=|D|,\\
 S&=\operatorname{sgn}u+\operatorname{sgn}v+\operatorname{sgn}w-\operatorname{sgn}(Duvw),\\
 L_P&=\frac1{24}\left(u+v+w-3S+\frac{uvw+2(u+v+w)}{D}\right).
\end{aligned}
$$
Keep both signs in
$$
 A_x=\frac{(m-1)(m-2)}{24}\ \pm m L_P .
$$
This is the Casson–Walker test of [Sixteen clasps, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/sixteen-clasps-at-a-four-vertex-center.md). For a unit coefficient the same derivation works. Moving its reciprocal into the integer bundle invariant deletes an order-one fibre with Dedekind symbol zero and leaves the combination $2-n+\sum p_i^{-2}$ in [Bar-Natan–Lawrence (28)](https://arxiv.org/abs/math/0007045) unchanged. If $u=0$, the target splits into the two integer lens fillings of orders $|v|,|w|$ with the inherited signs. The formula is their additive value up to one overall sign, since $24L_P=v+2/v-3\operatorname{sgn}v+w+2/w-3\operatorname{sgn}w$. Use no Casson–Walker test at $c_x=0$.

Intersect the allowed integral $N$ across all tested roots. In this range every intersection is a singleton. Whenever $c_x\ne0$ and some entry has absolute value at most one, the lens or lens-sum target has $R=m$. By R811–812 as used in [Fifteen clasps, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md), the nonlocal knot requires $A_x\ge2$. This eliminates 83 more rows, including the two cost-17 control markings at the same row. There are 5,030 targets.

For slopes $a_i s_i+b_i h$ of a pants filling define $l(t)=|t|$ for $t\ne0$ and $l(0)=2$. Write
$$
 U=\min_i\left(|a_i|\,l(a_j b_k+a_k b_j)+|b_i|\,l(a_j)l(a_k)\right),
$$
using choices where $a_j$ or $a_k$ is odd. This bounds $R$ by [the trace argument, §2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/a-trace-bound-for-ordinary-four-holed-books.md). Put $U_x=U$ at the three pairs $(n_{xi},1)$.

For each row take the least of these absolute trace limits from §§3–4 there and [the odd coprime extension](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/distance-one-instanton-ranks-on-a-homology-solid-torus.md).

* If column $x$ of $M$ has all entries odd, use $8(1+U_x)-2$.
* If the sum of columns $x,y$ has all entries odd with $z_{xy}$ odd and $c_x$ even, try $d\in\{\pm1-c_x,\pm1,\pm3\}$ with $\gcd(c_x+d,z_{xy})=1$. Use $8(U_x+|d|+U')-2$ where $U'$ is for the pants at $y$ with the pair at $x$ changed to $(1+d n_{yx},d)$.

The first case or some ordered pair in the second case always exists by the mod-two calculation there. The largest of the row limits is 331,390. Only the torsion-free version of the distance-one estimate is needed, also covered by the [direct bypass proof](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/two-filling-ranks-directly-from-bypass-triangles.md).

## 3. All possible words

By the pseudo-Anosov conclusion of [Fifteen clasps, §6](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md) neither the identity nor a single shear power modulo the center can occur. This matters for the rows with equal pair linkings. By [the three-braid normal form](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/a-trace-bound-for-ordinary-four-holed-books.md) it suffices to use positive runs in $U=\sigma_1,V=\sigma_2^{-1}$ alternating from $U$ to $V$. We start at a **longest run of either type**, allowing ties. Indeed reflection of the punctured disk reversing the order of the three positions interchanges $U$ and $V$. It transports the whole marked bundle with the disk orientation reversed. Positive tip generators are reversed up to conjugacy, so in the reflected description flip $\eta$, permute the tips and negate the full twist. This leaves the same $M$ in the original meridian and page-slope basis. The marked fillings are transported as well, and both signs and all assignments are allowed. Cyclic conjugation then moves a longest run to the first position. We allow repetitions, including nonprimitive periods.

Use the two positive shear matrices at $-1$ with coordinates interchanged. Given rows $(A,B),(C,D)$, append $U^uV^v$ by putting
$$
 B'=B+uA,\quad D'=D+uC,\quad A'=A+vB',\quad C'=C+vD'.
$$
For global ceiling $H$ the exact bounds are $1\le u\le(H-A-D-B)/(A+C)$ and $1\le v\le(H-A-D')/B'$, additionally capped by the first run once known. Continue through arbitrary permutations if $2A'+B'+C'+D'\le H$, precisely the minimum trace with one additional pair.

At a pure list halve the signed crossing counts opposite the three strands. Match their sorted gaps up to reversal and enforce each candidate row's own trace limit. A match of gaps is equivalent to a match of the three linkings up to assignment, simultaneous sign and integer translation. Use (2) and (3) of [the Fricke calculation](one-fricke-integer-for-four-alexander-moments.md) on this **unmarked** word and the candidate $N$. The signed crossing counts and trace arithmetic are exact. The fourth derivative is first checked modulo $2^{64}$, which cannot discard an equality. All hits are then checked over the integers, including the exact fourth derivative from the Laurent trace. Try every assignment, both signs and the unique full twist when it exists.

The search uses signed 64-bit entries for the shear matrix. At complete pairs the first row dominates the second, and the first entry dominates the upper right, so the entries are bounded by the trace. Intermediate column updates are bounded by the completed pair, and even products of two ceiling-sized quantities fit. Also the total length is bounded by the trace since $2+(\sum u)(\sum v)$ bounds trace from below. The number of pairs is less than 32 even at the code ceiling of one million, since a pair at least doubles the first entry. The derivatives use unsigned wraparound only for the indicated congruences.

| Step | Count |
|:---|---:|
| Pure lists with this longest-run convention through trace 331390 | 393,717,077 |
| List and row pairs with the right gaps and within the row limit | 821,949 |
| After the mod 64 test | 228,835 |
| After the fourth derivative test, modular and exact | 20 |
| Different linking matrices among these | 12 |

## 4. The full Laurent check and three remaining matrices

For each listed assignment use the colored Fox matrices of [the trace proof, (3)–(4)](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/a-trace-bound-for-ordinary-four-holed-books.md) with $\chi=e_x$. At each $x$ having all three incident linkings nonzero, compute the entire symmetric polynomial, normalizing at 1. Explicitly divide
$$
 (1-t)\det(I-t^{\chi_0}J)
 \quad\text{by}\quad \prod_{j\ne x}(1-t^{|z_{xj}|})
$$
up to a signed monomial, using the full twist in $J$. Check exact division, symmetry, integrality, the unit value and agreement with the previously computed moment at **every** such $x$. By the knot instanton Euler characteristic and the [two-filling bound](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/two-filling-ranks-directly-from-bypass-triangles.md), with $P_x$ the page surgery,
$$
 \|\Delta_x\|_1\le 2R(P_x)+1\le 2U_x+1 .
$$
Fifteen of the 20 markings already violate this. For the remaining five, see the [complete table](four_holed_markings_through_40.csv). Here degree denotes the maximum exponent, a lower bound for Seifert genus.

**29012, one marking.** At root 1 the pants triple is $(5,-1,4)$, a lens filling of order 11. R791 as used in [Fifteen clasps, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md) gives $2g-1\le11$. The polynomial has degree 14.

**37382, two markings.** At root 2 the triple is $(3,-4,-9)$. Vary the third entry $w$. Deleting its leaf of the zero-center keychain gives a genus-one gluing of order $|3-4|=1$, the known sphere. The variable knot is a regular Seifert fibre in that sphere with the other two fibre orders 3 and 4. Splitting the base between those exceptional points gives the two solid tori of the genus-one splitting, with the regular fibre on their common torus having winding numbers 3 and 4. Thus this is a nontrivial torus knot of genus three. The resulting filling order is $|w+12|$ for every $w$. Choose the orientation for which the increasing integral parameters have surgery coefficients $w+12$, using the meridian at infinity and the zero at $w=-12$.

At $w=-1$ the target is a lens space of order 11. The knot in the sphere therefore has a positive instanton L-space surgery. By [Baldwin–Sivek, Theorem 1.15](https://arxiv.org/abs/1910.13374v2) the slope $+5=2g-1$ has rank 5. Two consecutive surgery triangles give rank at most 7 at $+3$, the target at $w=-9$. Both markings have norm 29, exceeding 15.

**39428, two markings.** At root 1 the triple is $(-46,3,-3)$. Vary the first entry $w$. Deleting its leaf gives a genus-one gluing of order zero, $S^1\times S^2$. Every integer $w$ gives odd order 9. In [Baldwin–Sivek, Theorem 2.27](https://arxiv.org/abs/1910.13374v2) take this deletion as the starting manifold, the variable leaf as knot and an auxiliary curve off it representing the nonzero mod-two class. The starting **decorated** rank vanishes. Indeed the bundle evaluates nontrivially on a sphere even in the framed connected sum with the three-torus, so admits no flat connection, and the unperturbed critical set is empty. Both other terms are undecorated up to isomorphism since their first homology has odd order. Thus consecutive finite ranks are equal. At $w=0$ the fibre cap splits as two order-three lens spaces, giving rank 9 by the connected-sum formula. Both markings at $w=-46$ have norm 169, exceeding 19.

This excludes all costs through 40. The central graph has rank at least $41-4+1=38$. Each of the four one-site subgraphs contributes at least $G=3$ more by [the initial geometric estimates](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md). The full graph is connected, proving the stated bounds.

## 5. Reproduction

Compile [the word loop](four_holed_words.cpp) and run [the full check](check_four_holed_markings.py) from the repository root. Use C++17 and Python 3.10 or later with assertions enabled.

~~~sh
g++ -O3 -std=c++17 research/four_holed_words.cpp -o /tmp/four_holed_words
python3 research/check_four_holed_markings.py /tmp/four_holed_words
~~~

Without the last argument Python rebuilds the 5,030 targets and verifies the displayed CSV, **skipping** the exhaustive word enumeration. With the binary it supplies the targets on standard input and requires the search output, after all checks and addition of the two separate controls, to reproduce the CSV exactly. No other data files or packages are needed. The geometric, Floer and surgery inputs are mathematical arguments external to this finite check.
