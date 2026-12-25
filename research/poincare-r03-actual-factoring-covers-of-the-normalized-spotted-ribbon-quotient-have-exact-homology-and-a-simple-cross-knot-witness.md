# Actual factoring covers of the normalized spotted ribbon quotient have exact homology and a simple cross-knot witness

Supply the [retained-tube normalized spotted ribbon plus comparison](poincare-r03-retained-tube-normalization-of-the-actual-spotted-four-joining-recut-gives-a-genus-two-ribbon-plus-target.md), with genuine new known-sphere knots \(K',c'\), the true \(X=S^3_{\rm new,0}(c')\), the actual genus-at-most-two cap \(V=R'(\delta)\), and the marked surjection
\[
                q:\Gamma=\pi_1(X)\twoheadrightarrow G=\pi_1(V),
                 \qquad N=\ker q=\langle\!\langle K'\rangle\!\rangle_\Gamma .
\]
The specified nonstandard simply connected \(Y\) is a genuine summand of the same input comparison; \(N\) is perfect. For every actual finite-index subgroup \(L\le G\), let \(V_L\) be the corresponding connected cover of that cap, and \(X_{q^{-1}(L)}\) the corresponding connected cover of \(X\). There is an exact homology identification
\[
                     H_i(X_{q^{-1}(L)};\mathbb Z)
                        \ \cong\ H_i(V_L;\mathbb Z)
                            \quad\text{for every }i.
\]
It is equivariant for the genuine deck action in the regular case. In particular for degree \(d=[G:L]\), first homology on the actual \(X\)-side requires at most \(d+1\) integral generators. Every solvable representation of this actual factoring cover group factors uniquely through \(L\).

Nevertheless there exists an actual finite **regular** cover of this very \(X\), of this genuine \(G\)-factoring type, whose group admits a finite nonabelian simple quotient detecting the indicated lift of the actual \(K'\). This cover is not asserted cyclic when \(G\) is noncyclic. These are finite-cover consequences of the supplied marked ribbon quotient, not arbitrary recognition or a uniform finite bound.

## 1. The two genuine connected covers and the signed permutation matrices

Let \(W\) be the actual ribbon cobordism with inlet \(B=Y\# V\) and outlet \(X\). The inlet group map identifies \(\pi_1(B)\) with \(G=\pi_1(W)\), whereas the outlet map is the stipulated surjective \(q\). Hence the genuine connected \(L\)-cover of \(W\) restricts to connected covers of both these boundary components, identified by the true inlet group isomorphism and by \(q^{-1}(L)\) on the outlet. No cover connectedness is inferred merely from the equality of first homology.

In the universal-cover chain complexes of the two relative handle decompositions, the only nontrivial matrix on either side is the one-by-one signed group unit of the supplied ribbon proof. Take the right coset permutation module \(\mathbb Z[L\backslash G]\), where \(L\backslash G\) denotes the left cosets \(Lg\) with right multiplication by \(G\). Tensor it with each left \(\mathbb Z[G]\)-relative chain complex. These are the ordinary integral relative handle chains of the actual \(L\)-cover, since the lifted handle labels are precisely those cosets with the indicated changes of access. A signed group unit now acts as a signed permutation of the \(d\) real lifted handles, hence remains invertible on each side. Thus both boundary inclusions in this finite covered cobordism induce the genuine integral homology isomorphisms to its homology, in all degrees. When \(L\) is normal, the actual left deck \(G/L\)-action commutes with the right multiplication matrices and the two actual boundary inclusions, giving the asserted deck equivariance.

On the inlet itself, the genuine cover is obtained by removing the \(d\) true summand ball lifts in the actual \(V_L\), and inserting one copy of the genuinely punctured \(Y\) at each sphere. This is the actual \(V_L\#(\#_d Y)\), with chosen marked summand disks. The ordinary integral homology of punctured \(Y\) equals that of the removed ball with the same boundary pair, because \(Y\) is an integral homology sphere. Mayer–Vietoris on the actual spheres therefore identifies the covered inlet homology with \(H_*(V_L;\mathbb Z)\). One can use the identity outside those balls and a continuous relative degree-one collapse of each punctured \(Y\) to the corresponding actual ball, made identical on each lifted copy; this also shows equivariance in the actual regular case without any assertion that a punctured \(Y\) is a ball. Combining the three identifications gives the displayed result. The genuine genus-at-most-two Heegaard structure of \(V\) gives a two-generator bound for \(G\); the ordinary Schreier bound for its actual index-\(d\) subgroup \(L\) gives at most \(d+1\) generators and therefore the same bound on the number of integral generators of \(H_1(V_L)\).

On each stipulated outlet cover the exact group sequence is
\[
             1\longrightarrow N\longrightarrow q^{-1}(L)
                            \longrightarrow L\longrightarrow1 .
\]
A homomorphic image of the perfect \(N\) into a solvable group is trivial. Therefore any homomorphism from that actual cover group with solvable image factors uniquely through the indicated \(L\). This is not a statement that all finite representations factor.

## 2. A real finite regular factoring cover has a simple detector

The actual \(K'\) is nontrivial in \(\Gamma\) by the [actual two-zero cross-knot obstruction](poincare-r03-an-actual-two-zero-sphere-gluing-with-a-nonstandard-simply-connected-summand-requires-both-cross-knot-classes.md). The actual nontrivial known-knot \(c'\)-zero group is Haken and residually finite by the same verified Gabai–Hempel argument. Choose an onto finite quotient \(\rho:\Gamma\twoheadrightarrow Q\) detecting \(K'\), and let
\[
                     P=\rho(N),\qquad x=\rho(K')\ne1 .
\]
Then \(P\) is a nontrivial perfect normal subgroup of \(Q\), and the exact marked normal closure says \(\langle\!\langle x\rangle\!\rangle_Q=P\). Let \(J\) be the intersection of the maximal proper normal subgroups of the finite group \(P\). It is proper and characteristic in \(P\), hence normal in \(Q\). The actual \(x\) cannot lie in \(J\), since otherwise its full \(Q\)-normal closure would be contained in \(J\). Hence some maximal proper \(L_P\triangleleft P\) excludes \(x\). The quotient \(P/L_P\) is finite simple and perfect, and therefore nonabelian, and detects this very \(x\).

Since \(\rho^{-1}(P)\) is finite-index normal in \(\Gamma\) and contains \(N\), it is exactly \(q^{-1}(L)\) for its finite-index normal image \(L\triangleleft G\). Thus it is the group of the genuine actual regular \(G\)-factoring cover just considered in §1. The restriction \(\rho:q^{-1}(L)\to P\) is onto, so composition with \(P/L_P\) is an actual simple detecting quotient of this particular cover. The specified lift of \(K'\) is closed because its class belongs to \(N\); use the given base access to choose the indicated lift, whose image is \(x\) modulo \(L_P\). Normality of \(L_P\) in \(Q\) is not required and is not asserted. In the special case \(V=S^2\times S^1\) the covers in this argument are ordinary cyclic covers, but the construction here allows an actual noncyclic \(\pi_1(V)\).
