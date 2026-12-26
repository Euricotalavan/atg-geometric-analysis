# The actual Möbius–annular two-unknot determinant-plus-one row has a signed Rohlin framing obstruction

**R592 — an exact necessary arithmetic guard in the residual genuine positive-determinant surgery row.** Supply the actual Möbius-plus-annulus two-unknot special covering row of [the true two-port band theorem](poincare-r03-an-actual-mobius-or-annular-special-slit-has-an-exact-two-port-double-bank-and-partial-two-band-recognition.md). Thus its actual simply connected closed oriented source \(Q\) is genuine ordinary integral surgery on its two real unknotted cores in the known sphere, with signed Möbius coefficient \(a\) odd, signed annular coefficient \(b\) even, signed mutual linking \(\ell\), and determinant \(ab-\ell^2=+1\). Then necessarily
\[
                 b\equiv 2\,\operatorname{sign}(a)\pmod{16},
                 \qquad |b|\equiv 2\pmod{16}.
\]
In particular the actual signed annular framing \(b/2\) is congruent to \(\operatorname{sign}(a)\) modulo eight. If \(Q\) is hypothetical nonstandard, \(|a|\ge5\) and \(|\ell|\ge3\); if additionally \(|b|\ne2\), then \(|b|\ge34\) and \(|\ell|\ge13\). These are necessary constraints, not occurrence of arithmetic triples or recognition for the remaining positive-determinant row.

## Proof

The actual surgery linking/intersection matrix of the two genuine attaching handles is
\[
                           M=\begin{pmatrix}a&\ell\\ \ell&b\end{pmatrix}.
\]
Its determinant one and \(a\ne0\) make it definite with actual signature \(2\,\operatorname{sign}(a)\). Since \(ab\) is even, the determinant equation makes \(\ell\) odd. The ordinary spin structure of the actual integral homology sphere boundary has the unique characteristic sublink given by the mod-two vector \(c\) with \(Mc=\operatorname{diag}M\); in this case the matrix over \(\mathbb F_2\) is \(\left(\begin{smallmatrix}1&1\\1&0\end{smallmatrix}\right)\), and its exact solution is \(c=(0,1)\). Thus the true characteristic sublink is **only** the actual annular core unknot, with self-framing \(b\) and Arf invariant zero. This calculation uses the real ordinary surgery presentation, not an oriented surface pairing on the one-sided slit.

Apply [Kirby–Melvin, *The 3-manifold invariants of Witten and Reshetikhin–Turaev for \(\mathfrak{sl}(2,\mathbb C)\)*, Appendix C, Corollary C.5, printed p.543 / physical p.71](https://pmelvin.blogs.brynmawr.edu/files/2021/09/1991KirbyMelvin2.pdf#page=71), the genuine characteristic-sublink surgery formula in the signature-modulo-sixteen convention. Its value here is
\[
                 \mu_{16}(Q)=\operatorname{sign}(M)-b
                    +8\operatorname{Arf}(\text{actual annular core})
                    \equiv 2\,\operatorname{sign}(a)-b\pmod{16}.
\]
The true homotopy sphere \(Q\) has Rohlin invariant zero without assuming it is a known sphere. This is the pre-Poincaré Casson argument: no irreducible \(SU(2)\) representations occur when the actual ordinary fundamental group is trivial, so ordinary Casson vanishes, and its mod-two reduction is the signature-divided-by-eight Rohlin invariant; see [Ruberman–Saveliev, *Rohlin's invariant and gauge theory, I. Homology 3-tori*, introduction, physical p.1](https://people.brandeis.edu/~ruberman/drpapers/casson32.pdf#page=1), which states precisely the homotopy-sphere vanishing and gives the Casson–Rohlin identity. Thus \(\mu_{16}(Q)=0\), proving the signed congruence. The coefficients \(a,b\) have the same sign since their product is \(1+\ell^2\), giving the claimed absolute-value convention as well.

Separately, if \(|a|=1\), first doing surgery on the genuine odd-framed unknot gives an independently known sphere. The second true cap is then a unit-numerator filling in the real meridian–preferred-longitude basis of the image of the other core knot: it has distance one from the actual meridian (its original coefficient of the longitude is one), and its absolute numerator is one since the actual filled \(Q\) has zero first homology. This is a cap of a genuine knot in that intermediate known sphere, whether or not this knot remains unknotted. If it is unknotted the real unit gluing is the known sphere. If it is nontrivial the actual unit reciprocal cap veto for simply connected, hence \(SU(2)\)-cyclic, endpoints used in the [true band recognition theorem, §2](poincare-r03-an-actual-mobius-or-annular-special-slit-has-an-exact-two-port-double-bank-and-partial-two-band-recognition.md) excludes the genuine nonmeridional cap. Thus \(|a|=1\) cannot occur in the hypothetical nonstandard row.

Put \(A=|a|\), \(B=|b|\); their true relation is \(AB=\ell^2+1\). Every odd prime factor of \(AB\) is \(1\bmod4\), since otherwise \(-1\) cannot be a square in its prime field (the actual \(\ell\) is nonzero modulo such a prime). Therefore \(A>1\), odd, implies \(A\ge5\); with \(B\ge2\) the determinant gives \(|\ell|\ge3\). If \(B\ne2\), then \(B\equiv2\bmod16\) leaves \(18\) as the next possibility, but its odd factor \(3\) is forbidden, so \(B\ge34\). Now \(AB-1\ge5\cdot34-1=169\), giving \(|\ell|\ge13\). These bounds do not use a recognition of the residual \(B=2\) case or any claimed realization of equality. \(\square\)
