# A genuine fixed dihedral-axis parent has a finite marked quotient certificate excluding all sufficiently long hidden reciprocal fillings

**R623 — an exact finite test for one supplied fixed parent; not a universal assertion that its test passes.** Retain the actual complete upper and lower hyperbolic axis exteriors \(\widetilde M\to M\) of the same-source signed reciprocal family, with their actual indicated meridians and longitudes and with the actual order-three deck element. Let \(V=\operatorname{vol}(\operatorname{int}\widetilde M)=3\operatorname{vol}(\operatorname{int}M)\), and supply any certified rational upper bound \(U\ge V\). Define the nonnegative test degree
\[
                 m=\max\{0,\lceil25U/6\rceil-2\}.
\]
Use the fixed actual lower simultaneous peripheral-killing group
\[
              \mathcal P_L=\pi_1(M)/
                           \langle\!\langle\mu,\lambda\rangle\!\rangle ,
\]
with its genuine preferred lower peripheral basis. If \(m<6\), no sufficiently long reciprocal upper filling has hidden positive commensurator in the scope below. Otherwise the following finite sufficient certificate excludes hidden positive commensurator symmetries for **every** sufficiently long reciprocal upper filling of this one actual parent, in all three signed residues:
\[
                 \operatorname{Hom}(\mathcal P_L,S_m)=\{1\}.
\]
Equivalently it suffices that this fixed group have no proper subgroup of index at most \(m\). The statement is conditional on a certified parent volume upper bound and the finite group's test; it does not assert the test passes for an arbitrary actual parent, does not decide actual hidden occurrence from a nontrivial homomorphism, and uses no recognition of the original \(Q\).

## 1. Uniform numerical bound from the genuine positive commensurator

The [actual long nonarithmetic family theorem](poincare-r03-the-actual-six-layer-same-source-hyperbolic-families-are-eventually-nonarithmetic-with-exactly-four-commensurability-classes-per-index.md) and the [actual positive hidden extension theorem](poincare-r03-the-actual-commensurator-of-every-sufficiently-long-dihedral-axis-filling-drills-to-one-of-finitely-many-flexible-cusp-parent-group-extensions.md) apply beyond one common threshold on \(|q|\). For every such genuine reciprocal upper member \(W_q\), its actual positive commensurator \(C_q\) is a discrete lattice containing \(\Gamma_q=\pi_1(W_q)\), and is nonarithmetic (arithmeticity is invariant under lattice commensurability). Its genuine finite quotient orbifold \(O_q=\mathbb H^3/C_q\) is orientable. It has actual volume bounded **below by \(1/25=0.04\)**. Here is a convenient rigorous choice of numerical bound: Marshall and Martin, [*Minimal co-volume hyperbolic lattices, II: Simple torsion in a Kleinian group*, Annals of Math. 176 (2012), 261--301, primary publisher abstract](https://annals.math.princeton.edu/2012/176-1/p04), identify the two smallest covolume lattices in the positive hyperbolic-three-space lattice problem, with covolumes \(0.0390\ldots\) and \(0.0408\ldots\), and both are arithmetic. In particular a nonarithmetic positive lattice has covolume at least the second of these values, which is strictly greater than \(0.04\). We use only the weaker rational \(1/25\), not any rounded equality to either minimal volume. This is a covolume theorem about genuine hyperbolic lattices, not an invocation of classification or recognition of unknown topological manifolds.

The actual long positive-isometry theorem identifies
\[
 N_q=N_{C_q}(\Gamma_q),\quad
 N_q/\Gamma_q=T\rtimes C_2,\quad |T|\text{ odd},\quad 3\mid |T| .
\]
Writing \(n_q=[C_q:N_q]\), the two exact finite covering degrees give
\[
 6n_q\le 2|T|n_q=[C_q:\Gamma_q]
       =\frac{\operatorname{vol}(W_q)}{\operatorname{vol}(O_q)}
       <25V\le25U .
\]
The strict bound also follows from the genuine hyperbolic Dehn-filling volume decrease for the actual closed fillings, as checked in the signed six-layer theorem. Here the quotient volume formula is that of the genuine degree-\([C_q:\Gamma_q]\) hyperbolic orbifold cover, not a numerical volume estimate for a guessed quotient. Thus
\[
             n_q<25U/6,\qquad
             n_q\le\lceil25U/6\rceil-1,\qquad
             n_q-1\le \lceil25U/6\rceil-2.
\]
In a genuine hidden row the [actual six-conjugate exclusion theorem](poincare-r03-the-actual-two-fixed-contacts-of-the-short-core-exclude-the-six-conjugate-hidden-commensurator-row.md) gives \(n_q\ge7\). Hence there are no such rows if the computed degree bound \(m\) is below six.

## 2. Finite exact marked test, without a generic occurrence claim

Suppose a true long hidden row exists. Its real action \(\rho_q\) on the \(n_q\) conjugates of its own \(\Gamma_q\) fixes the distinguished letter on \(\Gamma_q\), and its nontrivial perfect image \(H_q=\rho_q(\Gamma_q)\) therefore embeds in \(S_{n_q-1}\). By [the actual lower peripheral-killing theorem](poincare-r03-every-actual-long-hidden-axis-row-forces-a-nontrivial-finite-perfect-quotient-of-the-fixed-lower-peripheral-killing-group.md), the **same fixed** \(\mathcal P_L\) surjects onto that genuine \(H_q\). By the just-proved bound, \(S_{n_q-1}\) embeds in \(S_m\) by adding fixed letters. Composing supplies a nontrivial homomorphism \(\mathcal P_L\to S_m\). This contradicts the displayed finite certificate. The argument requires no uniform choice of actual finite representation across the long closed recipients, since every possible one factors through the single fixed lower quotient and lies in this one finite permutation degree.

To implement the certificate for a supplied genuine finite marked presentation \(\pi_1(M)=\langle g_1,\ldots,g_k\mid R_1,\ldots,R_l\rangle\), append the two actual peripheral words as relators to obtain a finite presentation of \(\mathcal P_L\). A homomorphism to \(S_m\) is determined by the images of these \(k\) actual generators. There are only \((m!)^k\) such assignments; testing all the displayed relators as equalities of finite permutations is a decision procedure for this exact finite certificate. One can equivalently use genuine low-index subgroup enumeration: if there is a nontrivial action on at most \(m\) letters, at least one orbit has size \(2\le d\le m\), so the point stabilizer in the original group of a letter in that orbit is a proper subgroup of that index. Conversely a proper subgroup of such index gives the nontrivial coset action, and one adds fixed letters if necessary. This proves the asserted equivalent test. It does not require an assumption that a low-index subgroup is normal.

The numerical bound and the finite presentation together make this a finite **sufficient** certificate for one supplied actual parent. No such presentation or certified enumeration for an arbitrary hypothetical \(Q\) has been furnished in this note, and no large computation is claimed performed. A nontrivial finite quotient can obstruct this certificate without establishing existence of a hidden member. \(\square\)
