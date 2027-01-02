# At least two nonlocal extensions at the planar genus bound

Let $Q$ be an integral homology sphere of Heegaard genus $G\ge3$. Use a connected planar surface bundle with $b\ge G+3$ rims, one per boundary torus, with marked solid torus fillings giving $Q$. Assume the hypotheses of the local cap results of [R831](R831-cyclic-branch-genus-local-caps-and-the-ordinary-zero-axis-equality-residual.md), in particular nonzero page weights. A set of labels is **local** if the corresponding cores lie together in one embedded ball in $Q$. The upper bound on the size of a proper local set is
$$
s=b-G-1 .
$$
We ask which sets of this size must be missing from the family of local sets. No minimum of the number of local sets, universal twist hypothesis or simultaneous disk system is needed.

**Theorem 1.** Fix *any* $R$ of size $s-2$. On the $p=G+3$ remaining labels draw an edge $ij$ exactly when $R\cup\{i,j\}$ is **nonlocal**. Then

1. There are at least **two** edges.
2. If $G$ is odd, or at least two labels outside $R$ have nonunit weight, every vertex meets an edge. In particular there are at least $\lceil p/2\rceil$ edges. With just one nonunit weight outside $R$ there are at least $\lceil(p-1)/2\rceil$.
3. If the principal page matrix on $R$ has determinant of absolute value different from one, there are at least $\lceil(p-3)/2\rceil$ edges. The empty determinant is one.

At $b=G+3$ we have $R=\varnothing$, so this counts actual nonlocal pairs. For general $b$, if $d$ is a uniform lower bound for the number of edges over all $R$, then the number of nonlocal sets of size $s$ is at least
$$
\left\lceil d\binom b{s-2}\bigg/\binom s2\right\rceil . \tag{1}
$$
Indeed, a nonlocal $s$-set contributes one edge at each of its $\binom s2$ choices of $R$. For example, every $(s-2)$-set is contained in at least two different nonlocal $s$-sets, even if it is itself local.

## 1. The integral data and the input at equality

Orient the cores so the meridian weights $m_i=\phi(\mu_i)$ of the bundle character $\phi$ are positive. Use oriented linking numbers $\ell_{ij}$. Let $m$ be the weight column and write
$$
A_{ii}=c_i=\sum_{j\ne i}m_j\ell_{ij},\qquad
A_{ij}=-m_i\ell_{ij}\quad (i\ne j).
$$
The rows of $A$ are the page rims, up to signs, in meridian homology coordinates. We write $A_J$ for a principal submatrix and $A_{IJ}$ for the rows in $I$ and columns in $J$ when the two sets are specified. We abbreviate $R\cup\{i\}$ to $Ri$ and $R\cup\{i,j\}$ to $Rij$. Let $L$ be the row describing the negative relative Euler covector of the page. Then
$$
A m=0,\qquad Lm=b-2,\qquad
|\det A_{\widehat i}|=m_i. \tag{2}
$$
Here $\widehat i$ means deletion of $i$ from the *full* label set. For the last identity, any $b-1$ oriented page boundaries form an integral basis on the planar fibre. Its return map acts trivially there. Their images in the exterior therefore form a basis of $\ker\phi$ in first homology, and adjoining $\mu_i$ gives a subgroup of index $m_i$. Also $\operatorname{diag}(m)^{-1} A$ is symmetric.

We use three facts at saturation, all for a true local set $S$ of size $s$.

* The [one-port theorem](atg_r833_every_saturated_actual_local_bank_in_the_primitive_planar_source_has_a_sphere_or_order_two_all_page_cap_and_all_one_port_complements_are_genuine_solid_tori.md) gives $|\det A_S|=1$ or $2$. In the classical ball comparison, capping all page rims of $S$ except one gives an actual solid torus. For a primitive character $z$ supported on $S$ with only that one nonzero evaluation among the selected rims, its absolute evaluation there is $|\det A_S|$, and the gcd of *all* rim evaluations is one. Here supported on $S$ allows zeros inside $S$.
* The [unit cap bound](atg_r833_a_single_actual_unit_page_weight_improves_the_geometric_fibre_filling_genus_bound_and_saturated_local_caps_have_only_sphere_or_projective_passive_factors.md) makes $|\det A_S|=1$ if any weight **outside** $S$ is one.
* Put $u_i=1/m_i$ and regard $u$ as a row. If $S=Tj$, $|T|=s-1$, then for every rational column $z$ supported on $S$ with $(Az)_T=0$,
$$
Lz=u_T z_T . \tag{3}
$$
  Indeed, for $z\ne0$ clear denominators and take its primitive direction. The $j$ evaluation is nonzero by nonsingularity, the divisor is one and $b-2-|T|=G$. Thus the [relative Euler equality](atg_r832_equality_in_the_actual_local_branch_page_cap_budget_forces_a_precise_relative_euler_covector_identity_on_its_supported_character.md) applies. At a vanishing rim the proportionality coefficient is $z_i/m_i$, by evaluating on $\mu_i$. Scale back.

## 2. A set with every single-label extension local

**Lemma 2.** Suppose $|T|=s-1$ and $Tj$ is local for every $j\notin T$. Then $A_T$ has nullity one. All $G+2$ weights outside $T$ are one and $G$ is even. Filling the page rims of $T$ with the old caps elsewhere gives
$$
Q\mathbin{\#}(S^2\times S^1).
$$
Each outside core is separately a standard generator of the sphere product in some such decomposition.

First suppose $A_T$ is invertible. For each $j$ in the complement take $z_j=1$, $z_T=-A_T^{-1}A_{Tj}$ and all other coordinates zero. Formula (3) gives
$$
L_j=(L_T-u_T)A_T^{-1}A_{Tj}.
$$
Consequently the row obtained by subtracting $(L_T-u_T)A_T^{-1}$ times the $T$ rows of $A$ from $L$ is $u_T$ on $T$ and zero elsewhere. Its value on $m$ is both $b-2$ and $|T|=b-G-2$, a contradiction. Since adding any one row and column gives a nonsingular principal matrix, the nullity is exactly one.

Take a primitive integer kernel vector $z_T$ and extend by zero. For every $j\notin T$ the one-port theorem on $Tj$ gives
$$
0< |(Az)_j|=\left|m_j\sum_{i\in T}\ell_{ji}z_i\right|
=|\det A_{Tj}|\le2.
$$
These numbers have gcd one. One is therefore one, so some outside weight is one. This label stays outside all the *other* extensions, forcing their determinants to be units as well. Thus all outside weights are one and all the nonzero evaluations are signs. The column sums of $A$ vanish. Hence these signs balance and $G+2$ is even.

In a ball for $Tj$ the partial classical filling on $T$ leaves a solid torus with the $j$ boundary. Restoring $j$ at the old meridian gives infinite first homology in the classical comparison because $A_T$ is singular. The two solid tori must therefore match disk slopes, giving the genuine sphere product, with $j$ a standard core. The same filling on $T$ in $Q$ was used for every $j$. The spheres displaying the connected sum can depend on $j$.

In the graph of Theorem 1, an isolated vertex $i$ satisfies Lemma 2 with $T=Ri$. This proves part 2 by counting nonisolated vertices. If there are at least two isolated vertices, every weight outside $R$ is one.

## 3. Four isolated vertices force a unit determinant

Write $O$ for the complement of $R$. Assume there are four or more isolated vertices. For any such $i$ and any other $j\in O$ we now know
$$
\det A_{Ri}=0,\qquad |\det A_{Rij}|=1 . \tag{4}
$$
The second equality uses a unit outside $Rij$.

We first show $A_R$ is nonsingular. Work with the symmetric matrix obtained by dividing each row by its weight, which changes the determinants on $Rij$ by the same factor for every pair in $O$. The nullity on $R$ is at most two since there is a nonsingular extension by two labels.

* At nullity one, split the form on $R$ into a nonsingular block and the kernel line. Eliminate the nonsingular block by simultaneous row and column operations. Singularity on $Ri$ says the pairing of $i$ with the kernel line is zero, since the residual two-by-two determinant is minus its square. Two isolated vertices would then leave that line in the kernel on their joint extension, contradicting (4).
* At nullity two, do the same on the complement of the kernel plane. Let $v_i$ be the column of two pairings of $i$ with a fixed kernel basis. The determinant on $Rij$ is a fixed nonzero factor times $\det[v_i,v_j]^2$. This follows by expanding the remaining four-by-four block along its first two rows, whose leading square block is zero. For four isolated vertices all six absolute areas would have to be equal and nonzero. Use the first two vectors as basis. Each coordinate of each remaining vector is a sign. The last two vectors then have determinant zero or of magnitude two in that basis, instead of one.

Form the Schur complement
$$
B=A_O-A_{OR}A_R^{-1}A_{RO}.
$$
It is symmetric since all outside weights are one, as is also seen by eliminating the same block in the row-scaled symmetric matrix. For an isolated $i$ we have $B_{ii}=0$ and
$$
|\det A_R| B_{ij}^2=1\quad(j\ne i).
$$
Hence $|\det A_R|=v^2$ for a positive integer $v$ and $vB_{ij}=\pm1$. On three isolated vertices the determinant of $vB$ restricted to them is $\pm2$. The corresponding extended principal determinant of $A$ is therefore $\pm2/v$, an integer. On four isolated vertices the corresponding determinant is an odd integer divided by $v^2$. Indeed the sign block modulo two has zeros on the diagonal and ones elsewhere, invertible since its square is the identity over the two-element field. Therefore $v\mid2$ and $v$ is odd, proving $v=1$. This proves part 3 by counting nonisolated vertices.

## 4. The last two possible endpoints

Suppose the graph has at most one edge. Then there are at least $p-2=G+1\ge4$ isolated vertices. Thus §3 applies and $B$ is integral. It has zero row sums by (2), since $m_O=\mathbf1$. Its principal cofactors have absolute value one, by taking the Schur complement in (2) after deleting an outside label.

Define the row
$$
E=L_O-(L_R-u_R)A_R^{-1}A_{RO}.
$$
Using $A_R m_R=-A_{RO}\mathbf1$ gives
$$
E\mathbf1=b-2-|R|=p-2,\qquad
\sum_{j\in O}(1-E_j)=2. \tag{5}
$$
For an isolated $i$ and any $j\ne i$, apply (3) inside $Rij$ with $z_O$ supported on $\{i,j\}$ and $z_R=-A_R^{-1}A_{RO}z_O$. This already kills the $R$ evaluations. Taking $(z_i,z_j)=(1,0)$ also kills the $i$ evaluation, so $E_i=1$. Taking $(z_i,z_j)=(B_{jj},-B_{ji})$ kills the $j$ evaluation, giving
$$
B_{jj}=B_{ji}(E_j-1). \tag{6}
$$
In particular (5) rules out the edgeless graph.

Suppose the only edge is $a\beta$. Let $I=O\setminus\{a,\beta\}$, $n=|I|=G+1$, $X_j=1-E_j$, $z=B_{a\beta}$. We have $X_a+X_\beta=2$, and $n$ is odd by Lemma 2. For each $j\in\{a,\beta\}$ with $X_j\ne0$, (6) forces all entries from $j$ to $I$ to be the same sign $\epsilon_j$. By the row sum,
$$
B_{jj}=-\epsilon_j X_j,\qquad z=\epsilon_j(X_j-n). \tag{7}
$$

If both are nonzero, opposite signs in (7) would give $X_a+X_\beta=2n$, which is impossible. Equal signs give $X_a=X_\beta=1$. Delete a row and column indexed by a member of $I$. The vector $e_a-e_\beta$ is an eigenvector of the remaining matrix with eigenvalue $\epsilon_a(n-2)$. Its determinant is divisible by $n-2$, for instance by subtracting the two columns. This contradicts the unit cofactor since $n\ge5$.

Interchange $a,\beta$ if necessary so only $X_a$ is nonzero. Multiply the matrix by an overall sign to take $\epsilon_a=1$. Now
$$
B_{aa}=-2,\quad B_{\beta\beta}=0,\quad z=2-n .
$$
The entries from $\beta$ to $I$ are signs summing to $n-2$, so exactly one is negative, at a label $h$. Put $M=B_{\widehat\beta}$, now deleting $\beta$ within $O$. Let $F=M^{-1}$. The row data on $M$ give the two column identities
$$
M e_a=\mathbf1-3e_a,\qquad
M\mathbf1=-\mathbf1+2e_h+(n-1)e_a . \tag{8}
$$
Here the second uses the negative of the deleted column.

We will prove in §5 that
$$
\operatorname{diag}(F)=2 F e_a . \tag{9}
$$
In particular $F_{aa}=0$. Multiply (8) by $F$ and eliminate $F\mathbf1$ to obtain
$$
2F e_h+(n-4)F e_a=\mathbf1+e_a .
$$
The $a$ row gives $F_{ah}=1$. By symmetry and (9), $F_{hh}=2$. The $h$ row now gives $4+(n-4)=1$, impossible. This proves part 1 subject to (9).

## 5. The diagonal of the inverse

Here it matters that $E$ is the Euler covector of a **specific** ordinary planar book. The proof of (9) uses the marking of the capped pages.

In this computation take $B$ in its original sign, since changing $M,F$ simultaneously to $-M,-F$ leaves (9) equivalent. Cap exactly the rims in $R$, extending the planar return map by disks. Call the resulting exterior $Z$. Restore the old meridians outside $R$ to get a closed manifold $Y$. It is an integral homology sphere because its presentation on the $R$ meridians is $A_R$, with determinant a unit. The outside weights are all one, so the resulting book is ordinary. In the exterior the original $R$ rim relations express the $R$ meridians in terms of the remaining ones by $-A_R^{-1}A_{RO}$. The remaining negative oriented rims have coefficient matrix precisely $B$ in this meridian basis.

We check the relative Euler covector after capping. For any integral outside column $w$, the character on $Z$ with meridian values $w$ restricts on the original exterior to
$$
z_O=w,\qquad z_R=-A_R^{-1}A_{RO}w .
$$
On a cap tube at $i\in R$ the bundle angle runs once along its new core. The value of this character on that core is $z_i/m_i$, an integer, since $\mu_i$ has degree $m_i$ there. Represent the character on the tubes by these multiples of the angle. For a large integer $N$, add its differential to $N$ times the differential of the capped angle. The sum is nonsingular, also on the interfaces, and on drilling the cap tubes its total fibre loses $N+z_i/m_i$ disks at $i$. The fibre plane bundles with tangent rim sections on both exteriors are homotopic to the unperturbed ones, by scaling the perturbation to zero. Thus subtracting the terms proportional to $N$ from the negative Euler characteristics gives
$$
L_Z(w)=Lz-u_R z_R=Ew. \tag{10}
$$
This compares the entire fibres, allowing disconnected fibres for the perturbed angles.

For clarity, we give the ordinary planar computation used here. It is also the [meridian formula in the zero framing note, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/9349f0de283a7089a3f6f05646ff20ab4958eee0/research/zero-page-framings-and-the-inverse-linking-matrix.md). Use $\beta$ in the pair $a\beta$ as the outer boundary label. For $i\ne\beta$ let $v_i$ be the counterclockwise inner hole circles, the negatives of the oriented rims. In the exterior
$$
v=M(\mu-\mathbf1\mu_\beta),\qquad
\mu_i=\mu_\beta+\sum_{j\ne\beta} F_{ij}v_j ,
$$
where $\mu$ on the right of the first identity lists only inner meridians. Extend the return map over the inner disks and isotope the extended disk map to the identity relative to the outer boundary. In this trivialized disk bundle the page tangent at an inner boundary turns once around $v_i$, and $F_{ii}$ times along $\mu_i$. Indeed the latter turn is the winding of a marked rim point about the moving center of its own disk. Shrinking the radial displacement to the derivative at the center and moving the derivative of the tangent there gives the same winding, since the two input vectors are related by a constant rotation. That winding character evaluates as one on $v_i$ and zero on the other $v_j$ and on $\mu_\beta$. The outer tangent turns once along its oriented rim and zero times along $\mu_\beta$.

For a character $\alpha$ the oriented boundary of its dual on an inner torus is $-\alpha(\mu_i)v_i+\alpha(v_i)\mu_i$. Pairing the negative Euler class by these turns, the inner meridian coordinates of the Euler row are therefore
$$
(E_i)_{i\ne\beta}^{\,T}=\mathbf1-M\operatorname{diag}(F)
$$
where the left side denotes a column. In the current case $1-E_a=2$ and all other $1-E_i$ vanish. Multiplying by $F$ proves (9). No assertion that the surviving cores still bound disks was used.

## 6. Counting and independent arithmetic checks

A refinement of (1) uses the actual number $q$ of nonunit weights. For a fixed $r$-set with $w$ nonunit weights, let $D(r,w)$ be the following lower bound for the number of nonlocal $s$-sets containing it. Start at $r=s-2$ with the largest applicable bound in parts 1 and 2, using $q-w$ nonunits outside. For smaller $r$, put $t=q-w$ and take
$$
D(r,w)=\left\lceil
\frac{tD(r+1,w+1)+(b-r-t)D(r+1,w)}{s-r}
\right\rceil .
$$
Skip terms with coefficient zero. Summing the bounds over choices of the next label counts each nonlocal extension exactly $s-r$ times before taking the lower bound. In particular $D(0,0)$ is a bound on the total.

For instance, $G=4$ and $b=14$ give $s=9$. Of the 2,002 sets, at least 229 are nonlocal if $q=0$, at least 387 if $q=5$, and at least 400 if $q=10$. These are conditional bounds.

[check_nonlocal_extensions.py](check_nonlocal_extensions.py) computes the recurrence. Its default checks cover the small sign blocks in §3 and compare the recurrence with (1) using the weakest bottom bound for each of 2,574 parameter choices. There are 1,561 strict improvements. The script also checks the last case of §4 by a separate calculation of the two inverse columns and diagonal from minors. In the $I$ block the row sums must be zero at $h$ and $-2$ elsewhere. Fix $h$ and its positive neighbors up to permutation and enumerate all labeled graphs on the remaining vertices of the required degrees, using positive entries as edges. For $n=5$ and $9$ there are respectively 1 and 6,057 such matrices. All satisfy the two-column consequence of (8) and none satisfies (9). No finite enumeration is needed for Theorem 1.

[NonlocalExtensions.lean](NonlocalExtensions.lean) with Lean 4.19.0 and Std checks ten elementary implications, including the last two rows after elimination and the integer rounding step. The geometric inputs and the matrix arguments are ordinary proofs.

~~~sh
lean research/NonlocalExtensions.lean
python3 research/check_nonlocal_extensions.py
python3 research/check_nonlocal_extensions.py --bound 4 14 5
~~~
