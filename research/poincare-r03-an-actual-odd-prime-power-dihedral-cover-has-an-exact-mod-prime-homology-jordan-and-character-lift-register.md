# An actual odd prime-power dihedral cover has an exact mod-prime homology Jordan and character-lift register

**R582 — no homology sphere premise on the source.** Let \(p\) be an odd prime and \(n=p^k\) with \(k\ge1\). Supply a genuine connected irregular degree-\(n\) dihedral knot branched cover \(Q\to S^3\) of the independently known sphere, with actual onto monodromy to \(D_{2n}\) in its natural \(n\)-vertex action and meridians true reflections. Let \(N\) be the actual regular closure, \(W=N/C_n\) the true ordinary double branch, and let \(\chi:\pi_1W\to C_n\) be its actual free rotation covering character. Define
\[
 d=\dim_{\mathbb F_p}H_1(W;\mathbb F_p),\qquad
 \epsilon=\begin{cases}
 1,&\chi\text{ lifts as a homomorphism to }C_{p^{k+1}},\\
 0,&\text{otherwise},
 \end{cases}
\]
where the projection in the lift is the genuine reduction \(C_{p^{k+1}}\to C_{p^k}\) in a marked generator. The lift condition depends only on the actual integral abelianization of \(W\) and the supplied character, and is not a claim that the larger-degree source is a homology sphere.

Let \(V=H_1(N;\mathbb F_p)\), and let \(\sigma\) generate its actual rotation deck action. Its unipotent operator \(z=\sigma-I\) has a nilpotent Jordan decomposition with lengths \(l_1,\ldots,l_t\) between \(1\) and \(n\), with the empty list permitted. Then
\[
 t=d-1+\epsilon,\qquad
 b_1(Q;\mathbb F_p)=\sum_{j=1}^t\left\lfloor l_j/2\right\rfloor .
\]
Equivalently the \(i\)-th actual augmentation filtration quotient \(z^iV/z^{i+1}V\) has the single reflection sign \((-1)^{i+1}\). In particular, if \(o\) is the number of odd-length blocks, then
\[
 b_1(N;\mathbb F_p)=2b_1(Q;\mathbb F_p)+o,\qquad
 b_1(Q;\mathbb F_p)\le \frac{n-1}{2}(d-1+\epsilon).
\]
No claim that any given Jordan list occurs is made. For \(n=3\), the exact source mod-three Betti number is simply the number of blocks of lengths two or three. No mod-two or rational homology hypothesis on \(Q,N\) is required.

## 1. Actual invariant top and the marked lifting obstruction

The genuine rotation action on \(N\) is free. Indeed the actual point stabilizers in the regular cover over the known sphere are precisely the trivial group and the order-two reflections on the genuine singular lifts. A fixed reflection \(s\) gives the true \(N\to Q\) order-two branch, and it inverts the actual rotation group; it descends to the actual doubled involution on \(W\), whose quotient is the known sphere. We may choose as basepoint in \(N\) a fixed point of \(s\) on its real fixed circle, and its image in \(W\), so these induced automorphisms are literal compatible based group automorphisms. In particular the extension
\[
 1\longrightarrow H=\pi_1N\longrightarrow G=\pi_1W
      \xrightarrow{\chi} C_n\longrightarrow 1
\]
is equivariant, where on \(C_n\) the action of \(s\) is inversion. The actual deck action on \(H_1(H;\mathbb F_p)=V\) is the conjugation action of \(G/H\) (reversing the generator convention has no effect on the filtration or block sizes).

Over \(\mathbb F_p\) the number two is invertible. For both actual reflection quotients use an admissibly subdivided equivariant triangulation, with every simplex stabilizer fixing its simplex pointwise; the quotient chain complex is obtained by passing to coinvariants, and averaging makes coinvariants exact and equal to invariants. Thus the genuine involution on \(H^1(W;\mathbb F_p)\) has invariant part zero, since the quotient is the known sphere, and acts by \(-I\). The same genuine quotient argument on \(N\) identifies
\[
 H_1(Q;\mathbb F_p)\ \cong\ V^{\langle s\rangle}.
\]
It works even when \(N\) or \(Q\) has positive rational Betti number.

For the actual above group extension, the natural low-degree cohomology exact sequence of the Hochschild--Serre spectral sequence is
\[
 0\to H^1(C_n;\mathbb F_p)\to H^1(G;\mathbb F_p)
   \to H^1(H;\mathbb F_p)^{C_n}
   \to H^2(C_n;\mathbb F_p)\xrightarrow{\chi^*}H^2(G;\mathbb F_p).
\]
See [Hochschild--Serre, *Cohomology of group extensions*, Chapter III, Theorem 2, pp.128--129](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/hochschild-serre.pdf#page=20) for the original low-degree transgression, or [Weibel, *An introduction to homological algebra*, Low Degree Terms 6.8.3, printed p.196/physical p.37 of the author chapter](https://math.mit.edu/~hrm/palestine/weibel/06-group_homology_and_cohomology.pdf#page=37) for the explicit exact five-term sequence. It is natural under the actual reflection automorphisms. The genuine \(W\) need not be aspherical: only \(H^1(G;\mathbb F_p)=H^1(W;\mathbb F_p)\) is used here.

For cyclic \(C_n\) with trivial \(\mathbb F_p\) coefficients, degrees one and two have dimension one by the standard cyclic resolution (the two alternating maps \(1-\sigma,\sum\sigma^i\) are both zero for trivial coefficients in this characteristic). The degree-one class has inversion action \(-1\). A generator of degree two is the group-classification class of the nonsplit central extension
\[
 0\longrightarrow C_p\longrightarrow C_{p^{k+1}}\longrightarrow C_{p^k}\longrightarrow0,
\]
identifying the kernel with the additive \(\mathbb F_p\). It is nonsplit since no element of order at most \(p^k\) in the middle cyclic group can project to a generator of the quotient. Pullback by inversion changes its class by \(-1\): inversion of the total cyclic group covers inversion of the quotient and induces inversion on its kernel, giving the negative extension class. This justifies the degree-two reflection sign also when \(k>1\), where the ordinary degree-one mod-\(p\) Bockstein need not be a generator.

The pullback of that extension along the actual \(\chi\) splits exactly when there is an actual group homomorphism from \(G\) to \(C_{p^{k+1}}\) projecting to \(\chi\), by the definition of the central-extension pullback and splitting. Such a homomorphism is necessarily onto, since the image projects to a generator. Thus \(\ker \chi^*\) on the one-dimensional \(H^2(C_n;\mathbb F_p)\) has dimension precisely \(\epsilon\). It follows from the exact sequence that \(H^1(H;\mathbb F_p)^{C_n}\) has dimension \(d-1+\epsilon\). Both its subspace coming from \(H^1(W)\) and its quotient embedded in \(H^2(C_n)\) have reflection sign \(-1\). Since an involution is semisimple over this odd-characteristic field, the reflection is exactly \(-I\) on the entire indicated invariant cohomology. Dualizing gives the same sign on the full coinvariant top \(V/(\sigma-I)V\), since it is naturally dual to \(H^1(H;\mathbb F_p)^{C_n}\). In particular the actual number of Jordan blocks equals \(d-1+\epsilon\).

## 2. Genuine augmentation layers and Betti numbers

The actual cyclic relation \(\sigma^n=I\) in characteristic \(p\) implies \(z^n=(\sigma-I)^n=\sigma^n-I=0\) because \(n=p^k\). Thus the finite filtration by \(z^iV\) ends at zero. It is preserved by the true reflection: \(s\sigma s^{-1}=\sigma^{-1}\), whence
\[
 szs^{-1}=\sigma^{-1}-I=-\sigma^{-1}z .
\]
Multiplication by \(z^i\) gives a surjection
\[
 V/zV\longrightarrow z^iV/z^{i+1}V,\qquad [v]\longmapsto[z^i v].
\]
For each \(v\), the actual reflection of \(z^iv\) is
\[
 s(z^i v)=(-1)^i\sigma^{-i}z^i s(v)
                  \equiv(-1)^i z^is(v)\pmod{z^{i+1}V}.
\]
The congruence holds because \(\sigma^{-i}\equiv I\bmod z\) in the actual cyclic operator algebra. By §1 \(s(v)\equiv-v\bmod zV\). Consequently the reflection sign on the whole \(i\)-th quotient is the scalar \((-1)^{i+1}\). This is true even if one has not chosen Jordan blocks individually preserved by \(s\).

Taking reflection invariants is exact, since two is invertible. Thus the dimension of \(V^{\langle s\rangle}\) equals the sum of the dimensions of the odd-indexed filtration quotients. In a nilpotent Jordan block of length \(l\), the quotient in index \(i\) contributes exactly one dimension for \(0\le i<l\). Hence its total contribution on odd indices is \(\lfloor l/2\rfloor\); on all indices it is \(l\). Applying the actual quotient identification from §1 proves both formulas and the parity register. The stated upper bound uses \(l_j\le n\) and odd \(n\).

For the precise compatibility check with the earlier [prime-power unique-colour converse](poincare-r03-an-actual-odd-prime-power-dihedral-cover-has-mod-prime-homology-sphere-source-exactly-when-its-colour-is-unique.md), if the actual \(E_p\) downstairs is cyclic of order \(p^e\), \(e\ge k\), then \(d=1\) and \(\epsilon=0\) for \(e=k\), \(1\) for \(e>k\). The actual completion theorem gives upstairs \(V=0\), respectively one-dimensional with trivial cyclic action. The displayed source Betti formula in both cases yields zero, as it must. If the list has a block of length at least two then the genuine source fails the mod-\(p\) homology sphere condition. Conversely zero source Betti is exactly the all-length-one (including empty) case; the earlier prime-power converse forces \(E_p\) cyclic then. No full Jordan spectrum is claimed to be determined by \(d,\epsilon\) alone. \(\square\)
