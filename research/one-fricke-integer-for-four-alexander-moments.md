# One Fricke integer for four Alexander moments

An ordinary four-holed planar book in an integral homology sphere has four binding knots. Once the six pairwise linkings are given, **one integer** describes the remaining freedom in their four second Alexander moments. It also gives a congruence for the absolute trace of the return. The calculation works when some linkings or surgery coefficients vanish.

## 1. Formulas

Use the [marked book and Fox conventions](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/a-trace-bound-for-ordinary-four-holed-books.md) with outside label 0. Write $z_{ij}$ for the pairwise linking numbers, $M_{ij}=-z_{ij}$ off the diagonal and $M_{ii}=c_i=\sum_{j\ne i}z_{ij}$. The common principal cofactor is $\tau=\pm1$. Use inner labels $1,2,3$, put $F=(M_{\widehat0})^{-1}$, and set $p_i=F_{jk}$ when $\{i,j,k\}=\{1,2,3\}$. Write $a,b$ for the two gaps of the sorted triple of $p_i$, in either order. They are nonnegative and may be equal or zero.

For a meridian character $\chi=(\chi_0,\chi_1,\chi_2,\chi_3)^t$ set $r=M\chi$. Thus $r_i$ is the value on the page slope $s_i$ and $\sum r_i=0$. In cyclic sums use $(i,j,k)=(1,2,3),(2,3,1),(3,1,2)$. Define
$$
\begin{aligned}
 L&=2\chi_0+\sum_{\rm cyc}(p_j+p_k)r_i,\\
 Q&=\sum_{\rm cyc}\left((p_j-p_k)^2r_i^2+
             2(p_k-p_j)(p_k-p_i)r_i r_j\right).
\end{aligned}
$$

**Theorem.** There is an integer $N$ with the following properties. Put $C=ab(ab+1)/12-N$. For the root at any label $x$, use its symmetric Alexander polynomial with $\Delta_x(1)=1$. Evaluate $L,Q$ at $\chi=e_x$ **without changing axis**. Then
$$
 \tag{1}
 A_x=\frac{\Delta_x''(1)}2
   =\frac{L^2+Q}{48}-\frac{\sum_{j\ne x}z_{xj}^2-1}{24}
     -\tau c_x C .
$$
If $T$ is the absolute trace of the corresponding three-braid modulo its center, then
$$
 \tag{2}
 T\equiv \pm(2+4ab+16N)\pmod {64}.
$$
To compute $N$ directly, use the reduced Fox matrix of any representative, with all three braid colors set to $e^{2h}$. Divide its trace by the square root of its determinant equal to one at $h=0$, obtaining $G(h)$. Then
$$
 \tag{3}
 G^{(4)}(0)=32(a^2+ab+b^2)^2+96ab(ab+1)-1152N .
$$
Full twists and a relabelling by braid conjugacy do not affect (3).

## 2. An integral trace quotient

Identify ordered triples of distinct points in the plane by the first point, the displacement from the first to the third, and the ratio of the displacement from first to second to that from first to third. This gives the product of the plane, the punctured plane and the plane minus $0,1$. Thus the pure three-braid group modulo the full twist is free on $A=\sigma_1^2$ and $B=\sigma_2^{-2}$, moving the middle point around the other two in opposite senses. The common turn is the middle factor of the product of spaces.

The pair linkings opposite the three tips are $\eta p_i$ with $\eta=\pm1$ and the corresponding tip assignment. Conjugate to put them in increasing order and subtract the middle value by a full twist. They now read $(-b,0,a)$ after choosing the order of the gaps. Consequently the resulting word $w$ in $A,B$ has exponent sums $a,b$. Conjugation with transported colors is a similarity by the Fox chain rule, and full twists act by scalars. These operations preserve determinant-normalized trace with the specified square root.

For determinant-one matrices $A,B$ set $x=\operatorname{tr}A$, $y=\operatorname{tr}B$, $z=\operatorname{tr}(AB)$. The trace of every word is an integer polynomial in $x,y,z$. Indeed $A^{-1}=xI-A$ and $A^2=xA-I$, likewise for $B$. Remove inverse letters, reduce neighboring repeats using cyclicity, and use the same recurrence for powers of $AB$. Write
$$
 \tag{4}
 \operatorname{tr}w-\operatorname{tr}(A^a B^b)
      =(x^2+y^2+z^2-xyz-4)P(x,y,z).
$$
Here $P$ is an integer polynomial. Divide by the displayed monic quadratic in $z$. For arbitrary diagonal determinant-one matrices with first entries $u,v$ the difference vanishes, as it also does after replacing $v$ by $v^{-1}$. These give the two generically distinct roots $uv+(uv)^{-1}$ and $u/v+v/u$. The remainder of degree at most one vanishes at both over $\mathbb Q(u,v)$. As $x=u+u^{-1}$ and $y=v+v^{-1}$ are algebraically independent, the remainder is identically zero. Define
$$
 N=P(2,2,2).
$$

One can also read $N$ as a signed count in the word $w$. Substitute
$$
 A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad
 B=\begin{pmatrix}1&0\\t&1\end{pmatrix}.
$$
Now $x=y=2,z=2+t$, the quadratic is $t^2$ and the ordered reference has trace $2+ab t$. The coefficient of $t^2$ in the word trace is $N$. Expanding each letter into the identity and a signed off-diagonal term, it counts alternating subsequences of four letters of types $ABAB$ or $BABA$, weighted by the product of the four exponent signs. This follows since equal consecutive matrix units of one type multiply to zero and a nonzero trace requires equal counts of both types.

At all colors $-1$ choose the positive shear lifts of the two squared letters. Then $x=y=2,z=6$, $\operatorname{tr}(A^a B^b)=2+4ab$, and the quadratic equals 16. Since $P(2,2,6)\equiv N\bmod 4$, allowing the global sign of the lift proves (2).

## 3. Colored trace through degree four

Write $X,Y,Z$ for the three colors in the new order. Before normalizing to determinant one, the Fox matrices of $A,B$ are respectively
$$
 \begin{pmatrix}XY&0\\1-X&1\end{pmatrix},\qquad
 \begin{pmatrix}1&1-Z^{-1}\\0&(YZ)^{-1}\end{pmatrix}.
$$
They follow by multiplying two single crossings with a color swap after each. Divide by $\sqrt{XY}$ and $1/\sqrt{YZ}$ respectively, taking the roots near one. Substitution gives
$$
 x^2+y^2+z^2-xyz-4
    =-\frac{(X-1)(Y-1)(Z-1)(XYZ-1)}{XYZ}.
$$
All three traces $x,y,z$ are invariant under simultaneous inversion of the colors, as is seen directly from the matrices. For $z$ the expression is
$$
 \sqrt{Z/X}\left(XY+(YZ)^{-1}+(1-X)(1-Z^{-1})\right).
$$
Consequently for colors $\exp(\eta r_i h)$ only even powers of $h$ occur. We claim the normalized trace $H$ is
$$
 \tag{5}
 H=2+\frac{Q}{4}h^2+
   \left(\frac{Q^2}{192}+C r_1r_2r_3(r_1+r_2+r_3)\right)h^4+O(h^6).
$$

For detail, in the ordered coordinates set $X=e^{u h},Y=e^{v h},Z=e^{w' h}$ and write $d=(u+v)/2$, $e=(v+w')/2$. Thus $x=2\cosh(dh)$ and $y=2\cosh(eh)$. On $u=0$ or $w'=0$ the product trace is $2\cosh((d+e)h)$. On $v=0$ or $u+v+w'=0$ it is $2\cosh((d-e)h)$. In each case diagonal determinant-one matrices realize the same triple of traces. By the trace polynomial, $H=2\cosh((ad\pm be)h)$ with the corresponding sign. The square of $2(ad\pm be)$ is the restriction of $Q$ to that plane. Indeed on $r_k=0$ one gets
$$
 ((p_k-p_j)r_i+(p_k-p_i)r_j)^2,
$$
and on $\sum_{i=1}^3 r_i=0$ one gets $(\sum_{i=1}^3 p_i r_i)^2$. The common shift of the three pair linkings cancels, as does the simultaneous sign on both colors and linkings.

The degree-two coefficient is homogeneous quadratic in the three inner weights, so its values on the four planes determine it. In degree four the difference from $Q^2/192$ is divisible by all four distinct linear factors, hence is their product times a constant. For this constant take $X=Y=Z=e^h$. By Cayley–Hamilton, the ordered reference trace is
$$
 2\cosh(ah)\cosh(bh)
   +\frac{2\cosh h}{1+\cosh h}\sinh(ah)\sinh(bh).
$$
Indeed the coefficient of the two hyperbolic sines is $(z-2\cosh^2 h)/\sinh^2 h$. Put $s=a^2+ab+b^2$. Its expansion is
$$
 2+s h^2+\left(s^2/12+ab(ab+1)/4\right)h^4+O(h^6).
$$
Equation (4) adds $-3Nh^4$ in degree four. Here $Q=4s$ and the product of the four linear factors in (5) is 3. This proves (5) and, on doubling $h$, also (3).

## 4. The centered determinant and its leading trees

Let $J$ be the Fox matrix of the original braid including its full twists. For a pure braid, $\det J$ is the product over pairs of their two colors multiplied together to the power of the pair linking. This holds on squared crossings, then on their conjugates by the color rule and hence on every pure braid. Thus $e^{\chi_0 h}J$ has determinant $e^{Lh}$. Divide $\det(I-e^{\chi_0 h}J)$ by $e^{Lh/2}$. Using (5), the centered torsion representative is
$$
\begin{aligned}
 D &=2\cosh(Lh/2)-H\\
   &=D_2 h^2+
      \left(D_2\frac{L^2+Q}{48}+C\prod_{i=0}^3 r_i\right)h^4+O(h^6),
      \qquad D_2=\frac{L^2-Q}{4}.
\end{aligned} \tag{6}
$$
Use the [mapping cone and gluing calculation, §4](https://github.com/Euricotalavan/atg-geometric-analysis/blob/ea33052bd2c1658cfe7fb77fa24418984e497225/research/a-trace-bound-for-ordinary-four-holed-books.md) with independent meridian variables before specialization. The boundary color of the disk is nontrivial and $D$ is nonzero as will also follow from its leading term. Centering changes a torsion representative only by an exponential unit.

For nonempty $S$ define
$$
 \mathcal T_S(\chi)=\sum_{\text{trees on }S}
       \prod_{\{i,j\}\text{ an edge}} z_{ij}\ \prod_{i\in S}\chi_i^{\deg(i)-1}.
$$
For a singleton $\{x\}$ take $\mathcal T_{\{x\}}=1/\chi_x$. We have
$$
 D_2=\tau \mathcal T_{\{0,1,2,3\}}.
$$
Indeed $\operatorname{diag}(\chi)M-\operatorname{diag}(r)$ has column sums zero. Its principal cofactor at 0 is $\chi_0\mathcal T_{\{0,1,2,3\}}$ by the directed matrix tree theorem. Each edge from a child $j$ to its parent $i$ contributes $z_{ij}\chi_i$ in a tree toward 0. Right multiplication of the three-by-three minor by $F$ multiplies its determinant by $\tau$. The new matrix has diagonal $\chi_0+p_k r_j+p_j r_k$ and off-diagonal entries $-p_k r_i$ in position $ij$, because $\chi_i=\chi_0+\sum_{j=1}^3 F_{ij}r_j$. Its determinant is $\chi_0(L^2-Q)/4$. In fact after subtracting $\chi_0 I$ the matrix kills the inner vector of $r$'s. Its trace is $L-2\chi_0$ and its principal two-by-two minors sum to $((L-2\chi_0)^2-Q)/4$ by expansion. Cancel the formal variable $\chi_0$.

## 5. Specialization when some linkings vanish

The graph of nonzero $z_{ij}$ is connected by unimodularity. Root a spanning tree in it at the desired label $x$. Delete the other vertices one at a time as leaves of the remaining tree. At deletion of $j$, set $\chi_j=0$ and then divide the current torsion by $2\sinh(r_j h/2)$. The slope $s_j$ is a companion of the meridian being filled, giving this centered solid-torus factor. At this step the parent remains and its independent variable occurs with nonzero coefficient in $r_j$.

For clarity, setting $\chi_j=0$ in the current tree polynomial leaves only trees with leaf $j$. Summing over its possible neighbors supplies the factor $\sum_{i\ne j}z_{ij}\chi_i=-r_j$ multiplying the smaller tree polynomial. This also works for two vertices with the singleton convention. In particular the tree polynomial at every stage, including just after the next specialization, is nonzero over the remaining variables by induction back from the singleton. The relevant torsions can be specialized by the usual Torres identity. Equivalently a nonvanishing Alexander minor after setting one variable to one computes the specialized torsion, using another nontrivial variable in the denominator. The specialized complex is then acyclic and gluing divides its torsion by the core factor.

More explicitly, on the remaining set $S$, the leading two terms obtained from (6) are
$$
 h^{|S|-2}
 \left[
 B_S+h^2\left(
 B_S\left(\frac{L^2+Q}{48}-\sum_{j\notin S}\frac{r_j^2}{24}\right)
 +C\prod_{i\in S}r_i\right)
 \right],\qquad B_S=(-1)^{4-|S|}\tau\mathcal T_S.
 \tag{7}
$$
All removed variables are zero and every $r_j$ still comes from the original $M$. Indeed the leaf calculation cancels the factor from the leading term before any next variable is set to zero. The $C$ term loses the same $r_j$ directly. The correction $-r_j^2/24$ is from the reciprocal of the centered core factor. This proves (7) by induction, taking the smaller torsion representatives defined by the indicated divisions. They agree with the usual representatives up to signs and exponentials of linear forms. For two or more components the Alexander representatives are Laurent polynomials up to these units. Their coefficients in $h$ can thus be specialized even when an earlier core would now have zero value.

Finally set $S=\{x\}$ and $\chi_x=1$. The leading coefficient is $-\tau$ and $r_x=c_x$. The torsion is $\Delta_x(e^h)/(2\sinh(h/2))$ up to a signed exponential unit. After its sign is fixed this unit has zero linear exponent, by the absence of a relative term in $h$ on both sides. Comparing the relative term of order two, equal to $A_x-1/24$, gives (1).

The integer $N$ was defined after ordering the tips. Formula (3) makes it independent of choices for that axis, including either order of the gaps. Formula (1) uses this single integer for the four knots. No assumption on their Floer homology or on simple connectivity was used.
