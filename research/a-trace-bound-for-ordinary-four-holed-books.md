# A trace bound for ordinary four-holed books

Let $X$ be a mapping torus of an oriented four-holed sphere with pure orientation-preserving return. On each torus take a meridian $\mu_i$ of page degree one. Suppose $Z=X(\mu_0,\mu_1,\mu_2,\mu_3)$ is an integral homology sphere. Orient the cores by the pages and write $z_{ij}$ for their pairwise linkings. Use $R$ for undecorated complex framed instanton dimension.

**Theorem.** The six integers $z_{ij}$ and an upper bound $r\ge R(Z)$ give an effective upper bound on the absolute trace of the return in $\mathrm{PSL}_2(\mathbb Z)$ and a **finite list** of possible marked books. For a simply connected source take $r=1$ by [Baldwin–Sivek, Theorem 4.2](https://msp.org/gt/2018/22-7/gt-v22-n7-p13-s.pdf) and the Euler characteristic. No special rank is required of a page filling.

The marking here consists of the four labelled boundary tori with their meridians and page rims. We allow a page homeomorphism fixing the labels and isotopies that can rotate boundary circles. The finiteness assertion concerns book types, without parametrized embedded pages in a fixed ambient manifold.

## 1. The marked matrices and the three-strand model

With preferred longitudes $\lambda_i$, fix the simultaneous choice of signs of the rims by
$$
c_i=\sum_{j\ne i} z_{ij},\qquad s_i=c_i\mu_i-\lambda_i .
$$
Indeed the degree of $\lambda_i$ is $c_i$ since every meridian has degree one. Thus in $H_1(X)$ with basis $\mu_i$ we have $s=M\mu$ for the symmetric matrix $M$ with diagonal $c_i$ and off-diagonal $-z_{ij}$. Filling all rims gives a sphere bundle over a circle with infinite cyclic homology in degree one, so $M$ has common principal cofactor $\tau=\pm1$. The only relation on the rims is $\sum_i s_i=0$.

Choose boundary 0 as the outside. Page-capping the three inner holes extends the pages by marked disks. The disk product is trivialized with outer time $\mu_0$, adjusting by whole turns. Its three marked centers trace a pure braid $\beta$. Equivalently this is the exterior of the braid together with its axis in the known sphere obtained by filling the outside by $\mu_0$ and the inside by $s_1,s_2,s_3$. We have
$$
\mu_i-\mu_0=\sum_{j=1}^3 F_{ij}s_j,\qquad
F=(M_{\widehat 0})^{-1} \qquad (i=1,2,3).
$$
Each inner $\mu_i$ is a time-one parallel. After filling $\mu_0$ the off-diagonal entries of $F$ give the pair linkings of the braid strands up to a single common sign. The three inner rims are the strand meridians up to that same sign. Conversely the braid and $F$ determine the remaining slopes. On each inner torus the map on first homology into $X$ is injective by time degree and nonzero rim, so the displayed equality determines the actual slope. See also [the four-axis construction, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ce0ca2b6c8a34183aebdd40371090b224904da2a/research/a-fibered-axis-and-four-site-restoration.md).

Filling just the rim $s_y$ gives a pants product. The unfilled meridians have the forms $h+n_{yi}s_i$ in a common trivialization with time $h$. For $\{y,i,j,k\}=\{0,1,2,3\}$,
$$
n_{yi}=\tau(c_y z_{jk}+z_{yj}z_{yk}). \tag{1}
$$
Indeed take $k$ outside and set $s_y=0$ in the inverse-matrix formula. The coefficient of $s_j$ in $\mu_i-\mu_k$ is $n_{yk}$ since $s_k=-s_i-s_j$. The corresponding off-diagonal inverse entry gives (1) after relabelling. See [the pants calculation, §§1–2](https://github.com/Euricotalavan/atg-geometric-analysis/blob/e23bbbb7754bd7b5b42671f4b9d46849fb9a5982/research/fifteen-clasps-in-a-four-vertex-center.md). Write $Y_y$ for this filling with all three remaining meridians capped.

## 2. An elementary estimate for pants fillings

On three rims of a pants product take primitive slopes $a_i s_i+b_i h$. Write $l(k)=|k|$ if $k\ne0$, $l(0)=2$. For a choice of variable leaf $i$ with the other two indices $j,k$, use
$$
U_i=|a_i|\,l(a_j b_k+a_k b_j)+|b_i|\,l(a_j)l(a_k).
\tag{2}
$$
If $a_j$ or $a_k$ is odd then $U_i$ bounds $R$ of the filled manifold. We use the minimum $U$ over such choices.

To see this, first perform the two fixed fillings. Their rows are independent modulo two in the basis $s_j,s_k,h$ when at least one of $a_j,a_k$ is odd. The resulting one-torus manifold $W$ has one-dimensional first homology modulo two. The image of its boundary has dimension one by duality. For every triple of pairwise distance-one slopes, exactly one filling has nonzero first homology modulo two. Apply [the framed instanton triangle, Theorem 2.27](https://arxiv.org/abs/1910.13374), cyclically ordering the slopes so that this filling is the middle term. The added meridian there can be cancelled by the same auxiliary curve pushed into the interior. The other two decorations vanish in homology automatically. Thus the undecorated ranks satisfy triangle inequalities.

The $s_i$ filling of $W$ is an annulus product capped at its ends, a genus-one gluing of order $|a_j b_k+a_k b_j|$ with zero denoting infinite homology. The $h$ filling splits into two genus-one gluings with orders $|a_j|,|a_k|$. Cap the vertical annulus over an arc from cuff $i$ back to itself separating the other cuffs to get the splitting sphere. Each genus-one gluing of order $p>0$ has rank at most $p$ by the same triangles for the solid torus. Start with the order-one slopes giving the sphere and use Farey addition of neighboring slopes with positive orders adding to $p$. The order-zero slope lies in a triangle with two order-one slopes. Use the connected-sum product for ranks, as in the [two-filling bound](bounding-instanton-knot-homology-by-two-fillings.md). Farey addition from $s_i$ and $h$, with signs chosen to span the target quadrant, gives (2). Explicitly the subtractive Euclidean algorithm expresses each coprime nonnegative pair as a sum of neighboring parents with smaller coordinate sums, stopping at the two coordinate vectors.

For $Y_y$, put $a_i=n_{yi}, b_i=1$ and write $U_y$ for this minimum. It exists since surgery on a knot in $Z$ gives cyclic first homology. Three even $a_i$ would give dimension two modulo two. More generally a pants filling of odd homology order admits every variable choice since deleting one relation leaves dimension one modulo two.

## 3. Find a character odd on every rim

Work first modulo two. The matrix $M$ has rank three with kernel spanned by $\mathbf1$. Its image is the even-sum subspace, so $Mv=\mathbf1$ has two complementary solutions. Choose one as follows.

* If there is a singleton solution $e_y$, all three $z_{iy}$ are odd. Take $Y=Z$, the knot at $y$ and its meridian character $\chi=e_y$ on $X$. Its page surgery is $Y'=Y_y$. Set $H=r+U_y$.
* Otherwise each solution is supported on a pair. Between the pair and its complement the odd edges form a perfect matching, since each of the four vertices has odd cross degree. The graph of odd edges is connected, for otherwise the indicator of each component lies in the kernel. Thus there is an odd edge within at least one of the two pairs. Choose such a pair $\{x,y\}$, with $z=z_{xy}$ odd. Both $c_x,c_y$ are even.

In the pair case choose $\epsilon=\pm1$, $d=\epsilon-c_x$, and change the filling at $x$ to
$$
s_x+d\mu_x=\epsilon\mu_x-\lambda_x .
$$
Keep the other meridians. This gives another integral homology sphere $Y$. The ranks of successive integer surgeries on the knot at $x$ in $Z$ differ by at most $r$, so $R(Y)\le U_x+|d|r$. The meridian character of the knot at $y$ in $Y$ restricts to
$$
\chi=e_y+\epsilon z e_x
$$
on the old meridians, by the new relation. Its page filling $Y'$ is integral since $s_y$ meets $\mu_y$ once. Its homology order is $|c_y-\epsilon z^2|$, odd. It is the pants filling in (1) with the pair at $x$ replaced by
$$
(a_x,b_x)=(1+d n_{yx},d).
$$
Keep $(a_i,b_i)=(n_{yi},1)$ at the other two. Take
$$
H=U_x+|d|r+U(Y').
$$

In both cases $R(Y)+R(Y')\le H$, and every $\chi(s_i)$ is odd. Equally important, the three cores used to fill $X$ to the single-knot exterior in $Y$ have odd character values $q_i$. For the unchanged meridian caps use the companion $s_i$. At the changed cap use $\mu_x$, which meets its new meridian once and has value $\epsilon z$.

## 4. From the character to the trace

Here are conventions for computing with the three-braid. Use free generators $x_i$ about the tips and the prefix generators $y_i=x_1\cdots x_i$. A positive crossing at $i$ acts by
$$
x_i\mapsto x_i x_{i+1}x_i^{-1},\qquad x_{i+1}\mapsto x_i.
$$
Use function composition for braid products. Then only $y_i$ changes, to $y_{i+1}y_i^{-1}y_{i-1}$ with $y_0=1$. The boundary element $y_3$ is fixed. A positive full twist acts by conjugation by $y_3$. In this convention a pure image $x_i\mapsto w_i x_i w_i^{-1}$ gives a commuting peripheral parallel $\mu_0 w_i$ up to meridian powers, from the relation $\mu_0^{-1} x_i\mu_0=\beta(x_i)$. This is the parallel obtained by following the based peripheral loop around the suspension. The exponent of $x_j$ in $w_i$ for $j\ne i$ is the pair linking, as is seen by forgetting the third strand and using the positive two-strand full twist. Consequently if $[x_i]=\eta s_i$ with $\eta=\pm1$, the pair linkings in this convention are $\eta F_{ij}$.

Let $J$ be the abelianized Fox matrix with image derivatives in **columns**, modulo the fixed boundary column. At incoming colors $t^p,t^q,t^u$ for the three generators, the factors for $U=\sigma_1$ and $V=\sigma_2^{-1}$ are
$$
J_U=\begin{pmatrix}-t^q&0\\1&1\end{pmatrix},\qquad
J_V=\begin{pmatrix}1&1\\0&-t^{-q}\end{pmatrix}. \tag{3}
$$
Indeed the three terms from differentiating the changed prefix have coefficients $t^{\chi(x_{i+1})},-t^{\chi(x_{i+1})},1$ on $y_{i-1},y_i,y_{i+1}$. Inversion swaps the two colors. Read left to right, multiplying on the right and swapping the corresponding colors after **each** crossing by the Fox chain rule. A full twist contributes $t^{p+q+u}I$.

With $K$ the knot retained at $y$ in $Y$, the torsion identity is
$$
D_\chi(t):=\det(I-t^{\chi(\mu_0)}J_\beta)
 \doteq \frac{\prod_{i\ne y}(t^{q_i}-1)}{t-1}\Delta_{Y,K}(t). \tag{4}
$$
Equality up to a signed Laurent monomial suffices. For clarity, over the field of rational functions the twisted punctured disk retracts to a three-loop rose with vanishing $H_0$. Its two-dimensional $H_1$ projects isomorphically onto the chains modulo $y_3$ because $\chi(y_3)=-\eta\chi(s_0)\ne0$. The mapping torus is the cone of the time-weighted return minus the identity on chains. Splitting cycles and boundaries cancels the contractible summands in torsion, leaving the determinant on $H_1$. Gluing the three solid tori divides this torsion by their three core factors since their twisted complexes are acyclic, the boundary tori having unit torsion. The knot exterior has torsion $\Delta/(t-1)$, which is nonzero and also gives acyclicity of the mapping torus by the gluing sequence. This proves (4). The same computation with independent meridian variables gives the multivariable torsion before filling, with $D$ a Laurent representative.

At $t=-1$ all three incoming colors equal $-1$. Thus (3) becomes the two elementary nonnegative shears, a full twist acts by $-I$, and the resulting matrix has determinant one. Let $T$ be the absolute value of its trace. Since $|D_\chi(-1)|=4|\Delta_{Y,K}(-1)|$, the [two-filling bound](bounding-instanton-knot-homology-by-two-fillings.md) gives
$$
T\le |D_\chi(-1)|+2\le 4(2H-1)+2=8H-2 . \tag{5}
$$
This uses no restriction on the number of alternating runs.

## 5. Listing the marked possibilities

In $B_3$ put $A=\sigma_2\sigma_1$ and $B=\sigma_1\sigma_2\sigma_1$. The presentation is $\langle A,B\mid A^3=B^2\rangle$. Quotienting by the full twist gives $C_3*C_2=\mathrm{PSL}_2(\mathbb Z)$, with $U=BA^{-1}$ and $V=BA$ in this quotient. In particular the two shears in (3) at $-1$ are the usual generators up to a swap of coordinates. A nontrivial conjugate of a single syllable permutes the tips and cannot occur here.

Every remaining cyclically reduced word of positive length is a product of $BA^{\pm1}$ after cyclic rotation. If just one type occurs the word is a power of $U$ or $V$. Purity forces an even exponent. Its pair linkings have two equal entries, with the third differing by half that exponent up to sign. Thus the exponent is bounded by $2(\max F_{ij}-\min F_{ij})$, using off-diagonal entries only. The identity also gives just one case modulo full twists.

Otherwise rotate to begin with $U$ and end with $V$. Write
$$
U^{a_1}V^{b_1}\cdots U^{a_k}V^{b_k},\qquad a_i,b_i>0.
$$
The trace is at least $2+(\sum a_i)(\sum b_i)$. Expand the product using the identity and a nilpotent shear term in each factor. Every choice of one shear of each kind has trace one times the two exponents, in either order. All other contributions are nonnegative. By (5) both sums and hence the list of words are bounded.

For each cyclic word try the six assignments of inner labels and both signs $\eta$. A power of the full twist shifts the three pair linkings by that common integer, so at most one power fits. Conjugation by a pure braid is a change of marking by a label-preserving homeomorphism. The six permutations account for passing from ordinary conjugacy back to pure conjugacy. Inner boundary rotations disappear on collapsing to tips, with the remaining filling data fixed by $F$ as in §1. This proves finiteness. It imposes no claim that all the words passing the bound realize the specified source.
