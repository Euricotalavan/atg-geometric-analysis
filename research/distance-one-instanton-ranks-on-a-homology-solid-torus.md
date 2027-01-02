# Distance-one instanton ranks on a homology solid torus

Let $W$ be a compact connected oriented three-manifold with one torus boundary and $H_1(W;\mathbb Z)=\mathbb Z$. For a slope $\gamma$ write $p_\gamma$ for the absolute value of its class in this group. Let $K_\gamma$ be the core of the filling $W(\gamma)$ and $R_\gamma$ the complex dimension of its undecorated framed instanton homology.

**Theorem.** Suppose $\alpha,\beta$ have distance one, $p=p_\alpha$ is odd, and $p_\beta\ne0$. Write $\Delta_W$ for the Alexander polynomial of the exterior, using a primitive generator for the infinite cyclic group. Then
$$
\left\|\Delta_W(t)(1+t+\cdots+t^{p-1})\right\|_1
 \le \dim KHI(W(\alpha),K_\alpha)
 \le 2(R_\alpha+R_\beta)-1. \tag{1}
$$
If $p_\beta$ is also odd this holds with the roles interchanged. The [integral case](bounding-instanton-knot-homology-by-two-fillings.md) uses just large surgeries and also covers the longitudinal neighbor when $p=1$.

The distinction for $p>1$ is that the two straight complexes can have different homology dimensions in a given residue class. The target shift in the surgery cone compensates exactly for this difference when the two mirrors are added.

## 1. Conventions and inputs

The boundary surjects on homology by the exact sequence of the pair and duality, since $H^2(W;\mathbb Z)=0$. Choose an auxiliary meridian mapping to a generator. Its filling is an integral homology sphere with a null-homologous core, so $W$ is in the setup of [Li–Ye, §3, pp. 16–18](https://arxiv.org/abs/2107.11005v2). In that paper the surgery-dual meridian is $\widehat\mu$ and the step size is denoted by $q$. Here $\widehat\mu=\alpha$ and that step is $p$. The auxiliary meridian does not appear in (1).

We first work with irreducible $W$. Follow [Li–Ye, surgery I, §§2.2 and 3.3](https://arxiv.org/abs/2206.10077v3), including Remark 2.3 on the notation change. Orient $\mu=\alpha$ and choose a framing $\lambda$ with $\lambda\cdot\mu=1$. For a minimal genus surface $S$ bounded by the primitive homological longitude take $\partial S\cdot\mu=p>0$ and put $q=\partial S\cdot\lambda$. Choose the sign of the adjacent slope so that
$$
\beta=\lambda-m\mu,\qquad e=mp-q .
$$
Then $|e|=p_\beta\ne0$. For the mirror take $-S,\mu,-\lambda$, so $m,q,e$ all change sign and $p$ is unchanged.

The meridional grading is integral since $p$ is odd. On the graded space $C=SHI(-W,-\Gamma_\mu)$ of dimension $c$, the two straight differentials have homogeneous split arrows of jumps $\pm jp$ on page $j$. Use the paragraph after (3.13) in surgery I and [the split construction and graded mirror argument](bounding-instanton-knot-homology-by-two-fillings.md). In detail, Constructions 3.21 and 3.30 of [the earlier paper](https://arxiv.org/abs/2107.11005v2) use the direct sum in a single residue, with grading $s+kp$ in the present notation. For any given residue take a center in that residue strictly above the support, and then one strictly below. Proposition 3.33 pairs each of these tails with the reflected mirror tail by graded sutured duality. It transposes the same direction with grade reversed, with the same pairing on each graded meridional space for both signs. The two first differentials are again the collar maps of [Li–Ye, §3.1 and (3.13)](https://arxiv.org/abs/2508.03394v1) for the actual suture slope. They square to zero and their two compositions agree up to units.

Use Definitions 3.13 and 3.16 of surgery I. Write $h_s=\dim H(A(s))$ for the outgoing bend and $b^\pm_s=\dim H(B^\pm(s))$ for the two straight complexes. All three use the residue $s\bmod p$. We have
$$
\sum_{s\bmod p} b^+_s=\sum_{s\bmod p} b^-_s=R_\alpha,\qquad
\bar b^\pm_{-s}=b^\pm_s .
$$
The straight dimensions are periodic. The bends need not be periodic.

## 2. Match the two finite windows

By [surgery I, Theorem 3.18](https://arxiv.org/abs/2206.10077v3), $R_\beta$ is the homology dimension of the cone of a map from the direct sum of the bend homologies to the direct sum of the negative straight homologies. A summand at $s$ has two components. The negative projection goes to $s$, while the positive projection is followed by an isomorphism onto the target at $s+e$. In particular
$$
b^+_s=b^-_{s+e}.
$$

Choose an interval $[L,H]$ containing the grading support with both margins greater than $|e|+1$. For $s<L$ only the positive component survives, an isomorphism onto the summand at $s+e$. For $s>H$ only the negative one survives, an isomorphism at $s$. This is Remark 3.17, or follows directly from the projections. These source tails and their disjoint targets form an acyclic subcomplex of the cone. Passing to its quotient leaves source indices $[L,H]$ and target indices $[L+e,H]$. Interior arrows into the discarded targets cause no problem in the quotient.

The total dimension of cone homology is at least the difference of the source and target dimensions. Apply this also to the mirror with interval $[-H,-L]$ and shift $-e$. Reflecting all the mirror indices back gives
$$
\begin{aligned}
R_\beta &\ge \sum_{s=L}^{H} h_s-\sum_{s=L+e}^{H} b^-_s,\\
R_\beta &\ge \sum_{s=L}^{H}\bar h_{-s}-\sum_{s=L}^{H+e} b^-_s .
\end{aligned}
$$
The two target sums add to $\sum_{s=L}^{H}(b^-_s+b^-_{s+e})$ for **either sign** of $e$. This follows by subtracting partial sums at the four endpoints. Consequently
$$
E=\frac12\sum_{s=L}^{H}
     (h_s+\bar h_{-s}-b^-_s-b^+_s)\le R_\beta. \tag{2}
$$

## 3. Count by residue

Write $c_s$ for the dimension of the chain space in residue $s\bmod p$. The total number of split arrows in the two directions in this residue is
$$
c_s-\tfrac12(b^-_s+b^+_s).
$$
For each center $s$, count the arrows as in [the integral argument, §2](bounding-instanton-knot-homology-by-two-fillings.md), within its own residue. Those strictly straddling $s$ are omitted. The others are counted once, with the two row-intersection corrections at the original and mirror centers. Thus the summand in (2), including the factor $1/2$, counts the omitted arrows plus the two intersection dimensions. An arrow of Alexander jump $\pm jp$ omits exactly $j-1$ centers **in its residue**.

Summing gives $E=\sum_D(j(D)-1)+A+B$ with the same overlaps as in the integral argument. The two directions each have $(c-R_\alpha)/2$ arrows in total. The first maps change grade by $\pm p$, and their row and image intersections split by grade. The calculation in [§3, identity (4)](bounding-instanton-knot-homology-by-two-fillings.md) therefore applies unchanged with $R=R_\alpha$ and yields $c\le 2R_\alpha+2E$.

Finally [Li–Ye, Euler characteristics, Theorem 1.6](https://arxiv.org/abs/2101.05169v4) gives the polynomial on the left of (1) up to a Laurent unit. Its evaluation at one has absolute value $p$ since $W$ is the exterior of a knot in an integral homology sphere. Hence $c$ is odd, proving (1). For reducible $W$ remove the closed integral homology sphere summands and apply the connected-sum argument of the integral proof to both slopes.

## 4. A shorter choice of slope in the four-hole calculation

Use the pair case of [the trace bound, §3](a-trace-bound-for-ordinary-four-holed-books.md), with $z=z_{xy}$ odd and $c_x,c_y$ even. We can take **any odd $d$** with $\gcd(c_x+d,z)=1$ at $x$ in the slope $s_x+d\mu_x$. Keep $y$ open and fill the two other meridians. The two remaining homology generators have the single relation
$$
(c_x+d)\mu_x-z\mu_y=0.
$$
The exterior is a homology solid torus. Its primitive character has values $z,c_x+d$ on $\mu_x,\mu_y$ and zero on the other old meridians. All rims still have odd values. Take $\alpha=\mu_y$, $\beta=s_y$. They meet once with
$$
p_\alpha=|c_x+d|,\qquad p_\beta=|(c_x+d)c_y-z^2|,
$$
both odd. We still have $R_\alpha\le U_x+|d|r$ by consecutive surgeries at $x$ in the original source, and $R_\beta\le U(Y')$ by exactly the same pants calculation.

In the Fox formula the torsion of this exterior is $\Delta_W/(t-1)$. At $-1$ the extra factor $1+\cdots+t^{p_\alpha-1}$ equals one. All three core values are odd, including $z$ at the changed cap. Thus the same bound
$$
T\le 8\big(U_x+|d|r+U(Y')\big)-2
$$
holds. In particular $d=1$ or $-1$ can be used whenever the indicated coprimality test succeeds. None of the cost-15 computation needs this extension.
