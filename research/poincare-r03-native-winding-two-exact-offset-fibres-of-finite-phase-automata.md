# Exact offset fibres of any genuine winding-two finite-phase automaton

In the [actual winding-two Casson-aligned chart](poincare-r03-native-figure-eight-single-page-framing-casson-sign-calibration.md), keep the fixed sign \(k=2\epsilon\), with true untwisted return inverse \(\phi_0^{-1}\) in the [based original-group compiler](poincare-r03-native-figure-eight-direct-fundamental-group-finite-phase-compiler.md). Use its actual common peripheral \(v_0=[T,X^{-1}]\) and the exact phase moves \(L:(X,T)\mapsto(X,TX)\), \(R:(X,T)\mapsto(TX,T)\) and their inverses. Fix any finite family of exact finite-target evaluation tests in this chart, with its genuine deterministic simultaneous orbit as in the [complete finite-target compiler](poincare-r03-native-original-group-complete-finite-target-return-permutation-compiler.md). No assumption is made that the family covers all physical phases. This note computes exactly the possible **integer** offsets \(b_0\) of phases reaching each finite state after adjoining at most six auxiliary states. In particular it makes it possible to combine an exact allowable offset list with the finite automaton's misses without searching only short phase words.

## 1. Six affine register permutations, with exact integer edge increments

The offset \(b_0\) is the one in the [genuine semisimple dihedral model](poincare-r03-native-figure-eight-winding-two-semisimple-dihedral-detects-all-but-finitely-many-offsets.md), §1. Write the three types of generating pairs in the infinite dihedral group \(\langle r,S\mid S^2=1,\ SrS=r^{-1}\rangle\) as
\[
 A_j=(r,r^jS),\qquad B_j=(r^jS,r),\qquad C_j=(r^jS,r^{j+1}S).
\]
The three model seeds are \(A_0,B_0,C_0\); all pairs shown have the same exact peripheral \(r^2\). The subscripts here are integer reflection offsets, not congruence classes. Direct multiplication, using the genuine based moves above, gives
\[
\begin{array}{c|ccc}
 & A_j & B_j & C_j\\ \hline
 L & A_{j-1} & C_j & B_j\\
 R & C_{j-1} & B_{j+1} & A_{j+1}\\
 U=\phi_0^{-1} & B_{j-1} & C_{j-1} & A_{j+2}
\end{array}
\]
where \(U\) is the literal evaluation \((T^{-1}X,TX^{-1}T)\). The inverses of the first two rows also have a type permutation and one additive integer per type. Denote the permutation and increment of a single move \(g\in\{L,R,L^{-1},R^{-1}\}\) by \(p_g\) and \(c_g\); denote those of \(U\) by \(p_U,c_U\).

After a phase word, let \(\pi\in S_3\) be its permutation of the three types and let \(\delta_i\) be its integer shift on initial type \(i\). Thus for every initial integer \(j\) the result is type \(\pi(i)\) with subscript \(j+\delta_i\). The next move \(g\) updates \(\pi\) to \(p_g\pi\) and adds \(c_g(\pi(i))\) to \(\delta_i\). It is essential that the upper evaluation of the **untwisted** return in a phase is obtained by applying the **same phase moves**, starting from the fixed \(U\)-transformed seed; the order is not reversed. Hence the initial type \(i\) whose lower and upper first letters both are reflections is determined solely by terminal \(\pi\): it is the unique \(i\) with \(\pi(i),\pi(p_U(i))\in\{B,C\}\), because \(p_U\) is a three-cycle. The two integer subscripts at that terminal state are exactly \(\delta_i\) and \(c_U(i)+\delta_{p_U(i)}\), and therefore
\[
                       b_0=c_U(i)+\delta_{p_U(i)}-\delta_i.
\]
This is before the actual twist correction, which remains exactly \(b=b_0-32\epsilon\) in this fixed chart. This calculation uses the actual selected marking; it does not identify unrelated orientation seeds or replace the fixed return by an unmarked one.

## 2. An exact coset at each terminal state, not just a necessary congruence

Take the synchronized finite-target graph and form the product with the same phase permutation \(\pi\in S_3\), starting at the true initial finite state and \(\pi=1\). Retain the full reachable component \(\mathcal G\); the original phase labels act on each factor, so \(L,R\) and their inverses give reversible directed edges. At any chosen terminal vertex \(v\), obtain \(i\) from its stored \(\pi\) as above. For this \(i\) weight a directed edge \(e\) of move \(g\) issued from a vertex with permutation \(\pi_e\) by
\[
     w_i(e)=c_g(\pi_e(p_U(i)))-c_g(\pi_e(i)).
\]
The reverse edge has the negative weight. For any path to \(v\), its total weight is \(\delta_{p_U(i)}-\delta_i\) under the actual lifts, by the elementary update row.

Fix a spanning tree of the underlying finite connected graph, with tree path \(P_u\) from the start to \(u\), and put \(a_i(u)=w_i(P_u)\). Compute the nonnegative gcd \(d_i\) of all integers
\[
                   a_i(u)+w_i(e)-a_i(u') \qquad(e:u\longrightarrow u').
\]
If they all vanish, use \(d_i=0\) and \(d_i\mathbb Z=\{0\}\). Every closed walk at the start has weight in \(d_i\mathbb Z\), by summing this formula and telescoping. Conversely each integer in the generating list is literally the weight of \(P_u\,e\,P_{u'}^{-1}\), a based loop returning both the finite tests and the type permutation to their initial state. Inverses and concatenation realize all integral combinations, hence the whole subgroup \(d_i\mathbb Z\). Comparing an arbitrary start-to-\(v\) path with \(P_v\) by a reverse traversal proves exactness:
\[
       \{b_0\text{ at }v\}=\bigl(c_U(i)+a_i(v)\bigr)+d_i\mathbb Z.
\]
A base path and Bézout combinations of those literal loops also reconstruct a phase word for every offset in the coset. The graph is finite and the procedure needs only integer arithmetic. A boundary turn was included in the actual \(L,R\) generators from the outset; a terminal shear need not be collapsed in the graph. In particular the calculation does not depend on choosing shortest representatives for primitive slopes.

As a scoped application, compare a finite family of actual original-group witnesses at its reachable vertices to any certified exception offset list from an independent test. A vertex which has no witness in that family requires attention only if its exact \(b_0\) coset intersects that list. If every no-witness vertex has empty intersection, the **combined tests** exclude all phases of the fixed marked chart; otherwise the intersecting vertices are genuine finite-test misses for these models, not actual examples and not obstructions to other representations. The theorem alone does not supply the test family, prove empty intersection, or assert a case of original recognition.