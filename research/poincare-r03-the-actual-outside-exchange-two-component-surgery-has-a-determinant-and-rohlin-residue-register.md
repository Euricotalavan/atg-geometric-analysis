# The actual outside-exchange two-component surgery has a determinant and Rohlin residue register

**R597 — separate arithmetic of the genuine known-sphere two-component chart.** Suppose an actual simply connected closed oriented source is presented by genuine integral surgery on an oriented two-component link \(J\cup D\) in the independently known sphere. Use its actual preferred coefficients \(n,b\), with \(n\) even on \(J\), and the actual signed linking number \(\ell\). In the application to [the actual outside-second marked reduction](poincare-r03-an-actual-homologically-nonzero-knot-with-a-distance-one-simply-connected-cap-over-an-irreducible-manifold-has-no-local-knot-summand.md), these are \(n=2f\) on the actual known high core \(J\) and the actual integral \(s\)-coefficient \(b\) on the dirty-shadow closure \(D\). This register is conditional on that genuine chart (including its irreducible \(W_2\) guard for the geometric application), not a claim that such a link or any arithmetic row occurs.

Let \(\delta=nb-\ell^2\) be the actual determinant. Then \(\delta=\pm1\) and \(\ell\) is odd. For \(\delta=+1\), \(n\ne0\), \(v_2(n)=1\), \(b\) is odd and has the same sign as \(n\), and every odd prime divisor of \(n\) is \(1\bmod 4\). In this case
\[
         n\equiv 2\,\operatorname{sign}(n)+8\,\operatorname{Arf}(J)
                               \pmod {16}.
\]
For \(\delta=-1\) and odd \(b\), one instead has
\[
                           n\equiv 8\,\operatorname{Arf}(J)
                                  \pmod {16}.
\]
For even \(b\), only determinant \(-1\) is possible and the actual characteristic sublink is empty. At \(n=0\), necessarily \(\ell=\pm1\); if \(b\) is odd at that row then \(\operatorname{Arf}(J)=0\).

The real integral surgery linking matrix is \(M=\left(\begin{smallmatrix}n&\ell\\\ell&b\end{smallmatrix}\right)\). Its cokernel is the actual first homology of the supplied cap, so \(\det M=\delta=\pm1\), forcing \(\ell\) odd. If \(\delta=+1\), then \(nb=\ell^2+1>0\) and \(\ell^2+1\equiv2\bmod8\). Thus \(v_2(n)=1\) since \(n\) is even, and \(b\) is odd and same-signed as \(n\). For an odd prime \(p\mid n\), \(\ell^2=-1\bmod p\) gives an element of order four in \(\mathbb F_p^\times\), so \(p=1\bmod4\). If \(\delta=-1\) and \(b\) is odd, \(nb=\ell^2-1\equiv0\bmod8\), so \(8\mid n\). The zero \(n\) identity and the even \(b\) sign condition follow from the same matrix congruence.

For the actual spin marking, [Kirby–Melvin, *Local surgery formulas for quantum invariants and the Arf invariant*, §1, printed pp.214–215 / physical pp.2–3](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kirbmel2.pdf#page=2) identifies the characteristic sublink vector \(c\) uniquely by \(Mc\equiv\operatorname{diag}(M)\bmod2\): the matrix is unimodular and the actual homology sphere has unique spin structure. Since \(n\) is even and \(\ell\) odd, the second-coordinate coefficient of \(c\) must vanish and the first is \(b\bmod2\). Hence the characteristic sublink really is the given \(J\) if \(b\) is odd and empty otherwise. In the first case its actual capped Seifert surface in the true two-handle trace has self-intersection \(n\) and Arf invariant \(\operatorname{Arf}(J)\), not the Arf of an unspecified link. The signature of the actual trace is zero for \(\delta=-1\), and \(2\operatorname{sign}(n)\) for \(\delta=+1\) by its real positive or negative definite matrix. The actual simply connected source has vanishing Casson invariant (there are no nontrivial ordinary \(SU(2)\) representations) and hence zero Rohlin invariant, by [Ruberman–Saveliev, *Rohlin's invariant and gauge theory, I*, §7, physical pp.28–30](https://arxiv.org/pdf/math/0302131#page=28), which reproves the Casson mod-two theorem for actual IHS; the vanishing for a homotopy sphere is explicit in its introduction. The genuine characteristic-sublink formula of Kirby–Melvin is therefore
\[
                        0\equiv \sigma(M)-n+8\,\operatorname{Arf}(J)
                                              \pmod {16}\quad(b\text{ odd}).
\]
This gives the two marked residues as claimed, including the zero row.

In the actual high-clasp setting, [the genuine framing parity comparison](poincare-r03-the-actual-high-clasp-signs-determine-the-parity-of-the-parallel-companion-framing.md) further identifies \(n/2=f\) modulo two with the half of the true signed high-high linking. Thus if the two actual high signs are opposite then \(4\mid n\), necessarily \(\delta=-1\), and for odd \(b\) the above mod-sixteen row applies. If the high signs agree then \(n\equiv2\bmod4\), and \(\delta=+1\) exactly when \(b\) is odd. These are necessary relations on the actual retained markings. None supplies a shadow class, a definite filling that recognizes the source, or an arbitrary knot surgery classification. \(\square\)
