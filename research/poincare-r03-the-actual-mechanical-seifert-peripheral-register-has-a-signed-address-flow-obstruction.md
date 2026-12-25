# The actual mechanical Seifert peripheral register has a signed address-flow obstruction

Supply the actual two-cone positive-gap planar layer and its genuine marked \(x,f\) word and fibre from the [actual peripheral word theorem](poincare-r03-the-actual-mechanical-gap-seifert-mark-gives-an-exact-peripheral-word-and-two-contact-register.md). Thus its true quotient by its primitive regular fibre is \(C_b*C_k\), with \(b,k\ge2\) coprime, true \(\bar x\) generating the first factor, and true \(f\) mapping to \(G=AB\), where \(A,B\) generate the respective cyclic factors. The actual torus subgroup is exactly the inverse image of \(\langle G\rangle\). No arbitrary unmarked torus-knot group is being substituted for that actual peripheral pair.

For a supplied based \(x,f\)-word \(W\), expand every power into signed unit letters. Let \(t\) count the occurrences of \(x\) or \(x^{-1}\), and \(E\) be their signed sum. The following are exact necessary conditions for membership of this actual word in the actual torus subgroup:

1. Its marked signed \(x\)-address array, defined below, has integer separable form \(X_{ij}=u_i+v_j\) on \(\mathbb Z/b\times\mathbb Z/k\).
2. If \(t<\min(b,k)\), that entire signed array is zero. In particular \(E=0\), and positive and negative \(x\)-steps must cancel at the **same directed address**. Thus any such small word with nonzero \(E\), or with any nonzero addressed signed count, is nonperipheral.
3. If all \(t>0\) unit \(x\)-letters have the same sign, then \(t\in b\mathbb N_0+k\mathbb N_0\). Moreover if \(t<b+k\), its nonnegative addressed array, after changing the overall sign if necessary, must be independent of one of its two coordinates.

These assertions have no upper bound on the intervening signed \(f\)-powers. They are a restriction on a genuine supplied word, not a claim that a physical restoring core realizes any particular word or sign pattern.

## 1. The actual addresses and their directed counts

Write \(D=bk\). In the abelianization of the true quotient \(C_b*C_k\), the element \(G=AB\) generates the entire cyclic group of order \(D\): its two components generate of coprime orders \(b,k\). Use its generator to identify the abelianization with \(\mathbb Z/D\). Let \(\alpha,\gamma\) be the unique residues satisfying
\[
        \alpha\equiv1\bmod b,\quad \alpha\equiv0\bmod k,\qquad
        \gamma\equiv0\bmod b,\quad \gamma\equiv1\bmod k.
\]
They are the coordinates of \(A\) and \(B\); thus \(\alpha+\gamma=1\) modulo \(D\). The coordinate \(\delta\) of the actual \(\bar x\) satisfies \(\delta\equiv0\bmod k\) and is a unit modulo \(b\), since \(\bar x\) generates the first factor. All residues and subscripts below are modulo \(D\). The actual \(f\)-coordinate is one.

Start the address register at zero. A positive \(f\)-step advances one, and a negative one retreats one; a positive \(x\)-step advances \(\delta\), and a negative one retreats \(\delta\). For each \(m\in\mathbb Z/D\), let \(X_m\) be the number of positive \(x\)-steps starting at \(m\) minus the number of negative \(x\)-steps ending at \(m\). This is a count on the directed \(x\)-edge \(m\to m+\delta\), not just a count at starting vertices without signs. Equivalently the address of any actual prefix can be read using the genuine degree map \(\phi\) as \(\phi(\text{prefix})/\phi(f)\bmod D\): the actual quotient's abelianization is the actual integral homology modulo the fibre of degree \(\pm D\), and \(\phi(f)=\pm p\) is a unit modulo \(D\) by the true residue hypotheses. This is an actual marked calculation using the same old generator access. If the initial inverse-step normalization reversed \(x,f\), use those oriented letters and their actual degrees; the assertion about having a nonzero total sign is unchanged.

In all cases \(\sum_m X_m=E\), and \(\sum_m|X_m|\le t\). If all unit \(x\)-steps have the same sign, then \(X_m\ge0\) for all \(m\), or \(X_m\le0\) for all \(m\), and equality holds in the latter absolute sum. Index the array \(X_{ij}\) by the actual Chinese-remainder coordinates \(i=m\bmod b,\ j=m\bmod k\). These addresses are true quotient coordinates, not substitute geometric winding guesses.

## 2. Exact zero half-edge flow in the finite Bass–Serre graph

Suppose \(W\) is peripheral. Its true quotient word equals \(G^s\) for an integer \(s\). Append the indicated signed \(f^{-s}\); the resulting quotient word is the identity. This append alters the \(f\)-counts but changes none of the \(X_m\) just defined, because it follows the original word and contains no \(x\)-letters.

Consider the standard Bass–Serre tree of the actual free product \(C_b*C_k\). Its edges correspond to group elements; the endpoints of edge \(g\) are the cosets of its first and second factors. Subdivide each edge once at its midpoint. Multiplication on the right by a first-factor letter moves from the midpoint of \(g\) to its first-factor vertex and then to the midpoint of the new edge; for a second-factor letter use its second-factor vertex. Expand actual quotient \(f=AB\), and \(f^{-1}=B^{-1}A^{-1}\), by these paths. The genuine quotient identity word above therefore gives a closed path in the tree, which has zero net signed count on every oriented half-edge. Project to the finite graph obtained by taking the quotient of this tree by the kernel of its abelianization.

The edges of this finite graph are exactly the abelianization coordinates \(m\in\mathbb Z/D\). Its first-factor vertices are indexed by the coordinate \(j=m\bmod k\), constant on its first-factor cosets, and its second-factor vertices by \(i=m\bmod b\). There is precisely one edge with midpoint \(m\) for each pair \((i,j)\); hence this is the subdivided complete bipartite graph. Its half-edges retain the above orientation from midpoint to factor vertex. This description also works at order two: negative and positive factor generators may coincide in the quotient, but their directed path contributions below are still the exact reversals appropriate to the original signed steps.

For the augmented identity word, let \(F_m\) be the number of positive \(f\)-steps starting at \(m\) minus the negative \(f\)-steps ending at \(m\). A forward \(f\)-step \(m\to m+1\) passes
\[
 e_m\longrightarrow\text{first vertex}\longrightarrow e_{m+\alpha}
      \longrightarrow\text{second vertex}\longrightarrow e_{m+1},
\]
where \(e_n\) denotes the edge midpoint of address \(n\). Its signed inverse is exactly the reversed path. A forward \(x\)-step \(m\to m+\delta\) passes only through the first-factor vertex, and its signed inverse is again the reversed path. Therefore the projected zero signed half-edge flows, at the second and first vertices respectively incident to midpoint \(m\), give the exact equalities
\[
              F_{m-\alpha}-F_{m-1}=0,\qquad
              F_m-F_{m-\alpha}+X_m-X_{m-\delta}=0.
\]
These are integer equations: no homology rank calculation discards the directed flow of an individual half-edge.

The first equality says \(F_n=F_{n-\gamma}\) for every \(n\). Since \(\gamma\) is zero modulo \(b\) and one modulo \(k\), \(F_n\) depends only on \(i=n\bmod b\). Thus the second equality gives
\[
                 X_{i,j}-X_{i-\delta,j}=F_{i-\alpha}-F_i ,
\]
independent of \(j\). Subtract for different \(j\)'s. As \(\delta\) is a unit modulo \(b\) and zero modulo \(k\), the difference \(X_{i,j}-X_{i,j_0}\) is constant in \(i\) for every fixed \(j\), where \(j_0\) is any chosen index. Taking \(u_i=X_{i,j_0}\) and \(v_j=X_{i_0,j}-X_{i_0,j_0}\) with a fixed \(i_0\) proves \(X_{ij}=u_i+v_j\) over the integers. The appended \(f^{-s}\) is used only to justify these zero flow equations. The separable array conclusion concerns the **original** \(x\)-addresses.

## 3. Support, signed sum, and uniform-sign count

A nonzero separable \(b\)-by-\(k\) array has at least \(\min(b,k)\) nonzero entries. If two rows have different values of \(u_i\), their difference is the same nonzero constant in every column, so at least one of their two entries in each of the \(k\) columns is nonzero. If there are no such rows, all rows agree and a nonzero column has \(b\) nonzero entries. This proves the support assertion, including order-two factors. Since the array is integral, its absolute sum is at least its support size. Consequently \(\sum |X_m|\le t<\min(b,k)\) forces \(X=0\), proving both small-word consequences.

If all signs agree, replace the whole array by its negative if their sign is negative; it is now nonnegative, separable, and has sum \(t\). In a fixed column choose a row \(i_0\) attaining its minimum. Normalize the representation by setting \(u_i=X_{i,j_0}-X_{i_0,j_0}\ge0\) and \(v_j=X_{i_0,j}\ge0\). Then
\[
                         t=k\sum_i u_i+b\sum_j v_j ,
\]
giving the semigroup restriction. If \(t<b+k\), both integer sums cannot be positive, so one is zero and the nonnegative array is independent of the corresponding coordinate. As algebraic consistency checks, a word \(x^b\) has \(b\) positive contacts and projects to the identity, and when \(A=\bar x^{-1}\), the word \((xf)^k\) has \(k\) positive contacts and projects to \(B^k=1\). The bound need not exceed both orders. No physical occurrence follows from those group examples.

The result supplies necessary peripheral conditions. Failure forces an actual group word outside the peripheral subgroup by the earlier true-kernel test; passing the conditions need not settle exact membership. A separate actual excursion argument is required to transfer the result to any genuine old restoring-core placement.