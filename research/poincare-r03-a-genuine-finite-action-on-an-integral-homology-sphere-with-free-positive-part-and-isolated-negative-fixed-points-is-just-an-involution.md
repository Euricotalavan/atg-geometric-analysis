# A genuine finite action on an integral homology sphere with free positive part and isolated negative fixed points is just an involution

**R571 — portable actual actions.** Let \(Q\) be a closed oriented smooth integral homology 3-sphere. Suppose a supplied faithful finite smooth group action \(G\) has a nonempty orientation-reversing coset, every nonidentity orientation-preserving element acts freely on the actual \(Q\), and the fixed sets of all orientation-reversing elements contain only isolated points. Then \(G\cong C_2\) and its unique nonidentity involution has precisely two isolated fixed points. No finite action is forced on an arbitrary homology sphere.

In particular, in the actual sufficiently late paired moving-core exterior of a supplied strong genus-\(g\ge3\) Heegaard level of a finite-group \(SU(2)\)-cyclic integral homology sphere, the presence of an actual negative isometry forces the full exterior isometry group to be exactly of order two. This eliminates **all** nontrivial positive isometries in the presence of a negative one, strengthening the earlier dihedral and pair-orbit bounds. It does not eliminate positive-only isometry groups, nor furnish any actual negative isometry.

## 1. The actual positive group and its free quotient linking form

Let \(H\) be the actual subgroup of positive elements. Each actual negative \(r\) has Lefschetz number \(2\) since \(Q\) is an oriented integral homology 3-sphere and \(r\) has degree \(-1\). Thus \(r\) has a fixed point, and \(r^2\in H\) fixes that same point. Genuine freeness of nonidentity elements of \(H\) implies \(r^2=1\). For each \(h\in H\), \(rh\) is also negative, so \((rh)^2=1\) and \(rhr=h^{-1}\). This conjugation is an automorphism, so inversion is a homomorphism on \(H\); equivalently \(H\) is abelian.

A finite abelian group acting freely on the actual \(Q\) must be cyclic. For completeness, suppose a subgroup \(P=C_p\times C_p\) acts freely. Its genuine Borel construction \(Q_P\) is homotopy equivalent to the actual closed smooth 3-manifold quotient \(Q/P\). The mod-\(p\) Borel spectral sequence has only the rows \(H^q(Q;\mathbb F_p)\) with \(q=0,3\), both trivial one-dimensional \(P\)-modules (the action is positive). The graded dimensions of \(H^k(P;\mathbb F_p)\) are \(k+1\): at two the ring is polynomial on two degree-one generators, and at odd primes it is exterior on two degree-one generators tensored with polynomial on two degree-two generators, by the cyclic periodic resolution and Künneth. The only possible differential into the degree-\(k\) bottom row is \(d_4\) from degree \(k-4\) in the top row. Its source dimension is \(k-3\) for \(k\ge4\), smaller than \(k+1\). Thus nonzero classes remain on the bottom row in arbitrary degrees, contrary to the actual free quotient's dimension three. Therefore \(H\) has no such subgroup; the primary decomposition of a finite abelian group makes it cyclic. Write \(H=C_d\).

The actual free quotient \(Y=Q/H\) is a closed oriented smooth rational homology sphere: rational first homology vanishes by transfer, and the other groups follow by duality. More precisely the actual covering sequence is
\[
        1\longrightarrow\pi_1 Q\longrightarrow\pi_1Y
                      \longrightarrow H\longrightarrow1.
\]
The actual kernel has trivial abelianization, since \(Q\) is an integral homology sphere. Thus it is perfect, and its image is contained in the commutator subgroup of \(\pi_1Y\); abelianization of the sequence gives the *isomorphism* \(H_1(Y;\mathbb Z)=H_{\mathrm{ab}}=C_d\) via the true cover monodromy. This proof requires neither \(Q\) nor its universal cover to have been identified as the standard sphere.

The actual \(r\) normalizes \(H\) and so descends to an actual orientation-reversing diffeomorphism \(\bar r\) of \(Y\). Choose a fixed point of \(r\) as cover basepoint. Functoriality of true covering monodromy identifies the induced action on \(H\) with conjugation by \(r\), hence on the indicated \(H_1(Y;\mathbb Z)\) with inversion. Write \(b_Y\) for the genuine nonsingular symmetric torsion linking pairing of this closed oriented manifold. Since \(\bar r\) reverses orientation, it is an anti-isometry of \(b_Y\) (by the actual oriented intersection definition). For a generator \(x\) of \(C_d\), nonsingularity gives \(b_Y(x,x)=a/d\bmod\mathbb Z\) with \(\gcd(a,d)=1\). Bilinearity and inversion give
\[
     b_Y(x,x)=b_Y(-x,-x)
              =b_Y(\bar r_*x,\bar r_*x)=-b_Y(x,x).
\]
Therefore \(d\mid2\).

## 2. Exclude \(d=2\) by the actual Borel dimension calculation

Suppose \(d=2\), with \(H=\langle h\rangle\). Inversion is now trivial, so \(G=C_2\times C_2=\{1,h,r,hr\}\). By the genuine hypotheses \(h\) is free. Both negative \(r,hr\) have only isolated fixed points. Each has exactly two: average a smooth metric over the actual finite group, so at an isolated fixed point of a negative involution its derivative is \(-I\) (the exponential chart for the invariant metric identifies the local fixed set with the \(+1\) eigenspace). Its Lefschetz local index is \(+1\), since \(\det(I-(-I))>0\). The global Lefschetz number is \(2\). Their two fixed sets are disjoint, since a common point would be fixed by \(h\). Thus the full nonfree set \(S\) consists of four points, in exactly two \(G\)-orbits with stabilizers \(\langle r\rangle\) and \(\langle hr\rangle\): the other positive element exchanges the two points of each fixed set by its freeness.

Take a small invariant disjoint union \(U\) of actual geodesic balls centered at these points. It equivariantly deformation retracts to \(S\) along radial geodesics in the invariant metric. The action away from \(S\) is free. In the Borel relative pair \((Q,U)_G\), excise still smaller invariant balls (their closures lie in \(U\)); the resulting pair is genuinely free and its Borel cohomology agrees with that of the ordinary quotient pair, of dimension at most three. Thus
\[
                  H^k_G(Q,U;\mathbb F_2)=0\quad(k>3).
\]
For sufficiently large \(k\), the exact sequence of the pair and the actual retract give
\[
 H^k_G(Q;\mathbb F_2)\cong H^k_G(S;\mathbb F_2)
      \cong H^k(C_2;\mathbb F_2)\oplus H^k(C_2;\mathbb F_2),
\]
of dimension exactly two in each such degree. The second isomorphism uses the two actual transitive orbit-stabilizer decompositions; \((G/C_2)_G\simeq BC_2\).

But compute the same \(H^*_G(Q;\mathbb F_2)\) from the actual Borel fibration. The two nonzero rows \(q=0,3\) are each \(R=\mathbb F_2[x,y]\) with \(\deg x=\deg y=1\); every group element acts trivially on these two mod-two one-dimensional groups, including the orientation-reversing ones. The only possible nonzero differential is \(d_4\) from the top row to the bottom row. By the multiplicative spectral sequence this is multiplication by one element \(c=d_4(1_{\mathrm{top}})\in R^4\), since the bottom row has no outgoing differential and the top row is free of rank one over it. If \(c=0\), both rows survive and their total dimension grows without bound in high degree. Otherwise multiplication by \(c\) is injective in the polynomial domain, the top row disappears, and in sufficiently large degree \(k\) the dimension of the surviving bottom row \(R/(c)\) is
\[
                          (k+1)-(k-3)=4 .
\]
Neither alternative yields the actual dimension two from the free-complement calculation. This contradiction rules out \(d=2\), without any geometric classification of the underlying smooth homology sphere. Consequently \(d=1\), \(G=\langle r\rangle\cong C_2\). The same local Lefschetz calculation above gives its two actual fixed points.

## 3. Actual late paired-link application

For the supplied actual sufficiently late full paired core-link exterior \(X\), the genuine affine-extension theorem [for its unique finite cap](poincare-r03-a-genuine-hyperbolic-link-exterior-with-a-unique-finite-cap-has-a-smooth-marked-affine-isometry-extension.md) yields an actual coherent faithful smooth finite action of its full finite isometry group on the filled pair \((Q,L)\). The [nonfree positive-action theorem](poincare-r03-a-genuine-nonfree-positive-finite-action-on-an-irreducible-finite-group-homology-sphere-recognizes-it-by-the-cyclic-orbifold-theorem.md) proves the genuine positive action is free everywhere, under precisely the supplied finite-group \(SU(2)\)-cyclic and strong-level hypotheses. Any actual negative isometry is consequently an involution by the actual fixed-point argument of §1. The [isolated negative-parity theorem](poincare-r03-every-actual-negative-involution-of-the-late-paired-link-exterior-is-isolated-and-has-an-exact-parity-quotient.md) proves its fixed set in \(Q\) consists only of isolated points. This applies to every genuine negative element. Thus §§1–2 apply to the actual extended action, and if a negative isometry exists the full group is exactly the group it generates.

The full metric quotient of \(X\), when such an actual negative occurs, is therefore **exactly** the parity quotient already established for that one involution: for odd \(g\) it is a smooth complete nonorientable hyperbolic manifold with two Klein-bottle cusps and \(g-1\) torus cusps; for even \(g\) it has \(g\) torus cusps and exactly two isolated orbifold points of local model \(\mathbb R^3/\{\pm I\}\). No further symmetry is present. In the absence of a supplied negative symmetry this conclusion is not asserted. \(\square\)
