# A supplied named Heegaard-core mark on an actual lens filling fixes the unknot denominator and recognizes the source

**R555, a genuine homological mark on a real genus-one splitting.** Let \(Y\) be an oriented integral homology three-sphere of framed instanton rank one and let \(K\subset Y\) be an actual knot. Suppose the genuine preferred \(\epsilon p/q\)-filling \(Z=Y_{\epsilon p/q}(K)\), with \(p>1,\ q\ge1,\ \gcd(p,q)=1,\ \epsilon=\pm1\), is supplied with an actual genus-one splitting into two solid tori. Choose a **named actual core** \(C\) of either of these solid tori, not merely an arbitrary generator of the cyclic homology. Assume the actual filling dual \(K^*\) satisfies
\[
                              [K^*]=\pm[C]\quad\text{in }H_1(Z;\mathbb Z).
\]
For \(q\ge2\) impose no other condition. For \(q=1\) additionally assume the ordinary Casson invariant \(\lambda(Y)=0\).

Then \(Y\) is homeomorphic to the standard sphere and \(K\) bounds a genuine disk. The result also applies to all these slopes over an actual SU(2)-cyclic integral homology sphere, which already has rank one and Casson invariant zero. Here a supplied genuine lens homeomorphism preserving a chosen Heegaard-core homology mark is equivalent to the stated hypothesis; no conclusion is drawn from an unmarked cyclic group generator, an abstract homology lens or an arbitrary closed manifold.

## 1. Exact marked self-linking pins the real denominator

Write the actual filling disk slope with positive first coefficient as \(p\mu+\epsilon q\lambda\), using the true oriented preferred meridian and Seifert longitude of \(K\). The recipient has integral homology \(C_p\) with the actual generator \([\mu]\). The actual dual is represented by a simple slope \(a\mu+b\lambda\) on the glued torus with \(pb-\epsilon qa=\pm1\); hence \([K^*]=a[\mu]\) and \(a\equiv\pm(\epsilon q)^{-1}\pmod p\).

Use the oriented rational homology-sphere linking form. To compute the self-pairing of \([\mu]\), combine the actual filling meridian disk, \(-\epsilon q\) copies of an actual oriented Seifert surface with boundary \(\lambda\) in the old exterior, and an integral chain in the actual dividing torus correcting the boundary to \(p\mu\). The existence of that torus chain is exactly the slope homology equation. Intersect this 2-chain with a representative of the parallel meridian pushed slightly into the old exterior collar. The latter misses the new meridian disk and the torus chain and crosses the Seifert-surface collar with signed intersection one of \(\pm1\), fixed by the oriented peripheral convention and independent of the particular knot. Dividing by \(p\) gives
\[
        \ell_Z([\mu],[\mu])=c\,\frac{\epsilon q}{p}\pmod{\mathbb Z},
        \qquad c\in\{1,-1\}
\]
with the **same** convention sign \(c\) for every such oriented surgery. Bilinearity and the actual class \(a[\mu]\) therefore give
\[
                       \ell_Z([K^*],[K^*])
                         =c\,\frac{(\epsilon q)^{-1}}{p}
                            \pmod{\mathbb Z},                  \tag{1}
\]
where the inverse is modulo \(p\).

Now remove a small genuine solid-torus neighborhood of the named core \(C\). Its actual exterior \(E_0\) is a genuine solid torus, the other actual splitting torus enlarged by a collar. Choose its true meridian \(\lambda_0\) and a primitive slope \(\mu_0\) with geometric intersection one, with signs making these the preferred peripheral convention in the following genuine model. The filling \(E_0(\mu_0)\) is a real genus-one gluing with meridians intersecting once, hence the known standard sphere by the actual genus-one cancellation. Its filling core \(U_0\) is a genuine standard unknot, with real preferred longitude \(\lambda_0\); the other solid torus is its actual exterior. Use the orientation induced by \(Z\) on \(E_0\) for this reference sphere. Nothing here fills the unknown original by an inferred simply connected sphere.

The actual slope reattaching the removed neighborhood of \(C\) is, after choosing its sign, \(p\mu_0+r\lambda_0\) with \((p,r)=1\). Its first coefficient is \(p\) because the actual closed homology order is \(p\) and \(\mu_0\) generates \(H_1(E_0)\). Applying the identical calculation (1) to this true unknot model gives
\[
                      \ell_Z([C],[C])=c\,\frac{r^{-1}}{p}
                                   \pmod{\mathbb Z}.
\]
The actual marking \([K^*]=\pm[C]\) implies equality of these two oriented pairings. Their convention sign is common because both chosen peripheral systems use the orientation of the same recipient, so \(r^{-1}\equiv(\epsilon q)^{-1}\pmod p\), or
\[
                                  r\equiv\epsilon q\pmod p.    \tag{2}
\]

Change the comparison meridian to \(\mu'_0=\mu_0+h\lambda_0\), \(h=(r-\epsilon q)/p\in\mathbb Z\), keeping \(\lambda_0\). This is the meridional Dehn twist change of slope on the **actual exterior solid torus**, and such changes extend over that torus by the disk twist. Equivalently simply use the new actual filling \(E_0(\mu'_0)\) as the reference sphere: its two meridians still intersect once, and its genuine core \(U\) is again the actual standard unknot. The named old \(C\) and its neighborhood in \(Z\) are unchanged; only the choice of the reference meridian has changed. The true reattachment slope is now
\[
                     p\mu'_0+\epsilon q\lambda_0 .
\]
Consequently the actual oriented recipient is supplied, on this very same \(E_0\), as the genuine model \(S^3_{\epsilon p/q}(U)\), and its actual surgery dual is the named old \(C\). This fixes the full denominator rather than replacing it by an arbitrarily chosen lens parameter. The construction works for \(p=2\) as well as odd or larger even \(p\), since only the exact congruence (2) is needed.

## 2. Apply the genuinely marked recognition theorems

For \(q\ge2\) the [actual nonintegral same-dual unknot-lens theorem](poincare-r03-an-actual-nonintegral-unknot-lens-filling-with-the-same-marked-dual-recognizes-a-rank-one-homology-sphere.md) applies: the reference denominator is exactly the actual denominator \(q\), and the actual genuine dual classes coincide up to sign. For \(q=1\) the true reference dual is also the reference meridional generator up to sign, by the first slope calculation. Thus the [actual integer unit-marked unknot-lens theorem with Casson zero](poincare-r03-an-actual-integral-unknot-lens-filling-with-unit-marked-core-recognizes-a-casson-zero-rank-one-homology-sphere.md) applies with the supplied \(\lambda(Y)=0\). In both cases these results first force a vanishing-genus actual disk by the genuine torsion plus actual instanton surgery calculation, and then recognize the genuine standard sphere by the local unknot and irreducible lens sum sphere. No arbitrary closed recognition is invoked.

The same result over an SU(2)-cyclic integral homology sphere uses the standard rank-one implication and Casson vanishing recorded in the latter theorem.