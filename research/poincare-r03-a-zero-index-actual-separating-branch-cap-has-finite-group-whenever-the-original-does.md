# A zero-index actual separating-branch cap has finite group whenever the original does

Supply the [genuine separating branch and its complementary cap \(X(\mu)\)](poincare-r03-a-genuine-separating-jsj-branch-gives-a-marked-homology-sphere-cap-and-a-longitude-power-quotient.md), and require **zero** actual cycle-port index \(q\), meaning \(H_1(R)/U=\mathbb Z\). Thus there is no added longitude-power relation, and the genuine closed integral homology-sphere group \(\Pi=\pi_1(X(\mu))\) itself is a quotient of the actual block \(Q_i\). Then:
 
* If \(\Pi\) is infinite, the actual original \(\pi_1(Y)\) is infinite.
* If the actual original has finite group, the genuine cap has finite group and \(|\Pi|\) divides \(|\pi_1(Y)|\). In particular, if the actual original is simply connected, this genuine complementary cap is simply connected.

The last conclusion is about the marked fill, not recognition of a standard sphere. The proof does not use residual finiteness of arbitrary closed three-manifold groups. In particular it addresses reducible genuine caps without assuming that a closed cap with trivial group is known topologically.

## 1. An actual infinite prime factor survives the genuine meridian word

The [actual whole-cycle-block graph presentation](poincare-r03-the-actual-cycle-block-peripheral-quotients-transfer-to-the-original-without-killing-attached-jsj-trees.md#1-the-real-graph-quotient-and-original-meridian-exponent) gives a quotient of the actual original of the form
\[
                    \bigl((\mathop{*}_j Q_j)*\langle t\rangle\bigr)
                        \big/\langle\!\langle w\rangle\!\rangle,
               \qquad \langle t\rangle=\mathbb Z,\quad
               \exp_t(w)=\pm1 .
\]
The relation is the actual old meridian in the common trace, with its genuine graph exponent; it is not assigned to any presumed crossing of the named original core.

Suppose an actual prime in the Kneser–Milnor decomposition of the real cap \(X(\mu)\) has infinite group \(H\). Its true group is a retract of \(\Pi\) by van Kampen along the actual decomposing spheres. It is torsion-free: either the genuine prime is \(S^1\times S^2\), or it is orientable irreducible, has \(\pi_2=0\) by the Sphere Theorem, and its noncompact simply connected universal cover is acyclic and hence contractible by Hurewicz and Whitehead. An order-\(p\) subgroup would then have a 3-dimensional classifying space and also nonzero mod-\(p\) cohomology in arbitrarily high degree, impossible. This is exactly the pre-Poincaré argument recorded with the original sources in the [actual weaker no-split comparison](poincare-r03-the-actual-no-split-torus-bank-comparison-already-forces-the-opposite-filling-simply-connected.md#2-infinite-prime-factors-are-torsion-free-and-survive-the-word); it never uses the converse sphere claim.

Project the actual indicated \(Q_i\) through \(\Pi\) onto this \(H\), kill all other \(Q_j\), and keep \(t\) fixed. The quotient of the actual original then surjects onto
\[
                      (H*\langle t\rangle)/\langle\!\langle w_H\rangle\!\rangle ,
                      \qquad \exp_t(w_H)=\pm1 .
\]
Since \(H\) is torsion-free, [Klyachko's ordinary unimodular theorem, Theorem 1, physical pp. 1–2](https://arxiv.org/pdf/math/0406382#page=2) gives a solution of \(w_H=1\) in an overgroup containing \(H\). The relative quotient maps to that overgroup by evaluation, identically on its prescribed copy of \(H\); thus \(H\) embeds in the relative quotient. This exhibits an infinite quotient of the actual original, not just an abstract infinite quotient of the cap.

## 2. Infinite free products of finite prime factors, and finite caps

If \(\Pi\) is infinite with no infinite prime factor, the actual prime free product must have at least two nontrivial finite factors \(F_1,F_2\). It retracts onto their free product \(F_1*F_2\). Genuine normal form makes the latter infinite. The natural map onto \(F_1\times F_2\) injects each finite factor, so its finite-index kernel acts freely on the actual Bass–Serre tree, is free, and has positive finite rank (it is an infinite finite-index subgroup of a finitely generated group). Its characteristic kernels of abelianization reduced modulo arbitrarily large integers are normal in \(F_1*F_2\), and give finite quotient orders tending to infinity. Every such quotient is a quotient of the actual \(\Pi\) and hence of the actual \(Q_i\); their images survive in finite quotients of \(\pi_1(Y)\) by the [true marked finite transfer](poincare-r03-the-actual-cycle-block-peripheral-quotients-transfer-to-the-original-without-killing-attached-jsj-trees.md#2-actual-compact-transfer-and-finite-residuals). Therefore the original is infinite in this remaining case as well.

Finally if the actual original group is finite, both infinite-cap cases are excluded. Apply that same genuine finite transfer to the identity quotient of the now finite \(\Pi\). It embeds into a finite quotient of the original, so \(|\Pi|\) divides the order of the original. If that order is one, the genuine cap group is itself trivial. No conclusion identifies its underlying topological 3-manifold.