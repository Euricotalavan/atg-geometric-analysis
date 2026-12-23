# Exact complete finite-target compiler via conjugacy of the true return permutation

Use the genuine six-hit reciprocal figure-eight branch and [the independently verified original-group compiler](poincare-r03-native-figure-eight-direct-fundamental-group-finite-phase-compiler.md) for the whole original \(\pi_1(M)\). This companion is an exact finite decision procedure for **every marked primitive phase and every representation into a fixed prescribed finite family of target groups**. Its finite state is not a product over arbitrarily selected individual matrix seeds. It does not assert that any chosen family covers every phase, or that absence of a finite image identifies a manifold.

## 1. Finite relation corpus and exact phase state

Fix one finite group \(G\), a winding \(q\), and one actual sign triple \(k=\pm q\), \(n=\pm4q\), \(\tau=\pm1\) in the genuine return \(\psi=\operatorname{Ad}_{v_0^n}\phi_0^\tau\). For each \(\gamma\ne1\) in \(G\) put
\[
 K_\gamma=\{(p,t)\in G^2:[t,p^{-1}]=\gamma\}.
\]
It suffices to take one representative per \(G\)-conjugacy class of \(\gamma\), since allowing all pair seeds and conjugating all three generator images together preserves the original equations. No nontrivial representation of the actual IHS group can have \(\gamma=1\): the second square equation then makes \(J=1\), whence \(H=p\), \(A=p^2\), and \(p,t,A\) generate an abelian image of a perfect group.

Precompute a relation \(E_k(\gamma)\subseteq K_\gamma^2\) of admissible lower and upper pairs as follows. For \((p,t)\in K_\gamma\) run through every \(H\in G\), set
\[
 A=H^2,\qquad D=A(H\gamma^{-1})^{-2},
\]
retain the case if \(H=D^kp\), and record the pair of pairs
\[
 \big((p,t),(A^{-1}pA,\ A^{-1}DtA)\big)
\]
if its second pair belongs to \(K_\gamma\). This is exactly the set of simultaneous evaluations satisfying both genuine meridian relations, \(A p' A^{-1}=p\), and \(D=A t' A^{-1}t^{-1}\). The output image is nontrivial since it contains the evaluated nonidentity \(\gamma\). There is no requirement that \(A\) belong to the image of the page group. Computing the relation costs at most \(|G|\) candidates per lower pair; it avoids an unrelated search for conjugators.

Let \(T_L,T_R,T_{\psi^{-1}}\) be the literal word-evaluation permutations of \(K_\gamma\) (all three based automorphisms fix \(v_0\) exactly). Denote \(U=T_{\psi^{-1}}\). For the sequential phase \(\theta\), let \(P_\theta\) be its permutation of \(K_\gamma\). The initial page evaluation \(e\) is arbitrary in \(K_\gamma\); its lower and upper pairs at \(\theta\) are
\[
     P_\theta(e),\qquad P_\theta(U(e)).
\]
Consequently **some** original-group representation into this complete target, at this phase and commutator class, exists exactly when the graph of the permutation
\[
                C_\theta=P_\theta U P_\theta^{-1}
\]
meets \(E_k(\gamma)\). This criterion keeps the common physical page basis. In particular it does not independently conjugate the two pairs and thereby erase constraints on the single stable image \(A\).

## 2. Exhaustive same-marking compiler and a precise limitation

Take the simultaneous tuple of \(C_\theta\)'s over the selected finite groups, nonempty \(K_\gamma\)'s and allowed sign triples. Start with the tuple of the \(U\)'s and apply conjugation by \(T_L,T_R,T_L^{-1},T_R^{-1}\) componentwise. Breadth-first closure of this finite set is exact: the literal L/R generators realize every orientation-preserving based boundary-fixed phase, including the integral boundary turn. Each transition conjugates a **permutation of all seeds in its component**, so no distinct branches of the same phase can be mistaken for independent seed choices. For a reversed boundary orientation, the fixed move \(I:(p,t)\mapsto(tpt^{-1},t^{-1})\) carries \(K_\gamma\) bijectively to \(K_{\gamma^{-1}}\); apply it to both coordinates of the recorded graph at readout and test the corresponding \(E_k(\gamma^{-1})\). If \(\gamma^{-1}\) was not chosen as a representative, carry both coordinates by a single explicit simultaneous \(G\)-conjugation to its chosen representative. Every actual reversed phase is an orientation-preserving one followed by this \(I\). Include both first-curve orientations, either directly in the L/R orbit or by evaluating the \((L R^{-1})^3\) readout, and all still-unregistered sign triples.

The state action of a boundary turn is trivial: it is simultaneous conjugation by the constant \(\gamma\) on its component, and every return and transition permutation commutes with that operation. Thus the state action already factors through the ordinary integral \(\mathrm{SL}_2(\mathbb Z)\) phase action. Terminal shear invariance of the *readout* is an independent exact fact: replacing the two completions by \(t\mapsto t p^j,\ t'\mapsto t'(p')^j\) preserves \(\gamma,D\) when \(A p' A^{-1}=p\), so it preserves the full original witness. Together with the boundary-turn fact, this makes the readout depend only on the oriented primitive first column, with the stipulated boundary orientation and sign triple. No congruence quotient of \(\mathrm{SL}_2(\mathbb Z)\) is presumed.

A finished closure proves all phase coverage for that declared family only if every reached state screens every relevant mark/sign (some chosen group and commutator class may differ by state and sign). Otherwise a recorded missed phase certifies the lack of a nontrivial representation of the genuine presentation into **any of the selected targets** at that mark/sign. Such a miss necessarily recurs at arbitrarily large page norms: append \(R^{Nj}\) just before the optional orientation readout, with \(N\) the lcm of the chosen group orders. It acts as the identity on every \(K_\gamma\) by Lagrange, and replaces the first integral column \(x\) by \(x+Nj\,t\), still primitive in the same basis. Its \(|\det(x+Nj\,t,F(x+Nj\,t))|\) is unbounded because the quadratic leading coefficient is \(N^2\det(t,Ft)\ne0\) for the true trace-three monodromy. A miss is not an example of a simply connected native manifold. A partial or capped search that has not established the stated closure cannot replace this exact finite criterion.
