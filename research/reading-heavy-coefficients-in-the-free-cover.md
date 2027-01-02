# Reading heavy coefficients in the free cover

In the [lifting theorem, §5](lifting-sections-in-the-free-cover.md) start with a saturated local set, after the page caps. Pick one inverse section $J_i$ as anchor and other sections $J_j$ indexed by a nonempty set $A$. Assume
$$
                              \operatorname{lk}(J_i,J_j)=0\quad(j\in A).
$$
There is no unlink hypothesis on the combined link. We give an exact Laurent polynomial test for the heavy cores. In particular the vanishing test needs only braids with **at most one heavy strand at a time**, together with all the marked and unit strands.

## 1. Which module is computed

Use the meridian of $J_i$ to map the group of its exterior onto $\mathbb Z=\langle t\rangle$. Put $\Lambda=\mathbb Z[t,t^{-1}]$. Drill the $J_j$ as well, extending the character by zero on their meridians. Write $E$ for the drilled exterior and $\epsilon$ for the character in additive notation. Then
$$
                   H_1(E_\infty;\mathbb Z)=\bigoplus_{j\in A}\Lambda e_j \tag{1}
$$
for this cyclic cover. The generators are chosen meridians of the lifts.

Indeed the exterior of just the anchor is $Q\#(S^1\times D^2)$, since the anchor is a local unknot. Its cyclic cover has zero first homology, by the lifted solid torus with punctured homology spheres attached. Each lift of an additional section is closed by zero winding and is nullhomologous. The exact sequence for drilling them gives (1). The relative second homology is the direct sum of copies of $\mathbb Z$ on the transverse disks. The map from absolute second homology into this sum is zero since it pairs with the nullhomologous lifted curves. All chains are compact and the lift family is locally finite. The same proof works after the longitude filling of the anchor, the sphere-product setting of the lifting theorem. The inclusion induces the isomorphism on these two modules given by the identical meridians.

For a closed lifted loop its coefficient at $t^a e_j$ is its linking number with $t^a J_j^*$ for the corresponding choice of section lift. This follows by cutting a bounding chain at the drilled curves. In particular each retained heavy core $K$ satisfies
$$
                          \epsilon(K)=0,\qquad [K^*]=0\text{ in (1)}.   \tag{2}
$$
The first assertion is the [single linking test](https://github.com/Euricotalavan/atg-geometric-analysis/blob/0cd74ec29b62740ce0ae69b1d6deeedb27751940/research/old-linking-numbers-at-a-saturated-local-capping.md) and the second uses the lifting theorem. Changing a based path only shifts the exponents for a loop of degree zero.

There is a unique crossed homomorphism $d:\pi_1(E)\to\Lambda^A$ with
$$
              d(ab)=d(a)+t^{\epsilon(a)}d(b),\qquad
              d(x_i)=0,\qquad d(x_j)=e_j\quad(j\in A),
$$
where $x_i,x_j$ are fixed based meridians. To construct it, write a word as $w x_i^n$ with $\epsilon(w)=0$, and take the class of $w$ in (1). Conjugation by $x_i$ acts by $t$. Use the based meridians to name the lifts in (1). Uniqueness follows from this module basis. For loops of degree zero this is exactly the coefficient calculation above.

## 2. Computing without joint heavy motion

Use the [marked braid conventions](https://github.com/Euricotalavan/atg-geometric-analysis/blob/64d112936b10388e6084f3a5048c02c0f8ec6db3/research/free-words-from-braids-with-at-most-one-heavy-strand.md) with a retained unit as the disk axis. The anchor and $A$ are marked strands with page meridians $x_i,x_j$. Denote the unmarked units by $U$, the unmarked heavies by $H$. For $b\in U\cup H$ let
$$
                    f_b=x_b^{a_b}W_b^{m_b}
$$
be the filling word with $W_b$ the zero longitude in the braid sphere. For $b\in H$ orient its filling core using a complementary slope with determinant one after $(a_b,m_b)$. Then $x_b$ represents the power $-m_b$ of the oriented core.

Let $w_b$ be the trace of $W_b$ after deleting all heavy meridian letters. Take the rows
$$
                x_b^{a_b}w_b\quad(b\in U),\qquad w_b\quad(b\in H).     \tag{3}
$$
They are obtained by the strand deletions in the cited braid result. **No free quotient on all the marked sections is needed.** The extra section winding hypothesis is required independently when the input contains only traces.

First assign exponents $\epsilon(x_i)=1$, $\epsilon(x_j)=0$ for $j\in A$, and solve for the unit exponents making (3) of total degree zero. Failure means some heavy has nonzero winding. Conversely a solution extends by zero on the heavy meridians to the full filling rows $f_b$. It is then the actual exponent assignment by uniqueness. Indeed the square exponent matrix of the $f_b$ on $U\cup H$ is unimodular, since filling all the marked meridians as well gives the homology sphere. When the heavy cores have zero winding, their two peripheral directions each have zero winding, so the actual exponents solve (3).

If this passes, take the crossed derivative of the rows (3) and require it to vanish. For a positive letter $x$ after cumulative exponent $p$ use $t^p d(x)$, and for its inverse use $-t^{p-\epsilon(x)}d(x)$. The columns to solve for are $d(x_b)$ on $U$, with the marked entries fixed as in §1. This is a rectangular linear system over $\mathbb Q(t)$.

**Claim.** Consistency is equivalent to the second part of (2) for all heavy cores simultaneously.

If all heavy coefficients vanish, their peripheral words have zero derivatives. Thus the actual $d$ solves the system. Conversely set all heavy meridian derivatives equal to zero. Together with their zero exponents this means the deletion operation leaves the derivative unchanged. A solution of the reduced equations therefore solves the derivatives of the full $f_b$. The full derivative matrix on all unmarked columns is invertible over $\mathbb Q(t)$, since its value at one is the unimodular exponent matrix. The solution must agree with the actual crossed homomorphism, which exists by (1). In particular
$$
                         d(K_b)=-d(x_b)/m_b=0 \qquad (b\in H).
$$
The comparison explains why the reduced test can omit the commutator rows. It also implies that for genuine data any successful reduced solution is integral Laurent. The rectangular matrix at one admits an integral left inverse, by the [unit-column argument, §3](https://github.com/Euricotalavan/atg-geometric-analysis/blob/64d112936b10388e6084f3a5048c02c0f8ec6db3/research/free-words-from-braids-with-at-most-one-heavy-strand.md). A square nonsingular row selection at one is enough for solving over the rational function field. Test the unused rows separately.

## 3. A test with no free quotient on the marked pair

The following example is in the **known sphere**, outside the sharp genus hypothesis. It explains the difference from the free word test that requires an unlink or a full free quotient.

Use Python 3.10 or later with SymPy. The [checker](check_covering_linkings.py) reads JSON on standard input. Number the strands from one and compose the signed Artin letters on the right. Give the anchor index, the list of additional section indices, and the slope pairs on exactly the unmarked strands. The marked slopes are the page meridians. The full input computes the core polynomials and separately checks the deletion test.

~~~sh
python3 research/check_covering_linkings.py <<'INPUT'
{"strands":5, "anchor":1, "sections":[2],
 "braid":[3,4,1,1,2,3,3,2,-1,-1,-2,-3,-3,-2,-4,-3,1,1,2,2,-1,-1,-2,-2],
 "slopes":{"3":[1,1], "4":[1,2], "5":[-1,2]}}
INPUT
~~~

The first sixteen letters move the last two strands as parallel copies with zero mutual linking, by the [doubled braid construction](https://github.com/Euricotalavan/atg-geometric-analysis/blob/64d112936b10388e6084f3a5048c02c0f8ec6db3/research/marked-braid-calculations-for-the-free-word-test.md) conjugated past the third strand. The final eight letters are the commutator of two positive two-strand full twists on strands $1,2,3$. The last two surgeries cancel by the annulus rotation in the doubled braid construction. On forgetting these two strands the remaining pure three-strand braid has trivial subbraid on every pair. Filling strand $3$ by its numerator-one surgery thus gives the known sphere, and each marked knot individually remains unknotted. All initial pairwise linkings vanish. In particular the marked linking remains zero and the marked zero longitudes remain preferred.

For a direct group check the words $W_4,W_5$ agree. The two filling rows imply $x_5=x_4^{-1}$. After this substitution the relevant longitudes freely reduce to
$$
 \begin{aligned}
             W_2&=x_3^{-1}x_1^{-1}x_3x_1,\\
             W_3&=x_3^{-1}x_1^{-1}x_3x_1 x_2^{-1}
                     x_1^{-1}x_3^{-1}x_1 x_3 x_1 x_2 x_1^{-1},\\
         W_4=W_5&=x_3^{-1}x_2^{-1}x_1x_2x_1^{-1}x_3.
 \end{aligned}
$$
Only $x_1$ has nonzero exponent under $\epsilon$. The derivative of $x_3W_3$ is $d(x_3)+t-1$, so $d(x_3)=1-t$. Thus
$$
               d(W_2)=t^{-1}-2+t,\qquad d(K_4)=t-1,\qquad d(K_5)=1-t .
$$
The first value rules out a marked unlink, since its preferred longitude would be trivial. It also rules out a rank-two free quotient here. In fact any such quotient of this two-component exterior induces an isomorphism on abelianizations. The second marked meridian would have nonzero abelianization, and its commuting preferred longitude would have zero abelianization. Hence the latter would die by cyclic centralizers in the free group. But on the kernels of the anchor characters the quotient induces a surjective $\Lambda$-module map between free modules of rank one. For the source this is (1), and for the target take the cyclic cover of a two-petal rose after a Nielsen basis change. Such a map is injective, contradicting the displayed $d(W_2)$.

For the deletion test one can supply the signed unit numerators and the unmarked traces instead. Labels outside the marked set and unit table are heavy.

~~~sh
python3 research/check_covering_linkings.py <<'INPUT'
{"strands":5, "anchor":1, "sections":[2], "units":{"3":1},
 "traces":{"3":[-3,-1,3,1,-2,-1,-3,1,3,1,2,-1],
           "4":[-3,-2,1,2,-1,3], "5":[-3,-2,1,2,-1,3]}}
INPUT
~~~

The two heavy rows each have derivative $t-1$ independently of the unknown $d(x_3)$. The checker returns this obstruction, although both ordinary heavy linking tests vanish. The coefficient output of the full test uses the chosen orientations and basings. Other lifts and orientations can multiply the entries by signed powers of $t$.

Run `python3 research/check_covering_linkings.py --test` for consistency checks. In the output, a row combination annihilates the unknown columns and leaves the indicated nonzero residual in the stated section column or the winding column. A zero test asserts just (2) for the supplied data. The method does not certify realization or sharp genus.
