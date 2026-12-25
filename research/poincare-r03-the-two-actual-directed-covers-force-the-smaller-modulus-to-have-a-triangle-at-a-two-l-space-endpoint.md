# The two actual directed covers force the smaller modulus to have a triangle at a two-L-space endpoint

Keep a supplied actual injected \(P(p,q)\) opposite-lid comparison with nonunit opposite charge \(N>1\), true integral homology sphere original \(Y\), true opposite \(X_H\), and genuine restoring knot \(\rho\). Suppose both \(Y\) and \(X_H\) are Heegaard Floer L-spaces over \(\mathbb F_2\). If \(N>p\), the actual old foot residue is \(q=2\) or \(2^{-1}\bmod p\). If \(N<p\), the actual normalized cap step is \(s=2\) or \(-1\bmod N\). In particular an exceptional old foot \(q=p-1\) can survive this bound only at \(p=3\) or at the single modulus pair \((p,N)=(5,3)\). These are necessary conditions on the supplied comparison, not existence or a finite-group test.

## 1. The sharp universal packing bound at an odd unit-step modulus

For odd \(n>1\), take the actual directed circulant abstracted as a graph on \(C_n\) with an edge of each of two labelled types out of each vertex of differences \(a,b\); assume \(a,b,a+b\) are units. Parallel edges, when present, retain their types. Denote by \(C_n(a,b)\) the maximum number of edge-disjoint directed cycles. A maximum can be taken to partition all edges: the complement of any cycle packing retains equal in- and out-degrees at each vertex, and successive directed cycles exhaust any nonempty such complement. Replace nonsimple closed walks by their simple directed cycles.

There are no loops or two-cycles, because \(a,b\) are units at odd \(n\) and \(a+b\ne0\). Without triangles, \(C_n(a,b)\le(n-1)/2\) by the \(2n\) edge count. If \(n>3\), a triangle must use both types, and \(2a+b=0\) or \(a+2b=0\). A common unit change of cyclic coordinate and a swap of types then gives \(\{a,b\}=\{2,-1\}\). If \(n=3\), both steps must equal each other (the unit-sum condition); the same normalized description holds with the two edge types still distinct.

In this normalized case a cycle with \(A\) forward steps \(+2\) and \(B\) backward steps \(-1\) has integer charge \(2A-B\), divisible by \(n\). A full cycle decomposition has total charge \(n\), so one cycle has positive charge at least \(n\). Its length is at least \((n+3)/2\): if \(A+B\le(n+1)/2\), then for \(B>0\) the charge is at most \(n-2\), and for \(B=0\) there is no positive multiple of odd \(n\) among the even integers up to \(n+1\). Since each other cycle has length at least three, the \(2n\) edges then give at most \((n+1)/2\) cycles. To attain this, use the forward cycle from \(0\) through \(2,4,\ldots,n-1,1\), returning from \(1\) to \(0\) by the \(-1\) edge. For every remaining odd forward start \(j=1,3,\ldots,n-2\), use the triangle \(j\to j+2\to j+1\to j\). These cycles partition both types, including at \(n=3\). Thus the universal bound is \(C_n(a,b)\le(n+1)/2\), with equality exactly in the triangle case.

## 2. Apply the exact edge directions to the real covered page

In the [actual complete bipartite meridional cover, §§1–2](poincare-r03-the-actual-general-nonunit-opposite-lid-has-a-complete-bipartite-meridional-cover-and-a-two-girth-genus-bound.md), there are \(N\) real old-product vertices of modulus \(p\) and \(p\) real cap vertices of modulus \(N\). The actual signed steps on the first type are \(1-q,-q^{-1}(1-q)\), both units with unit sum because \(q\) and \(q-1\) are units. On the second type they are \(s,1-s\). The [exact minimal odd endpoint](poincare-r03-two-l-space-sides-of-an-actual-injected-opposite-lid-force-the-minimal-odd-slope-and-a-homology-sphere-cover.md) supplies odd \(N\), two unit second-type steps, and \(2g(\rho)=pN+1\). Thus both actual directed graphs meet all hypotheses of §1.

Write \(C_R,C_H\) for the corresponding two packing numbers. The [real disk packing inequality, §2](poincare-r03-the-actual-nonunit-cover-has-an-exact-directed-cycle-packing-genus-bound-and-a-sharp-zero-step-veto.md#2-apply-the-packing-to-the-actual-seifert-disks) gives
\[
       2g(\rho)\ \ge\ 2pN+1-NC_R-pC_H,
       \qquad\text{so}\qquad NC_R+pC_H\ \ge\ pN .
\]
Here the cover's true sphere and genuine oriented core directions are the ones used to count disk boundaries, not an independent choice of two undirected graph decompositions.

If \(N>p\) and the first graph lacked triangles, its upper bound \((p-1)/2\) and the universal second bound \((N+1)/2\) would make their weighted sum at most \(pN+(p-N)/2<pN\). Hence the first graph has a triangle. Its two mixed length-three equations in the actual step formulas are exactly \(2q=1\) or \(q=2\bmod p\); at \(p=3\) the only real residue is already \(q=2\). Similarly if \(N<p\), a missing second-type triangle would give at most \(pN+(N-p)/2\), again impossible. The respective mixed equations in \(s,1-s\) give \(s=-1\) or \(s=2\bmod N\), also valid at \(N=3\). The same genuine coprimality excludes \(N=p\).

If \(q=p-1\) the first directed moves are identical units: each directed cycle uses at least \(p\) labelled edges, and the two complete parallel cycles attain \(C_R=2\). Hence the weighted inequality requires
\[
         2N+p(N+1)/2\ge pN,\qquad (p-4)N\le p .
\]
Since \(N\ge3\) is odd and coprime to \(p\), this excludes all \(p\ge7\) and leaves only \(N=3\) when \(p=5\). Nothing here proves that the remaining actual cases occur.