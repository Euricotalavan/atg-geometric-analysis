# R63: Three singular tip contractions exclude the cyclic source for every size

The cyclic source from [R62](R62-mixed-sum-flattening-quotient.md) cannot restrict to the indicated target for any integer \(n\ge2\), over any field. This closes its \(n=2\) case, which the earlier common-kernel bound did not decide. It is an exact obstruction for this three-term source, not an obstruction to spectral realizability of the book.

Write \(T_P(n)=\mathrm{EPR}_P(n)\otimes\mathrm{GHZ}_{P^c}(n)\), for a pair \(P\) of the five labels \(A,B,C_0,C_1,C_2\), and set \(q=n^2\). With indices on the tips modulo three, suppose partywise linear maps send
\[
\bigoplus_{i=0}^2 T_{\{A,C_{i+1}\}}(n)\otimes T_{\{B,C_i\}}(n)
\quad\text{to}\quad T_{\{A,B\}}(q).
\]
We may extend scalars to an algebraic closure: a restriction over the original field remains one after extension. In particular the scalar field in the rest of the proof is infinite.

## 1. A singular contraction can weaken one branch per tip

Consider the branch indexed by \(i\). Its independent indices range from \(1\) to \(n\). They can be ordered so that \(A,C_{i+1}\) carry \((x,w)\), \(B,C_i\) carry \((y,z)\), and \(C_{i+2}\) carries \((y,w)\). To see this, use one pair and one triple index for each of its two factors and order the two local indices as needed.

Contract all three output tips against covectors \(\lambda_0,\lambda_1,\lambda_2\). On this branch, pull those covectors back along the tip maps. Write their values in the above order as \(\alpha(x,w),\beta(y,z),\gamma(y,w)\). Before applying the \(A\) and \(B\) maps, the remaining matrix has entries \(\alpha(x,w)\gamma(y,w)\beta(y,z)\), indexed by \((x,w)\) and \((y,z)\). It factors through the \(n\times n\) matrix \((\gamma(y,w))\), up to transpose: the first factor places the column \((\alpha(x,w))_x\) in the rows with fixed \(w\), and the last uses \(\beta(y,z)\) only in the columns with fixed \(y\). Thus its rank, also after the \(A,B\) maps, is at most \(\operatorname{rank}\gamma\).

For each tip \(C_j\) there is exactly one branch in which it carries the shared \((y,w)\) indices. Let \(S_j\) be the set of covectors at \(C_j\) for which that branch's matrix \(\gamma\) is singular. The determinant is either identically zero or homogeneous of degree \(n>0\). The span \(H_j=\operatorname{span}S_j\) has codimension at most one: otherwise take a two-dimensional subspace disjoint from \(H_j\) except at zero. The restricted determinant there is either zero or a homogeneous binary polynomial of positive degree. Over the algebraically closed field it vanishes at a nonzero vector in either case, a contradiction.

## 2. The target cannot vanish on all three choices

The scalar left from contracting the target GHZ tensor is
\[
 h(\lambda_0,\lambda_1,\lambda_2)
 =\sum_{t=1}^q \lambda_{0,t}\lambda_{1,t}\lambda_{2,t}.
\]
If \(h\) vanished on \(S_0\times S_1\times S_2\), it would vanish on \(H_0\times H_1\times H_2\) by multilinearity. A subspace of codimension at most one lies in at most one coordinate hyperplane. We may take \(v\in H_0\) with at least \(q-1\) nonzero coordinates: sum a reduced row-echelon basis so every pivot coordinate is \(1\). The diagonal bilinear form \(h(v,\cdot,\cdot)\) has rank at least \(q-1\). Restricting to \(H_1\) and \(H_2\) loses at most two ranks in total, so its restriction has rank at least \(q-3>0\).

There are consequently \(\lambda_j\in S_j\) with \(h\ne0\). With these covectors the target matrix is a nonzero scalar times the \(q\)-dimensional identity, but each of the three source matrices has rank at most \(n-1\). This would require
\[
 n^2=q\le 3(n-1).
\]
The inequality fails for every \(n\ge2\), since \(n^2-3n+3=(n-1)(n-2)+1>0\).

**Scope.** The singularity constraints separate because the three distinguished tips are different. This argument does not settle the six-term source at the remaining small sizes, different mixed sources, tensor powers of the cyclic source, or realization of the book by a single spectral point. No Lean verification is claimed.
