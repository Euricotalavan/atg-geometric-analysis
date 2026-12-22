# R184. Three exact wirewise folds do not select a single crossed-tripod price

Fix the genuine target metric on $X=T_A\times_2T_B$ (the same statement holds for a truncated product containing unit tips). This is a scoped obstruction to a **fixed upper envelope** of multiplicative folded prices, not an obstruction to arbitrary price selection.

## 1. Three planar fold metrics suffice pointwise

Index the arms of each tripod by $1,2,3$. For $i=1,2,3$, fold each tripod to the real line by assigning sign $+1$ to radial distance on arm $i$ and sign $-1$ on both other arms. Combine the two signed coordinates into a map $f_i:X\to\mathbb R^2$. Each is 1-Lipschitz. If the two points of a pair use distinct A arms, their A distance is preserved exactly when the isolated arm is one of these two; otherwise all $i$ give exact A distance. The same holds in the B factor. Two 2-element admissible index sets in $\{1,2,3\}$ always intersect. Consequently for every pair some one $f_i$ gives both exact component distances, and
\[
 d_X(p,q)=\max_{1\le i\le3}|f_i(p)-f_i(q)|.
\]
This uses three true Euclidean placements, but not one that preserves their joint wire table. Each individual placement carries an ordinary compatible planar price over its admitted field; for a finite menu use the same physical scale when pulling such prices back to the labels, retaining separate slots when they fold to the same site.

## 2. A three-wire product disproves envelope domination

More generally, let $\{F_\lambda\}$ be any nonempty family of multiplicative prices on the same finite label semiring, all evaluated with one common physical logarithmic normalization. Let $O,A_1,A_2,A_3$ denote center and three unit A tips. Assume only that these four labels have, for each $F_\lambda$, actual Hilbert wire distances and that $d_\lambda(O,A_i)\le1$. Let $\Phi(T)=\sup_\lambda F_\lambda(T)$ be their pointwise upper envelope. There is no compatible multiplicative price $\Psi$ dominated by $\Phi$ that gives the three desired distance-2 tip-pair wires, even if every one of those three wires individually already has envelope distance 2.

In fact write the physical price of a nonzero tensor $T$ as $c\log F(T)$, with the **same** $c>0$ for all prices (and normalize the log base so a binary wire's physical price is the corresponding distance). Put $P=E_{12}E_{13}E_{23}$ for the product of the three binary wires joining A tips on separate local registers. In an arbitrary $F_\lambda$ center the Hilbert vectors $v_1,v_2,v_3$ at the image of $O$. The exact squared pair identity gives
\[
 \sum_{i<j}\|v_i-v_j\|^2
 =3\sum_i\|v_i\|^2-\|v_1+v_2+v_3\|^2\le9.
\]
Consequently Cauchy–Schwarz bounds the sum of their three distances by $3\sqrt3$. Multiplicativity and monotonicity of the common logarithm give
\[
 c\log\Phi(P)=\sup_\lambda \sum_{i<j} d_\lambda(A_i,A_j)
 \le3\sqrt3<6.
\]
But multiplicativity of the proposed $\Psi$ on those same wire registers would give $c\log\Psi(P)=6$, contradicting $\Psi\le\Phi$. Thus the aggregate gap is at least $6-3\sqrt3$ regardless of the number or Hilbert dimensions of the folded placements. For the three signed-line folds of §1 the upper is exactly $4$ (two opposite pairs at 2, one collapsed at 0), making the gap exactly $2$.

This argument does not require that $\Phi$ itself be an admissible tensor upper functional. It rules out a selection dominated by that particular pointwise envelope even if admissibility were somehow supplied. It does not rule out a genuinely coupled selector or another upper function with larger values on products of wires. In particular it does not replace the finite mixed-price compatibility test for the filled three-apartment construction.
