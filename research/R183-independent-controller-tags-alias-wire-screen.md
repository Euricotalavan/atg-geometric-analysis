# A scoped capacity screen for independent controller tags on an alias wire

Use one actual old spectral price on a finite host, an old physical site \(V\), and two nonempty old controller sets \(S_1,S_2\), possibly overlapping. Tags are separate basis slots even at shared sites. Let \(M_i=M_V(S_i)\) be the Chessa coincident capacity. Two formal output ports fold at V but are acted on by **independent full permutations** \(\pi_i\in\mathfrak S_n\), where the \(\pi_i\) tag is present on exactly \(S_i\). On the dimension-\(D\) binary connection between these ports the folded tensor is
\[
 F_n=\sum_{\pi_1,\pi_2} e_{\pi_1}^{\otimes S_1}\otimes e_{\pi_2}^{\otimes S_2}
              \otimes \sum_{w\in[D]^n}e_{\pi_1w}\otimes e_{\pi_2w}.
\]
The final two factors occupy two retained slots at the common V. Define
\[
 L_n=J(F_n)-[W(S_1)+W(S_2)]\log(n!).
\]
In these physical units,
\[
 2\max(M_1,M_2)\log D
 \ \le\liminf_n L_n/n
 \ \le\limsup_n L_n/n
 \ \le 2(M_1+M_2)\log D.                                   \tag{1}
\]
In particular the straightforward independent-tag normalized cost cannot itself certify a freely merged output-port label when either old capacity is positive.

**Lower bound.** Group \(F_n\) by \(\pi_2\). In each branch without the \(\pi_2\) tag, undo the fixed permutation \(\pi_2\) in the second output slot by a local map. Its coefficient tensor now is the \(S_1\) single-controller coincident twist; every branch has the same price. The Reveal block inequality [Chessa v1 Lemma 3 proof, pp. 6–7](https://hexagonmath.org/pdf/2612.04680v1#page=7) therefore adds at least \(W(S_2)\log(n!)\). This argument does not require disjoint controllers or moving the two output slots to distinct physical sites. After subtracting both baselines, the \(S_1\) twist remains. Reverse the roles and use [Chessa v1 Theorem 1](https://hexagonmath.org/pdf/2612.04680v1#page=4) for the two limits.

**Upper bound.** Take the product of the two separate coincident twist tensors,
\(\sum_{\pi_i}e_{\pi_i}^{\otimes S_i}\otimes\sum_{w_i}e_{\pi_iw_i}\otimes e_{w_i}\).
Contract their two unpermuted word slots against the local equality pairing at the single site V. The result is exactly \(F_n\). Multiplicativity, monotonicity, the same controller widths, and the two separate limits prove the upper bound. In particular if one capacity is zero, (1) gives an actual normalized limit equal to twice the other. If \(S_1=S_2\), the relative reindexing \((\pi_1,\pi_2)\mapsto(\pi_1,\pi_2\pi_1^{-1})\) is available at every common label site, so one group coordinate splits off as a pure dummy diagonal; then the ordinary single-controller limit is exact instead of the sum upper.

**Scope.** This is a statement about this pair of independent, fully recorded lists and their specified normalization. It does not preclude correlated lists, a different overlapping-controller construction, or an extracted spectral point which happens to evaluate below the normalized twist on the alias wire. A positive upper-functional value is not a positive lower bound on an arbitrary extension. In particular this is not an impossibility theorem for three-apartment pricing or for tripod products.
