# Basis counts for local extensions of a principal block

Let $Q$ be a closed oriented integral homology sphere of Heegaard genus $G\ge2$. A link exterior fibers with a connected planar page and one rim per torus. Orient the $b$ labels for positive meridian weights $m_i$. Use the linking numbers $z_{ij}$, with zero diagonal, and the page matrix
$$
           c_i=\sum_j m_j z_{ij},\qquad
           A=\operatorname{diag}(c)-\operatorname{diag}(m)Z.
$$
Write $s=b-G-1>0$. A set of size $s$ whose sublink is contained in one ball has unimodular principal matrix by [the old linking theorem, §1](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md). No individual disk assumption is required.

Fix a set $R$ of size $s-r$, $1\le r\le s$. There are $p=G+1+r$ remaining labels. Work over a prime field $\mathbb F_q$, and write $h$ for the nullity of $A[R,R]$ there.

**Test.** If $h>r$, no $r$-label extension of $R$ can be local. In either of the cases
$$
                    h=r,\qquad\text{or}\qquad q=2,\ h=r-1,
$$
one can assign a vector in $\mathbb F_q^r$ to each remaining label so that an extension has nonsingular principal block modulo $q$ **exactly** when its $r$ vectors form a basis. In particular every local extension must use a basis. The number of local extensions is at most
$$
      \frac{n^r}{r!}\prod_{j=0}^{r-1}\frac{q^r-q^j}{q^r-1},             \tag{1}
$$
where $n\le p$ is the number of nonzero vectors, counting the labels separately.

In particular if $r=2$ and the fixed determinant is even, the local pairs have a proper three-coloring. A zero vector cannot occur in a local pair. See [the pair bounds](nonlocal-pairs-above-a-nonunit-principal-determinant.md) for the extra geometric restrictions.

## 1. A symmetric matrix with the same principal tests

Whenever $m_i=0$ in the field, its row has only the diagonal entry $c_i\ne0$ by primitivity of the rim slope. Make all off-diagonal entries in the corresponding **column** zero too. For every principal submatrix containing the label, expansion along its row shows that this preserves the determinant. Replace those diagonal entries by ones and divide all remaining rows by their nonzero $m_i$. This preserves all principal nonsingularity tests. It also preserves each principal nullity, since we have merely separated the invertible diagonal block of the zero-weight rows and rescaled by units. Now the matrix is symmetric.

On the coordinates of $R$ split off a nonsingular restriction complementary to the radical, with no change of the outside coordinates. Eliminate that restriction by a Schur complement. For any $r$ outside labels $D$ the residual matrix is
$$
                      \begin{pmatrix}
                         0_{h\times h} & V_D\\
                         V_D^t & B[D,D]
                      \end{pmatrix},                                   \tag{2}
$$
where $V_D$ takes the corresponding columns of one $h$ by $p$ matrix $V$ and $B$ is one symmetric $p$ by $p$ matrix. All eliminations used the fixed block alone.

If $h>r$ the matrix is singular. For $h=r$ the columns of $V$ are precisely the vectors of the test. If $q=2$, $h=r-1$, append the row of diagonal entries of $B$ to $V$. To check this, full row rank of $V_D$ is necessary on both sides of the proposed equivalence. At full row rank let $x$ generate its kernel. A vector $(y,z)$ in the kernel of (2) satisfies $V_D z=0$ and $V_D^t y=-B[D,D]z$. The only nonzero possibility has $z=x$. It occurs precisely if $x^t B[D,D]x=0$, since the image of $V_D^t$ is the annihilator of $x$. In the binary field this quadratic evaluation is the dot product of the added row with $x$. This proves the test.

## 2. Counting bases with arbitrary multiplicities

Discard the zero vectors and group the others by their projective points. There are $N_r=(q^r-1)/(q-1)$ possible points. Write $x_i$ for the proportions of the $n$ labels at these points, allowing unoccupied points, so $\sum_i x_i=1$, assuming $n>0$. Draw $r$ labels with replacement and count ordered bases. In dimension one the probability of a basis is one.

For $r\ge2$ condition on the first projective point $i$. All later choices have to avoid it and form a basis in the quotient by that line. This gives a probability bound of
$$
                   P_{r-1}\sum_i x_i(1-x_i)^{r-1},
$$
where $P_{r-1}$ is the product in (1) in dimension $r-1$, by induction. This bound allows the merging of projective points in the quotient and arbitrary new multiplicities. The sum is at most $(1-1/N_r)^{r-1}$. Indeed the tangent to $f(x)=x(1-x)^{r-1}$ at $1/N_r$ is an upper bound on $[0,1]$. On $[0,1/r]$ this follows by concavity. Thereafter $f$ is nonincreasing and the tangent has nonnegative slope. Summing the tangent inequalities gives the claim.

Multiplying by $P_{r-1}$ gives the product for dimension $r$, since $1-1/N_r=q(q^{r-1}-1)/(q^r-1)$. Every successful ordered sample has distinct labels, so multiplying by $n^r/r!$ proves (1). If $n=0$, no basis is available.

For binary pairs there are only three projective points and distinct nonzero columns suffice. Hence the bound is $\lfloor n^2/3\rfloor$ after integer rounding. If the fixed nullity is larger than two all pairs are excluded instead.

## 3. Reproducible checks

The [Python tool](check_extension_bases.py) accepts a JSON object on standard input with positive integer weights, a symmetric integer linking matrix with zero diagonal, the fixed zero-based indices, the prime and the number of labels to add. It reports the nullity and vectors in the original order outside the fixed set, or indicates that the criterion does not apply. It does not decide geometry.

For example, from the repository root, this purely algebraic tree example gives two copies of each nonzero binary vector and the bound twelve. No source of the specified genus is assumed for this test input.

~~~sh
python3 research/check_extension_bases.py <<'INPUT'
{
  "weights": [1,1,1,1,1,1,1],
  "linking": [
    [0,1,1,1,1,0,0],
    [1,0,0,0,0,1,0],
    [1,0,0,0,0,0,1],
    [1,0,0,0,0,0,0],
    [1,0,0,0,0,0,0],
    [0,1,0,0,0,0,0],
    [0,0,1,0,0,0,0]
  ],
  "fixed": [0], "q": 2, "r": 2
}
INPUT
python3 research/check_extension_bases.py --test
~~~

The tests compare direct row elimination with the vector test for 39,226 residual blocks, exhausting both binary cases through $r=3$ and the ternary case $h=r$ through $r=2$. A separate deterministic sample exercises the initial reduction and counting bound, with 4,525 principal minors on 784 input matrices in the applicable ranges.
