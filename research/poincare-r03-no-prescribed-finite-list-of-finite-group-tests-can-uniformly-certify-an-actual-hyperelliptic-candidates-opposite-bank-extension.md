# No prescribed finite list of finite-group tests can uniformly certify an actual hyperelliptic candidate's opposite-bank extension

**R610 — finite nonnilpotent-quotient strengthening of the exact opposite-meridian counterexample.** Fix the actual standard known-sphere splitting \(S^3=A\cup_S B\), \(g\ge3\), genuine common hyperelliptic class \(h\), and actual \(B\)-meridian \(\beta_3\) of [the exact odd-degree nonextension construction](poincare-r03-an-actual-one-bank-hyperelliptic-class-can-equal-the-known-common-class-at-arbitrary-finite-levels-yet-fail-opposite-bank-extension.md). Given any prescribed finite collection of characteristic finite quotients of \(G=\pi_1(S)\), any finite collection of homomorphisms \(q_i:F_B=\pi_1(B)\to Q_i\) with finite target groups, and any finite Johnson truncation depth \(N\ge1\), there is a genuine actual \(A\)-extendible hyperelliptic class \(h'\) on this same splitting that does not extend over \(B\), but:

* \(h'\) and the genuine common \(h\) induce identical outer actions on every indicated characteristic finite surface quotient and on \(G/\Gamma_{N+1}G\);
* for **every** actual based \(B\)-meridian loop \(\beta\) (indeed every element of the actual \(B\)-kernel), the image \(q_i(j_B(h'\beta))\) is identity for all the supplied maps, where \(j_B:G\to F_B\) is the actual inclusion;
* the actual \(j_B(h'\beta_3)\) is nonetheless nonidentity, and can be chosen to be detected in an ordinary nilpotent quotient of \(F_B\) at the exact next level after an arbitrarily high odd first closed Johnson degree of the true product \(h h'\).

In particular, there is no uniform upper bound on the order of a finite group needed to detect failure of this actual candidate's opposite meridian-kernel preservation, even on the same fixed known sphere. This is a finite predetermined test obstruction, not an obstruction to testing a particular supplied candidate by ordinary free-group reduction, nor a statement about all finite groups simultaneously.

## Proof

For each finite target \(Q_i\), take the characteristic subgroup
\[
          K_i=\bigcap_{\phi\in\operatorname{Hom}(G,Q_i)}\ker\phi.
\]
Since \(G\) is finitely generated, the set of homomorphisms to a fixed finite group is finite. Precomposition by any automorphism of \(G\) permutes that set, so \(K_i\) is characteristic. Its quotient embeds in the finite product of the indicated target groups, hence is finite. Intersect all these subgroups with the characteristic kernels of every prescribed finite surface quotient, using \(K=G\) if no such condition is supplied. Then \(K\) is characteristic of finite index, \(P=G/K\) is finite, and every \(q_i\circ j_B:G\to Q_i\) factors through \(P\), because it was among the indicated homomorphisms. Every prescribed characteristic quotient map also factors through \(P\).

From the exact opposite-meridian theorem take its two fixed actual \(A\)-extendible bordered Torelli preimages \(u,v\) with integral first Johnson wedges
\[
 a_1\wedge a_2\wedge b_2,\qquad a_1\wedge a_2\wedge a_3,
\]
where \(a_i,b_i\) are its actual complementary meridian homology bases. Capping gives actual surface classes. Since \(K\) is characteristic, their induced outer actions on \(P\) are well-defined. The finite group \(\operatorname{Out}(P)\) supplies a positive integer \(D\) divisible by both these action orders. Replace the two actual bordered lifts by \(u^D,v^D\). Their first Johnson derivations are exactly \(D\) times the original \(D_d,D_e\), by additivity on Torelli, and their capped outer actions on \(P\) are identity.

For any odd \(m\ge N\), put \(f^\partial_1=v^D\), \(f^\partial_{k+1}=[u^D,f_k^\partial]\), and use the actual capped \(f=f_m\). The actual bordered Johnson bracket calculation from the cited construction gives
\[
 f_m^\partial\in J_m^\partial,\quad
 \tau_m^\partial(f_m^\partial)=D^m \operatorname{ad}_{D_d}^{\,m-1}(D_e).
\]
Every word still genuinely extends over the original \(A\). Put \(h'=f h f^{-1}\), a genuine actual \(A\)-hyperelliptic class, and \(t=h h'=[h,f]\). The integral projection on the fixed actual opposite meridian is now
\[
    \operatorname{gr}(j_B)\tau_m^\partial([\widetilde h,f_m^\partial])(b_3)
                       =2D^m\operatorname{ad}_{A_1}^{\,m}(A_2)\ne0
\]
in degree \(m+1\) of the actual free handlebody group. Here \(\widetilde h\) is the same disk-fixing bordered lift in the cited construction, and \(A_i=j_{B*}(a_i)\) the actual homology basis of \(B\). The coefficient of the tensor word \(A_1^m A_2\) is \(2D^m\ne0\). Exactly the same actual-meridian and closed inner-ambiguity argument in that theorem proves \(t\in J_m^c-J_{m+1}^c\) and shows that \(j_B(h'\beta_3)\) is nontrivial even modulo \(\Gamma_{m+2}F_B\). In particular the new candidate does not extend over the true \(B\).

All the actual words \(f\) induce identity in \(\operatorname{Out}(P)\), since both capped powered generators do. Thus \(\overline{h'}=\bar h\) in that outer group. Equality also holds on every specified characteristic finite quotient: even without asserting a map between arbitrary full outer groups of the finite quotients, an original automorphism inducing an inner action on \(P\) induces an inner one on each prescribed coarser characteristic quotient. Likewise \(t\in J_m^c\subset J_N^c\) gives the prescribed ordinary Johnson agreement.

For the arbitrary maps \(q_i:F_B\to Q_i\), choose based representatives of the original classes \(h',h\) on \(G\). Their induced automorphisms on the characteristic \(P\) differ by conjugation by an element of \(P\); changing the chosen based representatives only changes such conjugations. For every \(\beta\in\ker j_B\), its actual image under \(h\) has trivial \(B\)-image because the reference \(h\) genuinely extends over \(B\). Therefore its \(q_i\circ j_B\) image is trivial. Since \(q_i\circ j_B\) factors through \(P\), the image of \(h'(\beta)\) is conjugate to that same trivial element, proving the second assertion. This correctly handles the fact that the arbitrary \(Q_i\)-tests need not individually be characteristic or admit mapping-class actions.

For any positive integer \(M\), there are finitely many isomorphism types of finite groups of order at most \(M\) (use their finite multiplication tables), and finitely many homomorphisms from the finitely generated \(F_B\) to each. Include them all in the prescribed list. The candidate just constructed passes all of those \(B\)-kernel tests, even for every actual meridian, yet fails the actual opposite-bank extension. Thus no uniform finite order bound suffices. The true nonidentity element of the free group can of course be detected by *some* finite quotient, by residual finiteness, or directly by free-word reduction. The family varies with the test list and depth; no fixed nonidentity element invisible in all finite quotients is claimed. \(\square\)
