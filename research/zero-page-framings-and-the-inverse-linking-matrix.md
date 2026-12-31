# Zero page framings and the inverse linking matrix

Let $C$ be an integral homology sphere of Heegaard genus $G>0$. Suppose an ordinary planar open book on $C$ has $G+3$ binding components. Orient the binding by its pages and distinguish one component $U$. Write $I$ for the other $k=G+2$ labels. Assume

- $U$ bounds an embedded disk and has zero page framing,
- for each $i\in I$ the pair $U,i$ is a classical Hopf link in an embedded ball.

The balls need not agree. These assumptions are conditional. For comparison, [R830](R830-genuine-twist-legality-local-sublinks-and-the-nonuniversal-nucleus.md) proves restrictions on universal twist labels in a rational class. We do not assume every chart has this form.

Let $\ell_{ij}$ denote oriented linking numbers, $s_i=\ell_{iU}=\pm1$, $D=\operatorname{diag}(s)$ and
$$
c_i=\sum_{j\ne i}\ell_{ij},\qquad
M_{ii}=c_i,\qquad M_{ij}=-\ell_{ij}\quad(i\ne j,\ i,j\in I).
$$
The sum includes $U$ when $i\in I$. The zero framing is $c_U=\sum_i s_i=0$. Thus $M\mathbf1=s$ and $k$ is even. We use $\operatorname{diag}$ on a matrix to take its diagonal as a column, and on a vector to form a diagonal matrix.

**Theorem.** The matrix $M$ is unimodular. Put $F=M^{-1}$, $c=\operatorname{diag}(M)$ and $d=\operatorname{diag}(F)$. Then
$$
\boxed{\,M d=Dc\,},\qquad
\operatorname{tr}(DM)=\operatorname{tr}(DF)=2 . \tag{1}
$$
The row equations impose more than the two trace constraints, even for matrices with arbitrarily large absolute off-diagonal entries. A family in §4 exhibits the difference for each even $G\ge4$.

## 1. A page Euler covector in meridian coordinates

For now take any ordinary planar book in an integral homology sphere, with outer label $U$, using the same matrix definitions. Neither the Hopf assumption nor $c_U=0$ is needed in this section.

Write $X$ for the exterior, $\theta$ for the book character and $\mu_j,\lambda_j$ for the positive meridian and preferred longitude at label $j$. Since the oriented page rim $p_j$ has longitude coefficient one and $\theta(\lambda_j)=c_j$, we have
$$
p_j=\lambda_j-c_j\mu_j,\qquad
[\lambda_j]=\sum_{h\ne j}\ell_{jh}[\mu_h].
$$
Use a disk with $k$ holes as page and set $a_i=-p_i$ for $i\in I$. These are counterclockwise circles around the inner holes. With $\mu_I$ the column of inner meridians, in $H_1(X;\mathbb Z)$ we have
$$
a=M\mu_I-s\mu_U=M(\mu_I-\mathbf1\mu_U). \tag{2}
$$
The classes $\mu_U,a_i$ form a basis because the return map fixes the rims pointwise, hence acts trivially on the homology of the planar page, and $\theta(\mu_U)=1$. The meridians alone also form a basis by the homology sphere assumption. This proves unimodularity, with
$$
\mu_i=\mu_U+\sum_{j\in I}F_{ij}a_j .
$$

Let $L_X$ be the negative relative Euler covector of the page plane field with the positive tangent to the rims as boundary section, as in [the cover argument](cyclic-covers-of-minimum-genus-open-books.md). Write $\chi_j$ for the character dual to the $j$-th meridian in the meridian basis. We claim
$$
\begin{aligned}
L_X(\alpha)&=\sum_{i\in I}\alpha(\mu_i)-\alpha(\mu_U)
                         -\sum_{i\in I} F_{ii}\alpha(a_i),\\
L_X(\chi_U)&=-1+s^T d,\qquad
L_X(\chi_i)=1-(M d)_i.
\end{aligned} \tag{3}
$$

To check the framing term, extend the return map by the identity over the inner disks. A disk diffeomorphism fixed near its outer boundary is isotopic to the identity relative to that boundary. Trivialize the resulting disk bundle using such an isotopy, so the deleted disks move in a fixed oriented plane. This trivializes the tangent planes to the pages. At the outer boundary the page tangent turns once on $p_U$ and zero times on $\mu_U$. At an inner boundary it turns once on $a_i$.

Along $\mu_i$, follow a fixed marked point on the moving disk rim. The turn of its tangent equals the winding of the vector from the moving center to that point. Indeed for the family of disk embeddings, shrink the radial displacement to the derivative at the center. Move the derivative applied to the tangent from the rim to the center as well. At the center one can rotate the input radial vector to the tangent through nonzero vectors. These are homotopies of loops, since the endpoint return map is the identity on the filled disk. The angular character about this moving center is zero on $\mu_U$ and is $\delta_{ij}$ on $a_j$. Its value on $\mu_i$ is therefore $F_{ii}$.

For a class $\alpha$, the oriented boundary of its dual has class $\alpha(\mu_j)p_j-\alpha(p_j)\mu_j$ on torus $j$. The Euler pairing is the total turning of the prescribed boundary tangent in the trivialization. Taking its negative gives the first line of (3). Equation (2) and symmetry give the second. In particular $L_X(\theta)=k-1$, the negative Euler characteristic of the page.

## 2. What a single zero framing forces

Return to the size $G+3$ and suppose just that the chosen binding $U$ is a disk-bounding knot with $c_U=0$. Then
$$
L_X(\chi_U)=1. \tag{4}
$$

Indeed, cap $p_U=\lambda_U$. The new exterior $Z$ has an ordinary planar book in $Y=C\mathbin{\#}(S^2\times S^1)$ with $G+2$ binding circles. It realizes Heegaard genus $G+1$. The character $\chi_U$ extends to the sphere-product character $\xi$ on $Y$, as seen from the zero surgery in the unknot ball. The covector $L_Z$ kills $\xi$ by equation (3) of the [cover argument](cyclic-covers-of-minimum-genus-open-books.md).

For the shift from $Z$ back to $X$, write $\bar\theta$ for the capped angle. The cap tube is a product of a disk and the angle circle, and its core has degree one for both $\bar\theta$ and $\xi$. Represent $\xi$ by the angle there. For all sufficiently large integers $N$, the form $N\,d\bar\theta+d\xi$ gives a submersion on $Z$ and restricts to one on $X$. This also holds on their boundaries. On removing the tube, the total fibre loses $N+1$ disks. The relative plane fields with rim sections are homotopic to the original ones by scaling the perturbation down to zero. Thus, counting Euler characteristic even if a fibre has several components,
$$
L_X(N\theta+\chi_U)=L_Z(N\bar\theta+\xi)+N+1 .
$$
Since the original complexities are $G+1$ and $G$, this proves (4). The argument applies to any disk-bounding zero-framed label in a book of this size.

## 3. A separate twist for each row

The original $U$ gives $s^Td=2$ by (3) and (4). Now fix $i\in I$. Change the meridian cap at $U$ to
$$
\mu'_U=\mu_U+t\lambda_U,\qquad t\in\mathbb Z.
$$
This is surgery on the disk-bounding $U$ in its ball and returns the same $C$. The open book on the exterior is unchanged, and all filled meridian values remain one since $c_U=0$. The oriented page determines the same orientations on the retained components. In the ball for $U,i$, the new reciprocal core and $i$ still form a Hopf link, by the product exterior and the distance-one meridians of the two filling tori. In particular $i$ still bounds a disk.

The character dual to the retained meridian $\mu_i$ in the new basis is
$$
\chi'_i=\chi_i-t s_i\chi_U .
$$
Indeed $\chi_i(\lambda_U)=s_i$. Evaluating on $p_i$ gives
$$
-c'_i=\chi'_i(p_i)=-c_i-t s_i^2=-c_i-t .
$$
Choose $t=-c_i$ for this one row. Equation (4) applied at $i$ in the changed book yields
$$
1=L_X(\chi'_i)=1-(M d)_i+c_i s_i .
$$
The plane field and the rim section belong to the unchanged exterior book, so the covector here is exactly the original one. This proves the vector equation. Summing the rows gives $s^T c=s^T d=2$, as required.

For a simultaneous check on the signs, a twist of size $t$ changes the reduced matrix and its inverse by
$$
M_t=M+tss^T,\qquad F_t=F-t\mathbf1\mathbf1^T . \tag{5}
$$
For the first formula use (2) with $\mu'_U=\mu_U+t\sum_j s_j\mu_j$ and $M\mathbf1=s$, or evaluate the retained characters on the retained rims. For the second multiply the two matrices using $Fs=\mathbf1$ and $\mathbf1^Ts=0$. Both traces are unchanged, and
$$
M_t\operatorname{diag}(F_t)-D\operatorname{diag}(M_t)
=M d-D c+t(s^T d-2)s .
$$
The choice $t=-c_i$ was made separately for every $i$. No common zero-framed chart is required.

## 4. What the row test excludes

Fix $k=G+2=2q$ with $q\ge3$. Let the first $q$ signs be positive and the last $q$ negative. Take a permutation matrix $P$ of an involution preserving the two sign sets, with exactly two fixed points and at least one transposition in each set. For odd $q$ use one fixed point in each set. For even $q$ use both in the positive set. Pair up the rest within each set.

Set $M_0=DP$. Choose one moved positive index $i$ and one moved negative index $j$. For the standard basis vectors put $v=e_i-e_j$, $w=M_0v$. For arbitrary integers $a,t$ let
$$
M=M_0+a vv^T+tss^T,\qquad
F=M_0-a ww^T-t\mathbf1\mathbf1^T.
$$
These matrices multiply to the identity. Indeed $M_0^2=1$, $M_0\mathbf1=s$, $v^Tw=0$, $v^T\mathbf1=s^Tw=s^T\mathbf1=0$. In particular $M\mathbf1=s$. Both traces in (1) are two, since each added diagonal has equal contributions from the two sign sets. But
$$
M d-D c=-2a v .
$$
To compute this at $t=0$, write $f=\operatorname{diag}(M_0)$. The vector $w$ is the sum of the two partner basis vectors, so $d=f-aw$, $D c=D f+a v$, $M_0 f=D f$ and $v^T d=0$. Equation (5) gives the same difference for all $t$.

Consequently every $a\ne0$ fails the row test, whereas $a=0$ passes it. Taking $|t|>|a|+2$ makes all absolute off-diagonal entries at least two in either case. This separates the algebraic tests. It does not construct books realizing the surviving matrices.

## 5. Checks

[check_zero_framing.py](check_zero_framing.py) takes an integer matrix $M$ and infers $s$ from its row sums. It tests unimodularity by exact rational inversion and returns the two traces and $Md-Dc$. With no input it uses $3\le q\le6$, $-3\le a\le3$, $t\in\{-11,0,11\}$ in §4 and also the diagonal matrices $D$ twisted by $t\in\{-2,0,5\}$. For each row it forms the full relations after the twist $-c_i$, deletes the new outer label $i$, solves that minor from scratch and compares **all** Euler coordinates against the change of meridian basis. This includes examples with $s^Td\ne2$.

The default run checks 96 unimodular matrices and 864 changes of outer label after twisting. Twelve matrices pass both tests and 72 pass both traces but fail the vector equation. The other twelve fail the traces. A separate nonunimodular input tests rejection.

[CyclicPageBounds.lean](CyclicPageBounds.lean) uses Lean 4.19.0 with Std. Its ten elementary implications include the two signs of the genus inequality, the bound on an affine orbit using the extrema of a finite norm level, the cap shift and the per-row sign computation. The topology and the formula for the Euler covector are ordinary proofs.

~~~sh
lean research/CyclicPageBounds.lean
python3 research/check_zero_framing.py
python3 research/check_zero_framing.py --matrix '[[1,0,0,0],[0,1,0,0],[0,0,0,-1],[0,0,-1,0]]'
~~~

The input is the reduced symmetric matrix, with diagonal included and the zero-framed axis omitted. The script checks the stated matrix conditions only.
