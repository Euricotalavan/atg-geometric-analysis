# The actual shifted projective lift test is the native Bockstein and an integral homology register

**R566 — the specified point on the supplied covering manifold.** Let \(Z=Z_{m;p,q}\) be an actual cap in the [shifted two-primary tower](poincare-r03-the-actual-shifted-dense-projective-point-first-lifts-at-the-full-cyclic-two-primary-cover.md), with \(s=v_2(p)\ge1\). Let \(\nu:\pi_1(Z)\to C_{2^s}\) be its actual normalized two-primary meridional character, sending \([\mu_m]\) to \(1\). The central obstruction of the specified nonliftable projective point is exactly the connecting class of \(\nu\) for
\[
             0\longrightarrow C_2\longrightarrow C_{2^{s+1}}
              \longrightarrow C_{2^s}\longrightarrow 0 .
\]
Consequently, for an arbitrary **supplied** actual connected finite cover \(f:W\to Z\), the pullback of this same projective point lifts precisely when the actual homology map
\[
        H_1(W;\mathbb Z)\xrightarrow{f_*}H_1(Z;\mathbb Z)
                          \xrightarrow{\nu}C_{2^s}
\]
lifts to a homomorphism to \(C_{2^{s+1}}\). The test below uses the actual homology map, not just the abstract group \(H_1(W;\mathbb Z)\). The same test applies to lifting the specified prime-field points from the [marked prime-field tower, §1](poincare-r03-the-actual-shifted-projective-two-tower-has-the-same-exact-linear-lift-threshold-at-infinitely-many-prime-fields.md#1-equality-of-the-actual-central-obstruction-classes) to determinant-one linear representations. No cover existence or different character is asserted.

## 1. Identify the unique nonzero obstruction

The [actual native core proof, §1](poincare-r03-the-actual-shifted-projective-lift-obstruction-is-dual-to-the-native-core-in-every-finite-cover.md#1-the-obstruction-is-the-genuine-native-core-class) gives \(H^2(\pi_1Z;\mathbb F_2)\hookrightarrow H^2(Z;\mathbb F_2)\cong\mathbb F_2\). The specified projective point does not lift, so its nonzero central obstruction is the **unique** nonzero class in the group cohomology.

The genuine \(H_1(Z;\mathbb Z)=C_p[\mu_m]\oplus A_m\) with \(|A_m|\) odd implies that the \(2\)-primary summand is \(C_{2^s}\), mapped isomorphically to \(C_{2^s}\) by \(\nu\). If \(\nu\) lifted as a homomorphism to \(C_{2^{s+1}}\), it would factor through this actual integral abelianization. An element generating the summand \(C_{2^s}\) must map to an odd residue modulo \(2^{s+1}\) to reduce to its native generator. That residue has order \(2^{s+1}\), contradicting the order \(2^s\) of the source element. Thus \(\nu\) does not lift. By the coefficient long exact sequence its connecting class is nonzero, so it equals the actual central obstruction. This equality is natural under the true covering subgroup inclusion. The connecting class vanishes on the subgroup exactly when the restricted character lifts, which is equivalent to lifting through the stated true \(H_1\) composite because the targets are abelian.

## 2. A marked Smith-form test on the supplied cover

Decompose the genuine finitely generated group \(H_1(W;\mathbb Z)\) as its free part, its odd-primary torsion, and summands \(C_{2^e}\), \(e\ge1\), with any chosen generators of the latter summands. For a generator of \(C_{2^e}\), read its actual image \(a\in C_{2^s}\) under the displayed marked map. If \(e\le s\), a lift exists on that summand exactly when
\[
                      a\in 2^{s+1-e}C_{2^s}.
\]
Indeed an image in \(C_{2^{s+1}}\) is killed by \(2^e\) precisely if divisible there by \(2^{s+1-e}\); reduction modulo \(2^s\) gives the stated subgroup. The other possible integer lift differs by \(2^s\), which is divisible by \(2^{s+1-e}\) because \(e\ge1\). If \(e>s\) all residues lift on that summand, since \(2^e\) already annihilates the target. For the free part one can lift each generator arbitrarily, and the odd-primary part maps to zero and can be lifted to zero. These independent tests exactly characterize the lift of the total marked homomorphism. The outcome is independent of the choice of Smith decomposition because it is equivalent to a homomorphism lift on the original actual group.

By sign-defect equality the same central class governs every specified prime-field specialization, and the criterion is unchanged on the supplied cover. No surjectivity on an uncontrolled cover and no statement about another projective point is inferred. \(\square\)