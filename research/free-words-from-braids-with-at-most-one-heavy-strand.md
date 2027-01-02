# Free words from braids with at most one heavy strand

We give an exact test for the free group obstruction in [the exterior genus note, §4](exterior-genus-and-unlinks-at-the-local-bound.md). The input can discard all simultaneous motion of two or more heavy strands. The test can detect a commutator even when every linking number in question vanishes.

## 1. The marked braid

Start with a pure planar bundle, with one rim per torus, and primitive filling slopes. Select a torus $y$ of meridian degree one. Cap the other page rims by disks and fill $y$ at its given meridian. This is the ordinary disk book of $S^3$. Indeed the disk bundle is a solid torus and the last meridian has distance one from the disk slope. Trivialize it with this meridian as the time direction on the outer boundary. The inverse cores of the page caps give an ordered pure braid $\beta$ on $n$ strands.

Orient each strand by time. On its torus write $x_j$ for the positive braid meridian and $\lambda_j$ for the oriented zero longitude in this $S^3$. The old filling slopes are
$$
                   \mu_j=x_j^{a_j}\lambda_j^{m_j},
                   \qquad \gcd(a_j,m_j)=1,\quad m_j\ge0 .
$$
Here $m_j$ is the meridian degree. Assume the complete filling at these slopes is an integral homology sphere.

Mark a nonempty set $I$ of $k$ strands and fill only the unmarked ones, retaining the actual filling at $y$. Let $\Gamma$ be the fundamental group of the resulting exterior. All unmarked degrees are positive. Write $U$ for the unmarked unit strands and $H$ for the unmarked heavy strands, of degrees $1$ and $>1$ respectively. The axis $y$ is outside these lists.

Suppose
$$
                           q:\Gamma\twoheadrightarrow F_k              \tag{1}
$$
exists and the images of $x_i$, $i\in I$, are an integral basis on abelianizations. In the main application $I$ comprises inverse sections, so the filling used at $I$ for the homology sphere is the page cap itself, $(a_i,m_i)=(1,0)$. In that case the basis condition is automatic. The [exterior genus note](exterior-genus-and-unlinks-at-the-local-bound.md) gives conditions for (1) and explains the application to original cores as well.

Use standard disk basings for the braid meridians. Write $W_j$ for the word of its zero longitude. We use the Artin convention
$$
          \beta_*(x_j)=W_j x_j W_j^{-1},\qquad
                  \operatorname{exp}_{x_j} W_j=0.
$$
In particular $\sigma_i$ acts by $(x_i,x_{i+1})\mapsto(x_i x_{i+1} x_i^{-1},x_i)$. This fixes the sign so the two-strand positive full twist gives linking $+1$. The conjugator follows the strand from its disk basing through the braid and back along the basing, with the self exponent removed by a power on the right. This is the zero framing. Killing the axis meridian kills the time generator, giving the usual closed braid presentation with relations $[x_j,W_j]=1$. Add the rows $x_j^{a_j}W_j^{m_j}=1$ at all unmarked strands to obtain $\Gamma$.

Erase from each $W_j$ all letters with labels in $H$ and freely reduce. Write the result as $w_j$. For $j\in U$ this is computed on the subbraid on $I\cup U$. For $j\in H$ take the subbraid on $I\cup U\cup\{j\}$ and then erase the $j$ letters in its longitude. These are literal deletions of strands with the other basings transported. Algebraically the Artin action descends on filling the deleted punctures. The normalized conjugator for each remaining strand is unique because the centralizer of its meridian in the disk free group is the cyclic group it generates.

## 2. Statement

In a free group on $k$ named letters $t_i$ consider unknown words $X_j$ for $j\in I\cup U$. Require $X_i$ to have exponent vector that of $t_i$ for $i\in I$. The system to solve is
$$
 \begin{aligned}
        X_j^{a_j}w_j(X)&=1 &&(j\in U),\\
                     w_j(X)&=1 &&(j\in H).
 \end{aligned}                                                         \tag{2}
$$
The $X_i$ need not equal $t_i$. In particular the choice of based paths for the different punctures is respected.

**Theorem.** Under the hypotheses of §1 the following are equivalent.

1. The images under $q$ of the actual filling cores at every $h\in H$ are trivial.
2. There is a word solution of (2).
3. With $X_i$ fixed formally at $1+T_i$ for $i\in I$, (2) is solvable to every degree by series of constant term one over the integers in the noncommuting $T_i$.

The answer is independent of the choice of (1). A failed finite degree gives a certificate that at least one heavy image is nontrivial. Conversely enumeration of finite words will eventually find a certificate whenever they all vanish. Thus alternating the two searches decides the question under the hypotheses. The decision uses the unit coefficients $a_j$ and the traces $w_j$ alone, once the hypotheses are supplied. No upper bound on search time is claimed.

In particular take a saturated local set and a collection of its inverse sections giving (1) as in [§§2 and 4 of the exterior genus note](exterior-genus-and-unlinks-at-the-local-bound.md). Forget the other sections. Use a retained unit as $y$, which exists by [the old linking theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md). The page of §1 is the retained page punctured at the chosen sections. Now the first condition is mandatory by [the short rectangle theorem](https://github.com/Euricotalavan/atg-geometric-analysis/blob/3049e9a4a8ddec9b36badece55bbc1eb7d8c10c6/research/short-rectangles-and-a-linear-genus-saving-in-finite-covers.md). Hence one failed degree excludes this configuration.

## 3. The integral linear system

Let $R=U\sqcup H$. Use the full rows $f_j=x_j^{a_j}W_j^{m_j}$ for $j\in R$. Let $D$ consist of their exponent sums in the columns $R$. Then
$$
                                   |\det D|=1 .                        \tag{3}
$$
Indeed the rows on $R$ alone present the abelianization of $\Gamma$ in all $n$ meridians, since the other relations are commutators. This group is freely generated by the $k$ actual meridians of the marked link in the complete homology sphere. The basis assumption in §1 shows that killing the $x_i$ for $i\in I$ also kills this abelianization. The remaining square matrix is $D$.

Let $L$ be the exponent matrix of (2) on the columns $U$. In the unit rows it has the diagonal $a_j$ and the pairwise linkings off the diagonal. In a heavy row it has the linking numbers to $U$. The columns of $D$ on $U$ are precisely
$$
                            D[:,U]=\operatorname{diag}(m_R)L .
$$
Thus $L$ has an integral left inverse, by taking the $U$ rows of $D^{-1}$ and multiplying on the right by the displayed diagonal. In particular an invertible square block of unit rows alone is unnecessary.

At a given degree $l\ge1$, suppose all lower degrees have been solved and tentatively set the new terms of the unknowns equal to zero. For each monomial of length $l$ let $v$ be its column of residual coefficients. The corrections $z$ on the unknowns must solve
$$
                                  L z=-v.                              \tag{4}
$$
Indeed every other factor has constant term one, and changing the term of an inverse has the opposite sign in this degree. Terms with two new contributions are of higher degree. Solve (4) by integer row operations taking $L$ to an identity above zero rows. Failure is certified by a row $c$ with $cL=0$ and $cv\ne0$. Success gives unique corrections. The same argument for the full $f_j$, with $D$ instead of $L$ and all unmarked unknowns, always gives a unique series solution of those full filling rows alone.

## 4. Why the linear systems detect words

Normalize the target basis of $q$ so $q(x_i)$ has the exponent vector of $t_i$ for $i\in I$. This is possible because integer basis changes lift to Nielsen transformations. If all the heavy cores die, both peripheral directions die on each of their tori. Evaluating the unmarked filling rows and the heavy longitudes now gives a solution of (2).

Use the Magnus expansion $t_i\mapsto 1+T_i$, $t_i^{-1}\mapsto 1-T_i+T_i^2-\cdots$. For completeness this detects every nonidentity reduced word. Group it into maximal powers of single letters, with adjacent indices distinct. The coefficient of the monomial made by taking one variable from each successive power is the product of those nonzero signed exponents. Omitting any power could not give that many runs of different variables.

In the series of any normalized word tuple the marked entries have the form $1+T_i+$ terms of degree at least two. Substitution sending $T_i$ to the corresponding marked entry minus one is invertible. At each successive degree its linear part is the identity, so one can solve recursively for the inverse substitution over the integers. Apply that inverse to all the series to normalize the marked entries exactly to $1+T_i$. This gives condition 3 from condition 2.

Conversely take the series solving (2). Uniqueness in (4) ensures compatibility through successive degrees. Adjoin $X_h=1$ for every $h\in H$. This now solves the full filling rows $f_j$, since both factors are trivial at a heavy strand. Compare with the Magnus expansions of the actual $q(x_j)$ for **all** strands after the same normalization of their marked entries. These too solve the full filling rows. By (3) and degree-by-degree uniqueness they must agree, so $q(x_h)=1$ by injectivity of the substitution and the expansion. In the filled solid torus $x_h$ is a power of the core with absolute exponent $m_h>1$, and the free group is torsion free. Thus the actual heavy core dies.

This argument explains why (2) can omit even the meridian commutators. The actual homomorphism (1), known to exist, supplies a full tuple for the uniqueness comparison. Without that promise a solution of (2) does not certify the existence of (1).

## 5. Just one retained unit, used as the axis

Suppose $U$ is empty. Under the same promises the test reduces to
$$
                                w_h=1\ \text{in }F_I\quad(h\in H),    \tag{5}
$$
where the variables are now the actual free letters of $I$. Indeed a word solution of (2) substitutes a tuple with identity exponent matrix, and §4 shows that this substitution is injective. Conversely (5) supplies the identity tuple.

Furthermore, when (5) holds, **the braid on $I$ and each braid on $I\cup\{h\}$ are trivial**. In the actual free image all unmarked meridians die. The marked letters give an injective substitution by the same argument. So the remaining commutator relations give $[x_i,w_i]=1$ in $F_I$, for $i\in I$. Since the self exponents vanish, $w_i=1$. The braid on $I$ acts trivially on the disk free group, hence is trivial by faithfulness of the Artin action.

For the extra strand use the configuration space fibration forgetting it. When the braid on $I$ is trivial the remaining motion is represented by a loop of the extra point with all points of $I$ fixed. Its word in the punctured disk, up to basing, is $w_h$. Indeed the closed trivial braid on $I$ has exterior group freely generated by the disk meridians, and filling the axis kills precisely the time direction of the product. The longitude with the extra meridian erased reads this loop. Condition (5) contracts it. Conversely a trivial braid on $I\cup\{h\}$ gives the empty trace.

Thus in this range a single nontrivial such subbraid rules out saturation with the asserted free image. A nontrivial full braid alone is insufficient, since joint motions involving two heavy strands are erased.

See the [calculations and the separate test for the exterior group](marked-braid-calculations-for-the-free-word-test.md) and the [standard library script](check_heavy_words.py).
