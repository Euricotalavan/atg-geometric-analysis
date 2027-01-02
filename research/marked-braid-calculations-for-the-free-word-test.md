# Marked braid calculations for the free word test

Use the conventions of [the one-heavy-strand theorem](free-words-from-braids-with-at-most-one-heavy-strand.md). This note distinguishes two questions for the exterior group $\Gamma$ of the marked strands, after filling the unmarked strands and the axis. The [Python tool](check_heavy_words.py) implements both with integer coefficients.

* The default test asks whether **all heavy core images vanish** in a given full-rank free quotient. It requires the existence and basis promises of that theorem.
* The full test asks whether **there is a full-rank free quotient**. Under a generator bound it decides the unlink question itself. The marked meridians for its normalization can be arbitrary actual filling slopes, including page meridians.

The word equations are for the marked topological data. No calculation infers an ambient homology sphere or a generator bound by recognizing a closed manifold.

## 1. The full test

Use the closed braid words $W_i$ and slopes $f_i=x_i^{a_i}W_i^{m_i}$ on all $n$ strands. Assume the complete filling gives an integral homology sphere. Put $k=|I|>0$. In addition to the $n$ unknowns $x_i$ use $k$ parameters $p_i$, $i\in I$. Take the rows
$$
 \begin{aligned}
              f_i p_i^{-1}&=1 && (i\in I),\\
                      f_i&=1 && (i\notin I),\\
                [x_i,W_i]&=1 && (1\le i\le n).
 \end{aligned}                                                         \tag{1}
$$
In the word search each $p_i$ is a word in $F_k$ with its own standard exponent vector. In the series search fix $p_i=1+T_i$. The first $n$ rows have unimodular exponent matrix on the $x_i$ by the homology sphere hypothesis. The commutator rows do not change this column primitivity. Thus one solves all rows as in [§3 of the theorem](free-words-from-braids-with-at-most-one-heavy-strand.md).

A word solution is equivalent to an epimorphism of $\Gamma$ onto a free group of rank $k$. In fact an epimorphism can be normalized on the $p_i$, which represent a homology basis of $\Gamma$. Conversely a solution has image a free subgroup of rank at least $k$ by the parameter exponents. Its rank is at most $k$, since the abelianization of $\Gamma$ has rank $k$ and maps onto the abelianization of the image.

Every solution passes the series test in all degrees, by the invertible substitution of [§4 of the theorem](free-words-from-braids-with-at-most-one-heavy-strand.md). For the converse assume a bound of **at most $k$ generators** for $\Gamma$. A compatible series solution through all degrees gives a homomorphism of $\Gamma$ into the multiplicative group of series with constant term one, with linear terms spanning $\mathbb Z^k$. Take any generating $k$-tuple. Its series have unimodular linear part, so substitution of these series for the Magnus generators is invertible, by first undoing the integral linear change of variables and then inverting degree by degree. No nontrivial reduced word of the tuple can therefore vanish. The group is free and supplies a word solution of (1). This proves termination of the two alternating searches under the generator bound.

For a link exterior in a simply connected source this decides the actual unlink question under that bound by the [loop theorem argument](exterior-genus-and-unlinks-at-the-local-bound.md). The bound is automatic for inverse sublinks at saturation. For an arbitrary original link it can sometimes be read directly from the presentation. The code eliminates a generator whenever it occurs just once, counting both signs together, in one actual relator. It uses the commutators and the **unmarked** filling relators, omitting the marked slope rows. Each operation solves for that generator and substitutes into the other relations. The remaining generator count is an upper bound. Failure of this particular elimination to reach $k$ is inconclusive.

There is also a test for **nonlocality** without a generator bound as input. For a set of $s=b-G-1$ original labels in the simply connected source of the exterior genus note, suppose a full word solution is supplied. If the set were local, (1) of that note with $T=\varnothing$ would give the generator bound. Thus the set would be an unlink and the page caps in it would be unimodular. The $x_i$ would be a meridional basis on abelianizations in the inverse description, so the default test would have to pass at every degree. A finite obstruction in the default test therefore excludes locality in this situation. A negative full test alone can still allow a nonsplit local link.

## 2. An actual doubled braid

Use four strands with the first two marked and $y$ as axis. In signed Artin letters put
$$
              \beta=(1,1,2,3,3,2,-1,-1,-2,-3,-3,-2).
$$
This doubles the third strand of $(1,1,2,2,-1,-1,-2,-2)$ with no internal twist. Use the slopes $(1,1),(1,1),(1,2),(-1,2)$ in that order, and use the disk time direction at $y$.

This gives an example in the **known sphere**, outside the genus-saturation hypothesis. The last two components are parallel with annulus framing zero, since the doubled strands have mutual linking zero. Their fillings are opposite reciprocal surgeries with respect to this annulus. To see the cancellation, use a solid torus neighborhood with the two parallel fibers. The drilled piece is a pair of pants times a circle. The two inner meridians are changed by $+2$ and $-2$ fiber turns. A map from the pair of pants to the circle with these boundary degrees and constant outer value gives the fiber rotation realizing both changes. Thus the outer marking is unchanged. The first two components form an unlink on forgetting the last two, so their two numerator-one fillings again give the known sphere.

The group calculation also sees the actual free words. The based zero longitudes satisfy $W_3=W_4$ as words. Hence the two filling equations give $x_3=W_3^{-2}$ and $x_4=W_3^2$. On substituting $x_4=x_3^{-1}$ the first two longitudes become empty, and both last longitudes become
$$
                             P=x_2^{-1}x_1x_2x_1^{-1}.
$$
The commutators then impose no further relations and $\Gamma=F(x_1,x_2)$. In particular the heavy cores have nontrivial free images with zero abelianizations.

Run the following from the repository root. This gives the obstruction of degree two with monomial $(1,2)$, raw coefficient column $(1,1)$ and value one. It also illustrates why accepting all linking tests would be insufficient.

~~~sh
python3 research/check_heavy_words.py --degree 2 <<'INPUT'
{"strands":4, "marked":[1,2], "units":{},
 "braid":[1,1,2,3,3,2,-1,-1,-2,-3,-3,-2]}
INPUT
~~~

For comparison, verify the full solution using parameters $5,6$ and the two opposite powers of $P$.

~~~sh
python3 research/check_heavy_words.py --full <<'INPUT'
{"strands":4, "marked":[1,2],
 "braid":[1,1,2,3,3,2,-1,-1,-2,-3,-3,-2],
 "slopes":[[1,1],[1,1],[1,2],[-1,2]],
 "witness":{"1":[5], "2":[6], "3":[5,-6,-5,6,5,-6,-5,6],
            "4":[-6,5,6,-5,-6,5,6,-5], "5":[5], "6":[6]}}
INPUT
~~~

## 3. A singular unit block

Here are data to exercise the rectangular calculation. Use $I=\{1,2\}$, $U=\{3\}$, $a_3=0$ and $H=\{4,5\}$.

~~~sh
python3 research/check_heavy_words.py --degree 2 <<'INPUT'
{"strands":5, "marked":[1,2], "units":{"3":0},
 "braid":[3,1,1,2,2,-1,-1,-2,-2,-3,3,3,4,3,3,-4]}
INPUT
~~~

One can omit the braid entirely.

~~~sh
python3 research/check_heavy_words.py --degree 2 <<'INPUT'
{"strands":5, "marked":[1,2], "units":{"3":0},
 "traces":{"3":[], "4":[-2,1,2,-1,3], "5":[3]}}
INPUT
~~~

The three rows are the identity, $P x_3$ and $x_3$. The unit row alone gives no information on $X_3$. The full column is $(0,1,1)^t$, so $X_3$ has zero linear part after subtracting one. The raw degree-two column at $(1,2)$ is $(0,1,0)^t$. The row $(0,1,-1)$ kills the full column of the linear system but gives value one here. Removing the commutator motion, i.e. taking just $(3,3,4,3,3,-4)$, gives a word solution with $X_3=1$.

These are examples of the row test only. No free quotient is assumed to exist for these data. For instance, with slopes $(1,0),(1,0),(0,1),(1,2),(-1,3)$ the unmarked filling matrix is
$$
                          \begin{pmatrix}
                              0&1&1\\2&1&0\\3&0&-1
                          \end{pmatrix}.
$$
It has determinant $-1$, yet for the braid with the commutator, the full test already fails at degree four. Unimodularity does not supply the missing free quotient.

## 4. Input and termination

Run from the repository root with Python 3.10 or later. No external packages are needed.

* Number the strands from one. In the braid list use signed Artin letters, composing each successive automorphism on the right. In the default test give the unit labels with their signed numerators. Every other unmarked label is heavy. Instead of a braid one may give the unmarked traces in marked and unit letters, before prefixing the unit powers. The rows are ordered by units first and then heavy strands, each in increasing order.
* With `--full` give the pure braid and a list of all slope pairs in strand order. The output includes the parameter numbers $n+1,\ldots,n+k$ in increasing order of the marked strands. The rows use all slopes and then all commutators. The bound from literal elimination uses the original exterior presentation, independently of the row calculation.
* To verify a finite certificate supply a `witness` dictionary. It gives all unknowns **and** parameters as signed words in the parameter letters. The default parameter names are the marked labels themselves. The full test uses the new numbers above. The tool checks the parameter exponents and substitutes directly in every word equation.
* `--degree d` tests the first $d$ degrees, by default three. With `--search E` also search for word solutions. The linear equations force the exponent vector of each entry. If its sum of absolute exponents is $b$, its reduced length must be $b+2e$ with $e\ge0$. Search through total $e$ at most $E$, summed over parameters and unknowns. The default $-1$ skips the word search.
* `--decide` alternates the searches without limits. Mathematical termination assumes the promises of the selected test. The calculation can be large even on short braids. A finite output of `undecided` leaves the question open.
* `--test` runs consistency checks. These include 3,420 strand deletions comparing direct subbraid longitudes with erased words, 1,050 integral matrices with primitive columns, and all 1,457 reduced words on two generators of length at most six checked through degree five against a separate binomial expansion. It also exercises the examples and the full presentation test.
