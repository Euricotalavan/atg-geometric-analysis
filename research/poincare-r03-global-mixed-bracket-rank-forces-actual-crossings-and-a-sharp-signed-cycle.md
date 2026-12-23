# Mixed bracket rank bounds actual crossings and gives a signed equality cycle

Keep the genuine onto Heegaard marking and integral homology sphere of the [actual equivariant intersection theorem](poincare-r03-global-marked-equivariant-intersection-has-leading-matrix-commutator.md), §§1–3. For two actual free common-kernel classes, let \(W,Z\) be their normalized coinvariant matrices modulo integral scalars. Suppose that the rank over \(\mathbb Q\) of their mixed bracket \(ZW-WZ\) is \(r>0\). Then any transverse representatives on the original surface have at least \(2(r+1)\) geometric intersections, counted by pairs of parametrized visits. At equality their actual lifted signed coefficient array, after discarding empty rows and columns, is supported on exactly one alternating bipartite cycle with \(2(r+1)\) entries. This statement constrains a supplied pair of true curves and says neither that equality occurs nor that any representative is simple.

## 1. Real crossings and balanced rows and columns

Choose compact closed lifts \(c,d\) of the two transverse loops in the actual joint-kernel cover. For finite-support indices \(u\in F_A,\ v\in F_B\), put
\[
                    C_{uv}=c\cdot (u,v)d.
\]
Every actual transverse crossing of the two parametrized loops downstairs lifts, for its specified visit on \(c\), to one intersection with precisely one deck translate of the specified visit on \(d\). The original sign is preserved. This also counts two different prescribed visits separately if they are at the same physical point. Thus the actual geometric count is the sum over all deck translates of the **unsigned** intersection counts, and is at least \(\sum_{u,v}|C_{uv}|\). Equality in that inequality means no signed cancellations in any entry. The \(\Lambda\)-array has finite support by compactness and proper deck action. Its row sums and column sums are zero by the actual one-factor cover margins of the cited theorem.

These zero sums also give the exact identity \(\Lambda(c,d)=\sum C_{uv}(u-1)(v-1)\), with the two factors regarded in their actual respective group rings. The mixed leading tensor is therefore \(\sum C_{uv}[u]\otimes[v]\). If \(X\) has columns \([u]\) and \(Y\) has columns \([v]\), over just the nonzero rows and columns, its matrix is \(XCY^{\mathsf T}\). Integral normalization of this tensor does not change its rank, so the actual bracket rank \(r\) is at most \(\operatorname{rank}_{\mathbb Q}C\).

Let \(m,n\) be the numbers of nonzero rows and columns. Balance supplies one nontrivial rational dependence in each direction, hence
\[
                    r\ \le\ \operatorname{rank}_{\mathbb Q}C
                    \ \le\ \min(m-1,n-1).
\]
Each nonzero row of an integral balanced array has total absolute value at least two, and each nonzero column does also. The geometric intersection count is therefore at least \(2\max(m,n)\ge 2(r+1)\). The use of a signed homological pairing does not replace the geometric count by its signed total.

## 2. Exact equality support

If the geometric count is \(2(r+1)\), the inequalities force \(m=n=r+1\) and no cancellation in any array entry. Every nonzero row and column has absolute sum exactly two, so its only nonzero entries are one \(+1\) and one \(-1\). On the actual rows and columns, join a row vertex to a column vertex precisely at a nonzero entry, marking its sign. This is a disjoint union of bipartite cycles with alternating signs. In a component with \(a\) rows and \(a\) columns the matrix has rank \(a-1\): the two column entries at every row impose equality of those two column variables in the kernel, and the component cycle connects all of them. Thus if there are \(h\) components the full rank is \(m-h\). Since it is at least \(r=m-1\), there is exactly one component. Its \(2(r+1)\) entries each correspond to one actual crossing with the specified single lift and sign, as claimed. Changing the chosen lifts permutes the deck row and column labels and does not change this structure. In particular bracket rank one requires at least four true contacts, rank two at least six, and the signs in either equality case are encoded by a single cycle.