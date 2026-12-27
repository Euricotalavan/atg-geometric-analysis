# A genuine cyclic-prime-power branched compact fibre with mixed inertia has an exact mod-prime monodromy polynomial

**R622 — actual mixed-inertia surface register.** Let \(F\to S\) be a genuinely supplied connected oriented cyclic \(N=p^e\)-fold branched cover of compact connected orientable surfaces, both with exactly one boundary circle. Here \(p\) is prime, \(e\ge1\), and all branch values are genuine interior points. The actual positive homeomorphism \(\psi\) of \(F\) commutes with the selected deck generator and descends to the genuine positive homeomorphism \(\varphi\) of \(S\). Its actual permutation of the branch values has cycles \(C\), of lengths \(b_C\). The inertia order at each point in a cycle is \(p^{e-j_C}\), \(0\le j_C\le e-1\). Write \(h\) for the genus of \(S\), \(A=\varphi_*\), \(B=\psi_*\) on actual first homology over \(\mathbb F_p\). Then
\[
 \boxed{\quad \det(XI-B)=\det(XI-A)^N\,
 \frac{\displaystyle\prod_C(X^{b_C}-1)^{N-p^{j_C}}}
 {(X-1)^{N-1}}\quad}
\]
in \(\mathbb F_p[X]\). This includes partial ramification, arbitrary actual branch permutation cycles, and positive lower genus. As a deck module, write \(R=\mathbb F_p[s]/s^N\), \(s=t-1\) for the selected actual generator. There is at least one genuine full-order branch value \(b_0\), and
\[
 H_1(F;\mathbb F_p)\cong R^{2h}\oplus
 \bigoplus_{i\ne b_0} R/(s^{N-p^{j_i}}),
\]
where the second sum is over branch values other than the selected \(b_0\), and the inertia at value \(i\) has order \(p^{e-j_i}\). The splitting is for the deck module, not necessarily the monodromy. For \(e=1\) this recovers [the genuine prime-fibre formula](poincare-r03-a-genuine-cyclic-prime-branched-compact-fibre-over-any-genus-has-an-exact-mod-prime-monodromy-polynomial.md).

## 1. Actual branched-chain computation

Delete small open disks about the genuine branch values and all their genuine lifted disks. This gives an ordinary connected cyclic \(N\)-cover \(F^\circ\to S^\circ\), classified by its actual deck character \(\chi:\pi_1(S^\circ)\to C_N\). As in the prime case one may work with deleted points for naturality of the monodromy; the chosen compact disk-deleted models and genuine covering spines compute those same homology groups. The actual maps preserve \(\chi\), since the supplied return commutes with the selected deck generator. The true sole boundary circle of \(S\) has connected degree-\(N\) preimage, so its character is a generator. By the actual punctured surface relation, its image in the abelian target is minus the sum of the genuine branch-meridian characters (the handle commutators vanish). Therefore some branch meridian has character prime to \(p\). This proves that at least one full-order branch value exists, and choose such an actual \(b_0\).

Using the same actual lower spine of \(2h\) handle loops and the individual branch meridians, the lifted chain has \(C_1=R^{2h+b}\), \(C_0=R\), where \(b\) is the number of branch values. Its differential is \(\partial e_i=t^{\chi_i}-1=s q_i\), with \(q_{b_0}\) a unit. For \(i\ne b_0\) set \(d_i=e_i-q_iq_{b_0}^{-1}e_{b_0}\). The kernel of this actual lifted differential is
\[
 \bigoplus_{i\ne b_0}R d_i\oplus\mathbb F_p s^{N-1}e_{b_0}.
\]
If a branch character has order \(p^{e-j_i}\), write \(\chi_i=p^{j_i}u_i\) with \(u_i\) prime to \(p\). Then \(t^{\chi_i}-1=s^{p^{j_i}}\) times a unit of \(R\), so \(q_i\) is divisible by \(s^{p^{j_i}-1}\).

The real branch rim over value \(i\) consists of \(p^{j_i}\) separate rim circles of degree \(p^{e-j_i}\), each capped by its actual ordinary rotation disk. An accessed lifted attaching chain is, up to coherent orientation and deck translate,
\[
 \left(\sum_{\ell=0}^{p^{e-j_i}-1}t^{\ell\chi_i}\right)e_i
   = (t^{\chi_i}-1)^{p^{e-j_i}-1}e_i,
\]
the equality because the characteristic is \(p\). This chain is a unit times \(s^{N-p^{j_i}}e_i\). The real set of \(p^{j_i}\) rim lifts is precisely the orbit of this chain under the selected deck action, with stabilizer the actual cyclic inertia. Their \(\mathbb F_p\)-span is its \(R\)-span, so their exact simultaneous cap relations are the indicated principal-ideal multiples. The full \(b_0\) cap kills \(s^{N-1}e_{b_0}\). Each other branch ideal then kills precisely \(s^{N-p^{j_i}}d_i\), since in the changed basis its additional \(e_{b_0}\)-term is divisible by \(s^{N-1}\), using the divisibility of \(q_i\) above. No handle is capped. Thus the asserted module \(M=H_1(F;\mathbb F_p)\) follows from the actual cap chain relations.

## 2. Actual invariant subquotients and mixed branch orders

The genuine ordinary homology projection of \(F^\circ\to S^\circ\) factors through \(M\) over \(\mathbb F_p\): each real capped rim projects to \(p^{e-j_i}\) times the corresponding lower branch meridian, zero modulo \(p\) because every actual branch order is at least \(p\). Its augmentation description on the genuine covering chain gives the natural identification
\[
 M/sM\ \cong\ \ker\left(\overline\chi:H_1(S^\circ;\mathbb F_p)\to\mathbb F_p\right).
\]
Indeed the images of the \(d_i\) are \(e_i-\overline{\chi_i}\,\overline{\chi_{b_0}}^{-1}e_{b_0}\), a basis of this kernel. This is equivariant for the actual maps on the surfaces, whether or not they preserve the chosen spine. In particular a partial-order branch meridian (\(j_i>0\)) is literally in this kernel and is precisely the augmentation image of its corresponding \(d_i\).

For \(0\le l\le N-2\) use the actual surjection by multiplication by \(s^l\),
\[
 M/sM\longrightarrow s^l M/s^{l+1}M .
\]
The module calculation proves that its kernel is exactly the span of the augmentation classes of those \(d_i\) for which \(N-p^{j_i}\le l\). Such indices necessarily have \(j_i>0\), because full-order summands have length \(N-1\) and \(l<N-1\). Hence under the preceding *natural* identification its kernel is exactly the actual lower branch-meridian span for those partial-order values with \(N-p^{j_i}\le l\), not a span of auxiliary unmarked handles. It is a union of genuine permutation cycles, since the supplied homeomorphism preserves actual inertia order. Its action is the ordinary permutation of those positive meridians.

On the whole \(H_1(S^\circ;\mathbb F_p)\) the exact sequence with kernel the actual full branch-meridian span and quotient \(H_1(S;\mathbb F_p)\) gives characteristic polynomial \(\det(XI-A)\prod_C(X^{b_C}-1)\). Positivity ensures the actual permutation on coherently oriented branch meridians, and the sole old boundary ensures their linear independence. The preserved nontrivial character \(\overline\chi\) has trivial one-dimensional quotient, so the monodromy polynomial of \(M/sM\) divides this product by \(X-1\). Removing the just-described kernel of multiplication by \(s^l\) therefore gives, on the \(l\)-th layer,
\[
 \det(XI-A)\,
 \frac{\displaystyle\prod_{C:\,N-p^{j_C}>l}(X^{b_C}-1)}{X-1}.
\]
At least one full-order value guarantees the numerator has a surviving cycle for every indicated \(l\). This argument is independent of any invariant basis or complete reducibility.

Finally the genuine transfer on the ordinary cover \(F^\circ\to S^\circ\), followed by the actual cap homology map to \(M\), sends a lower spine loop to the sum of all its lifted edges, i.e. the chain \(s^{N-1}e_i\). All actual branch meridians map to zero, since their earlier cap ideals have exponents at most \(N-1\); the handle transfers become the \(2h\) independent classes \(s^{N-1}d_i\). Thus it gives the natural monodromy-equivariant isomorphism from \(H_1(S;\mathbb F_p)\) onto the last layer \(s^{N-1}M\), exactly as in the genuine prime formula. This last layer has polynomial \(\det(XI-A)\).

Since the actual monodromy is \(R\)-linear, the filtration \(M,sM,\ldots,s^{N-1}M,0\) is invariant. Multiplying the last polynomial and the \(N-1\) intermediate polynomials gives the displayed formula: each branch cycle \(C\) survives precisely \(N-p^{j_C}\) intermediate layers. This proves the full mixed-inertia register, including when a branch permutation has length divisible by \(p\). It is a statement over the indicated prime field for the actual supplied surface covering and maps only. \(\square\)
