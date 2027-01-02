# Bounding instanton knot homology by two fillings

Let $Y$ be a closed oriented integral homology sphere, $K$ a knot in it, and $Y_m$ its surgery with **any integer** coefficient $m$ in the Seifert framing. Use complex coefficients, write $R(Z)=\dim I^\#(Z)$ with trivial decoration, and put $R=R(Y)$ and $r_m=R(Y_m)$.

**Theorem.** For every integer $m$, including zero,
$$
|\Delta_K(-1)|\le\|\Delta_K\|_1\le\dim KHI(Y,K)
       \le 2R+2r_m-1 . \tag{1}
$$
Here the norm is the sum of absolute coefficients. There is no condition of minimal rank on either filling. For example a trefoil in the sphere has determinant three and a unit surgery giving a Poincaré sphere of rank one by [Alfieri–Baldwin–Dai–Sivek, Corollary 1.4](https://arxiv.org/abs/2010.03800). Equality therefore holds throughout.

There is also an exact formula for the part of the bound coming from the two large-surgery tails. Its error terms measure grading jumps and intersections of images and of row spaces. Keeping the intersections is essential because the two directions act on the **same** vector space at the bend.

## 1. Topological inputs

The following are the specific results used. We spell out the conventions since an interchange of sources with targets would change the estimate.

1. The graded Euler characteristic is $\Delta_K$ up to a Laurent unit by [Li–Ye, Theorem 1.6](https://arxiv.org/abs/2101.05169v4). The meridian generates the free cyclic homology of the exterior. Thus the first two bounds hold and $c=\dim KHI(Y,K)$ is odd, since $|\Delta_K(1)|=1$.
2. For consecutive integers $k,k+1$ the three ranks $R,r_k,r_{k+1}$ satisfy the triangle inequalities. In [Baldwin–Sivek, Theorem 2.27 and the paragraph preceding (2.6)](https://arxiv.org/abs/1910.13374), take the auxiliary curve empty for odd $k$, a meridian for even $k$. All decorations vanish modulo two, even across zero.
3. For the moment assume the knot exterior irreducible. We use the two spectral sequences of [Li–Ye, Theorem 3.20](https://arxiv.org/abs/2107.11005v2), the lifts in their Construction 2.5 and the outgoing bend in Construction 3.21. See also [their surgery paper, (1.1)–(1.2)](https://arxiv.org/abs/2206.10077v3) for the indexing in the null-homologous case. On
$$
C=\bigoplus_i C_i,\qquad C_i=KHI(-Y,K,i)
$$
there are two lifted differentials $d_+,d_-$ strictly raising and lowering the grading. Each has homology of dimension $R$. At grade $s$ take both differentials, above $s$ only $d_+$, below $s$ only $d_-$. Denote the resulting homology dimension by $h_s$. For $n=2N+1$ sufficiently large,
$$
r_{-n}=\sum_{s=-N}^N h_s,\qquad
r_n=\sum_{s=-N}^N\bar h_{-s}. \tag{2}
$$
A bar denotes the mirror pair, with the induced Seifert grading. The second identity applies the same negative-surgery formula to that pair and uses orientation invariance of dimension.

For each direction separately the lifts split as homogeneous arrows and survivors. Indeed on page $j$ the orthogonal complements in Construction 2.5 split off a source and a target for the induced differential, with an isomorphism between them. These have disjoint summands from all other pages. Choosing paired bases gives one arrow per rank, of length $j$ in the Alexander grading. The arrows of length one are the first differentials themselves. We do **not** choose a common arrow basis for both directions.

Two additional properties of these actual differentials will be used.

* Mirror duality reverses the grade and transposes the arrows **of the same sign**. In particular the first differentials are transposed under the common duality of the graded spaces. Use [Li–Ye, Proposition 3.33 and its proof on pp. 32–33](https://arxiv.org/abs/2107.11005v2). In Construction 3.30 take the center $s$ strictly above the support. Its whole differential is $d_+$. In the mirror outgoing complex centered at $-s$ the differential is also the raising one. Taking $s$ below the support gives the lowering statement. The identification in the proof is the graded sutured pairing $C_i^*\cong\bar C_{-i}$ in both cases. Equivalently use dual splittings of the exact couples in (3.8) and (3.19). This uses only centers **outside** the support for the dual complexes. Compare [R811, §2](poincare-r03-seat3-R811-an-actual-rank-one-homology-sphere-knot-with-both-large-signed-near-minimal-surgery-sequences-is-genus-one-fibered-by-opposite-filtered-duality.md) for the upper truncations.
* Put $f=d_{1,+}$ and $g=d_{1,-}$. Then $f^2=g^2=0$ and $fg$ and $gf$ agree up to units. This last input is local to a meridional torus collar. In [Li–Ye, §3.1, Remark 3.5 and (3.13)](https://arxiv.org/abs/2508.03394v1), use slope $1/0$. The maps glue the two contact elements for the half turns. Two of the same sign give zero. The opposite orders give the equal full-turn elements in (3.7), hence proportional maps by functoriality. The paragraph after Remark 3.5 identifies the maps with the bypass first differentials. This argument applies to the present exterior as the gluing takes place on the collar. See also their (3.2) and Remark 3.2 for the dual signs. Units on graded pieces do not affect the images, kernels or ranks below.

## 2. Count both ends of every arrow

Let $\mathcal D$ be the multiset of arrows in the two directions together. There are $(c-R)/2$ arrows in each direction. At a grade $s$ let $\alpha_s$ be the dimension of the intersection of the two row spaces in $C_s^*$ for the restrictions $d_\pm|_{C_s}$. Define $\beta_s$ by the same rule on the mirror at $-s$. Put $A=\sum\alpha_s$, $B=\sum\beta_s$.

In the bend at $s$, count raising arrows starting at or above $s$ and lowering arrows starting at or below $s$. The rank of its differential is this count minus $\alpha_s$. Indeed for each sign the target summands from different source grades are independent by the splitting. The two signs land strictly on opposite sides of the bend. Only at the center do they share a domain, where the rank of the stacked map is the dimension of the sum of their row spaces.

The mirror count at $-s$ uses the original raising arrows **ending** at or below $s$ and lowering arrows ending at or above $s$, with loss $\beta_s$. A raising arrow $i\to j$ is counted once when $s\le i$ or $s\ge j$, and zero times when $i<s<j$. The analogous count holds for a lowering arrow. There are $\ell-1$ omissions for an arrow of length $\ell$. Using $\dim H=c-2\operatorname{rank}d$, we obtain
$$
\begin{aligned}
E&=\tfrac12(r_{-n}+r_n-2nR)\\
 &=\tfrac12\sum_{s=-N}^N(h_s+\bar h_{-s}-2R)\\
 &=\sum_{D\in\mathcal D}(\ell(D)-1)+A+B .
\end{aligned} \tag{3}
$$
In particular this integer is independent of sufficiently large odd $n$. Taking $n>|m|$ and using the triangles along both intervals out of $m$ gives
$$
r_{-n}\le r_m+(n+m)R,\qquad r_n\le r_m+(n-m)R.
$$
Thus $E\le r_m$. This step needs no surgery formula at slope zero.

## 3. Bounding the number of short arrows

Write $a=\operatorname{rank} f$, $b=\operatorname{rank}g$ and
$$
\alpha=\dim(\operatorname{im} f^*\cap\operatorname{im}g^*),\qquad
\beta=\dim(\operatorname{im} f\cap\operatorname{im}g),\qquad
k=\operatorname{rank}(fg).
$$
Here the star means linear dual. Then $A\ge\alpha$ and $B\ge\beta$. Indeed the first row spaces are contained in the respective lifted row spaces at each grade, by projection onto the adjacent grade. The mirror statement uses the transposed first differentials. All these intersections for the first maps split by grade.

Set $U=\operatorname{im}f+\operatorname{im}g$ and $W=\ker f\cap\ker g$. The proportionality of the two compositions gives $k\le\beta$, and dualizing gives $k\le\alpha$. The image of $(f,g)$ on $U$ has dimension exactly $2k$. Its two coordinate summands are attained separately on $\operatorname{im}g$ and $\operatorname{im}f$ by square-zero. Therefore
$$
\begin{aligned}
\dim W &= c-a-b+\alpha,\\
\dim(U\cap W)&= a+b-\beta-2k,\\
u:=\dim\big(W/(U\cap W)\big)&=c-2(a+b)+\alpha+\beta+2k .
\end{aligned}
$$
There are $c-R-a-b$ arrows of length at least two. Let $L=\sum_D\max(\ell(D)-2,0)$. Substitution in (3) now gives the identity
$$
\begin{aligned}
2R+2E-c
  &= u+(\alpha-k)+(\beta-k)\\
  &\quad+2\big(L+(A-\alpha)+(B-\beta)\big).
\end{aligned} \tag{4}
$$
Every term is nonnegative. Since the left side is odd it is at least one. This proves (1). If $c=2R+2r_m-1$, then $E=r_m$, all arrows have length at most two and both overlap bounds are equalities.

For a reducible exterior take its prime decomposition. The unique boundary component belongs to one summand $X_0$. All closed factors have trivial first homology since the exterior has integral homology of a circle and $b_1(X_0)\ge1$. Thus $X_0$ is the exterior of a knot in an integral homology sphere with the same homological longitude, and all fillings retain the same closed factors. The sutured connected-sum formula in [Li–Ye, §2.2, p. 7](https://arxiv.org/abs/2206.10077v3) multiplies the knot rank by the product $t$ of their framed ranks. Applying it also to punctured fillings multiplies $R$ and $r_m$ by $t$. The number $t$ is at least one by the framed Euler characteristic. Multiplication of (1) for the irreducible factor therefore gives the claimed upper bound, even with $-t$ in place of $-1$.

The [Lean check](TwoFillingRank.lean) verifies the integer count for each arrow, (4) and the implication to the rank bound with their numerical hypotheses explicit. The instanton inputs and the passage to these dimensions are mathematical arguments above.
