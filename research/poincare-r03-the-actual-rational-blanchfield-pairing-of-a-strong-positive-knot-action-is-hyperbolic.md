# The actual rational Blanchfield pairing of a strong-positive knot action is hyperbolic

**R570 — genuine rational form, not integral or geometric sliceness.** Supply a genuine smooth knot in an oriented integral homology sphere with a smooth orientation-reversing involution preserving the actual knot and acting freely on it. Let \(\Lambda=\mathbb Q[t^{\pm1}]\), \(F=\mathbb Q(t)\), and \(M=H_1(\widetilde E;\mathbb Q)\) be its actual rational Alexander module with the true meridional deck marking. Its genuine hermitian Blanchfield form is **hyperbolic** over \(\Lambda\): there exist two actual complementary Laurent submodules \(L_1,L_2\) with
\[
                  M=L_1\oplus L_2,\qquad
                  L_i=L_i^\perp\quad (i=1,2).
\]
Both summands are invariant under the true chosen involutive anti-semilinear lift \(U\). Hyperbolic here means this actual complementary self-annihilating decomposition, not just zero Witt class or an abstract unpaired module double. No integral decomposition, knot sliceness, or occurrence of the symmetry is asserted.

## 1. The genuine real-variable form and complementary isotropic halves

For historical context, [Long, *Strongly plus-amphicheiral knots are algebraically slice*, Math. Proc. Cambridge Philos. Soc. 95 (1984), 309–312](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/strongly-plusamphicheiral-knots-are-algebraically-slice/E6083B1B6145FC6E17A0A55C91B9FD58), proves the classical algebraic sliceness conclusion. [Hartley–Kawauchi, *Polynomials of Amphicheiral Knots*, Math. Ann. 243 (1979), 63–70, Theorem (2)](https://gdz.sub.uni-goettingen.de/download/pdf/PPN235181684_0243/PPN235181684_0243.pdf#page=70) proves the classical rational Alexander direct double. [Hillman, *Symmetries of knots and links, and invariants of Abelian coverings (Part II)*, Kobe J. Math. 3 (1986), 149–165, printed pp.154–155 / physical pp.7–8](https://da.lib.kobe-u.ac.jp/da/kernel/E0034641/E0034641.pdf#page=7) states Long's Witt-triviality theorem and then explicitly asks about hyperbolicity of such an anti-involution pairing. The argument here gives the affirmative rational hermitian version for the actual one-knot setting, including arbitrary integral homology-sphere sources. It does not purport to resolve the integral or all-sign higher-dimensional version of that historical question, nor make a claim about research priority.

Use the actual \(\Lambda\)-Blanchfield form \(\mathcal B\) and genuine lift \(U\) with
\[
 U^2=1,\qquad U(tx)=t^{-1}U(x),\qquad
 \mathcal B(Ux,Uy)=-\overline{\mathcal B(x,y)} .
\]
These were established on the actual zero cap in the [rational Hartley–Kawauchi proof](poincare-r03-an-actual-strong-positive-knot-involution-over-an-integral-homology-sphere-doubles-the-rational-alexander-module.md). Set \(s=t+t^{-1}\), \(w=t-t^{-1}\), \(S=\mathbb Q[s]\) and \(N=M^U\). The true Alexander polynomial has \(\Delta(1)=1\) and \(\Delta(-1)\ne0\), since its integral determinant is odd. Consequently \(t\pm1\) and \(w\) are genuine automorphisms on \(M\) and on the \(\Delta\)-annihilated value subgroup of \(F/\Lambda\). The [actual marked real-subring descent](poincare-r03-the-actual-alexander-module-descends-to-the-real-deck-subring-after-inverting-its-determinant.md) and its [perfect alternating real form](poincare-r03-the-actual-determinant-localized-real-alexander-half-has-a-perfect-alternating-blanchfield-form.md) give
\[
 M=\Lambda\otimes_S N,\qquad
        C(x,y)=w^{-1}\mathcal B(x,y)
        \in\mathbb Q(s)/S\quad(x,y\in N).
\]
Here the first isomorphism is actual multiplication, \(U\) acts on the Laurent coefficient by inversion and fixes \(N\), and \(C\) is genuinely perfect alternating over \(S\); \(w^{-1}\) means the actual inverse on the annihilated values, not arbitrary rational representative division. The module \(N\) is finite torsion over the real PID \(S\).

For completeness, any finite torsion module over a PID with a perfect alternating pairing to the fraction field modulo the ring has complementary isotropic cyclic sums. Distinct prime-primary components are orthogonal by coprime annihilators. In one primary choose an element \(x\) of maximal order \(\pi^k\). Its pairing functional has exact order \(\pi^k\) by perfection, so there is an element \(y\) pairing with \(x\) at that exact order; its order must also be \(\pi^k\). The two cyclic submodules are independent, and pair perfectly with one another, by pairing any proposed relation with each generator in turn. Each is internally isotropic by alternation and bilinearity. The two-generator block splits orthogonally: the values paired with its two generators lie in the cyclic \(\pi^k\)-annihilated value subgroup, so one may subtract multiples of the generators to obtain an orthogonal representative. Its complement has a perfect alternating form again. Iterating gives a finite orthogonal sum of paired cyclic blocks. Take \(N_1\) to be the sum of the first cyclic generator submodules in the pairs, and \(N_2\) the sum of the second ones. Thus \(N=N_1\oplus N_2\), each \(C(N_i,N_i)=0\), and each is an \(S\)-submodule of the actual invariant half.

## 2. Return to the full genuine rational Laurent form

Let \(L_i\) be the image of \(\Lambda\otimes_S N_i\) under the actual scalar-extension isomorphism. This is an injective inclusion because \(\Lambda=S\oplus tS\) is free over \(S\), and the two images are complementary in \(M\). They are \(U\)-invariant since their generators lie in \(N\) and \(U\) inverts the Laurent coefficients. On \(N_i\) the identity \(\mathcal B(x,y)=w C(x,y)\) gives zero; Laurent sesquilinearity then gives \(\mathcal B(L_i,L_i)=0\).

Each is self-annihilating, without any inference from half dimension alone. Write \(z=z_1+z_2\) in the actual decomposition. If \(\mathcal B(z,L_1)=0\), isotropy of \(L_1\) yields \(\mathcal B(z_2,L_1)=0\). Isotropy of \(L_2\) also gives \(\mathcal B(z_2,L_2)=0\), hence \(z_2\) pairs trivially with all of \(M\). Perfection of the actual rational Blanchfield form forces \(z_2=0\), so \(z\in L_1\). The other case is identical by interchanging the halves. This proves the genuine rational hyperbolic decomposition with invariant summands. \(\square\)
