# Killing the actual planar cut fibre gives a marked cyclic one-relator common trace

Supply the [actual nonprimitive coherent planar layer](poincare-r03-a-nonprimitive-actual-planar-coherent-layer-has-a-marked-annular-cut-with-a-genuine-lens-filling.md), with its actual \(P=S\cup_T J\), the genuine pants product \(J\) and its true circle fibre \(f\), and the genuine lens filling \(S(f)\) of order \(j\). Require the same actual one-cuff seam to have index one in both cut banks, so that the real preferred zero \(Z\) is the marked outer rejoin of this layer. Keep the actual old restoring core \(\mu\) with its actual swept point trail as in the [specific planar normal-form theorem](poincare-r03-the-actual-planar-restoring-core-has-a-cyclic-normal-form-crossing-obstruction-at-the-marked-cut-torus.md). No assumption places that core off \(S\).

At the two true outer tori choose the ordered fibre-section bases \((f,v_-),(f,v_+)\) from an actual product section of the pants, with the section orientations induced from the oriented base. Write
\[
 G=\begin{pmatrix}A&B\\ C_0&D\end{pmatrix}
\]
for the actual gluing map **from the minus face to the plus face** in these two bases. The real fibre direction is oriented coherently on \(J\); thus \(\det G=-1\). Put \(d=|C_0|\) and \(e=D\). The actual quotient by the old meridian and the true \(f\)-loop is precisely a one-relator quotient of two cyclic groups:
\[
 \pi_1(Z)/\langle\!\langle\mu,f\rangle\!\rangle
 \ \cong\ (C_j * C_d)\big/\langle\!\langle s\, U\,v^e U^{-1}v\rangle\!\rangle.      \tag{1}
\]
Here \(s\) is the genuine third pants section mapped into the actual lens group \(C_j\), \(v\) is the genuine plus-face section \(v_+\), and \(U\) is the specifically marked image of the real swept correction to an actual product access, defined below. In particular \(U\) is not an arbitrarily chosen word in the cyclic factors or a word inferred just from the lens parameters. The order \(d\) is nonzero, coprime to \(j\), and odd, with
\[
  \gcd(d,e)=\gcd(d,e+1)=1.
\]
With the actual section \(s\) reading \(m w\) in the cyclic integral homology basis of \(S\), oriented so \([f]=j w\), the marked homology determinant gives the sharper signed condition
\[
          j(2+e-A)+m C_0=\pm1,\qquad j(e+1)^2\equiv\pm e\pmod d,                 \tag{2}
\]
where the sign of the second congruence is the determinant sign in the first. This group quotient factors through every genuine Dehn filling of the original cuff exterior, not just its old meridional recipient. No classification or nontriviality claim for an arbitrary swept word \(U\) is made.

## 1. The common based product section and old cap trail

The two actual outer face points of the old core are \(q_-,q_+\) in the notation of the [actual core path theorem, §1](poincare-r03-the-actual-planar-restoring-core-has-a-cyclic-normal-form-crossing-obstruction-at-the-marked-cut-torus.md#1-the-actual-core-based-at-its-outer-face-point). Let \(\alpha:q_-\to q_+\) be its actual path in \(P\) with the transported lower collar access, old cap-point correction and actual upper collar access. Let \(\sigma:q_+\to q_-\) be the true remaining rejoin segment of the old core, crossing the real outer joint. The graph loop \(\mu=[\alpha\sigma]\) is the actual restoring core up to oriented common basing.

Choose a product section of the genuine \(J\) carrying its third oriented boundary slope \(s\). It can be required to pass through both actual \(q_-,q_+\): change the old section by local degree-zero translations in small separate collars of the two base boundaries, without changing any boundary slope. Take a true based access \(\beta:q_-\to q_+\) in this section projecting to a simple proper arc of the pants. This is one of the allowed actual \(J\)-accesses for the genuine cap trail. Put
\[
                  t=\beta\sigma,\qquad u=\alpha\beta^{-1},\qquad\mu=ut .
\]
The true minus boundary loop \(v_-\) is based at \(q_-\); read the true plus boundary loop \(v_+\) at \(q_+\) and carry it to the common basepoint using \(\beta\). Choose a path from that common basepoint in the same real section to the third boundary, with interior avoiding the first access arc. The paths can be arranged as the two arms of the ordinary pants-cut tree; choose their sides at the basepoint to give the genuine oriented base-boundary word \(v_-v_+s=1\). Equivalently choose the third based boundary orientation and access by this actual based boundary relation after cutting the pants to its disk. The actual fibre at all three locations is carried by these same paths to the central fibre in \(\pi_1(J)\). This gives the stated simultaneous based loops, rather than an abelianization-only section sum. Use the same third access and the real gluing to read \(f,s\) in \(\pi_1(S)\).

For a loop \(a_0\) on the real minus torus at \(q_-\), the actual rejoin takes it to the loop \(g(a_0)\) on the real plus torus at \(q_+\). Following the true collar gives \(\sigma a_0\sigma^{-1}=g(a_0)\) at the plus basepoint. Hence in the common based HNN register
\[
 t f t^{-1}=f^A v_+^{C_0},\qquad
 t v_- t^{-1}=f^B v_+^{D},
\]
where the displayed right-hand loops have been carried by the same \(\beta\). This uses the stated minus-to-plus direction; the reverse direction would use the inverse matrix and inverse transverse generator. Both oriented torus bases \((f,v_\pm)\) reverse their induced boundary orientation in the same way, since the boundary orientation of the actual product is \((v_\pm,f)\). Thus the actual oriented rejoin has determinant \(-1\) in the displayed basis convention. These exact HNN relations use the actual outer section gluing and remain correct after absorbing the true shared product collars.

## 2. The exact quotient and the marked arithmetic

In the quotient of the actual group of \(P\) killing \(f\), the actual \(S\)-factor becomes the group of the genuine \(f\)-filled lens space, namely \(C_j\). Its true third section \(s\) generates this group: it is the genuine filling dual peripheral generator in integral homology, since the true boundary map onto \(H_1(S)=\mathbb Z w\) sends \(f\) to \(j w\) and \(s\) to \(m w\) with \(\gcd(j,m)=1\), by the [actual outer-mark theorem](poincare-r03-the-actual-planar-lens-dual-is-one-bridge-on-each-side-and-the-shared-fibre-mismatch-is-a-unit.md#2-the-genuine-outer-determinant-modulo-j). The genuine lens group is cyclic, so its full group element \(s\) generates. The \(J\)-factor becomes its genuine pants group, with the recorded based relation \(v_-v_+s=1\). Their true boundary amalgam quotient kills precisely \(f\) and identifies this \(s\) on both sides; eliminating \(v_-\) gives the exact group
\[
             \pi_1(P)/\langle\!\langle f\rangle\!\rangle
                  =C_j*\langle v_+\rangle,\qquad v_-=s^{-1}v_+^{-1}.
\]
Here \(f\) is killed in both factors because the actual attaching edge identifies it; no other internal word has been killed beyond this specified group quotient.

Read the actual correction \(u=\alpha\beta^{-1}\) in this group, with the genuine chosen paths, and call its image \(U\) (the same notation denotes its further image after imposing \(v^d=1\)). Now kill \(\mu=ut\) in the true outer HNN presentation. This eliminates \(t=u^{-1}\). The first displayed HNN relation becomes \(v_+^{C_0}=1\) after killing \(f\). The second is \(U^{-1}(s^{-1}v_+^{-1})U=v_+^D\). Multiplying gives the single additional relation \(s U v_+^D U^{-1}v_+=1\), exactly (1). These are equalities of actual quotient presentations by relation elimination, not a normal-form assertion after filling.

The genuine homology of the actual rejoined \(Z\) is \(\mathbb Z\), generated by its outer graph direction. From the actual [outer determinant computation](poincare-r03-the-actual-planar-lens-dual-is-one-bridge-on-each-side-and-the-shared-fibre-mismatch-is-a-unit.md#2-the-genuine-outer-determinant-modulo-j) the two face inclusion matrices into \(H_1(P)=\mathbb Z w\oplus\mathbb Z v_-\) are
\[
 I_1=\begin{pmatrix}j&0\\0&1\end{pmatrix},\qquad
 I_2=\begin{pmatrix}j&-m\\0&-1\end{pmatrix}.
\]
The actual graph homology exhausts \(H_1(Z)\), so \(\det(I_1-I_2G)=\pm1\). This actual signed determinant, using \(AD-BC_0=-1\), expands to
\[
 j[(1-A)(1+D)+BC_0]+m C_0=j(2+D-A)+m C_0.
\]
Thus \(m C_0\equiv\pm1\pmod j\) and \(C_0\ne0\) since \(j\ge2\). The determinant of \(G\) also makes \(D\) a unit mod \(d=|C_0|\), with \(A D\equiv-1\pmod d\). Multiplying the displayed determinant congruence by \(D\) modulo \(d\) gives \(j(D+1)^2\equiv\pm D\pmod d\), as asserted. In particular \(D+1\) is coprime to \(d\). This already proves the arithmetic, including \(d\) odd: otherwise the unit \(D\) is odd and \(D+1\) even. As an independent exact check, (1) is a quotient of the perfect common trace of the original integral homology sphere, and its abelianization is \(C_j\oplus C_d\) divided by \((1,D+1)\). Its perfectness makes this element a generator, giving \(\gcd(j,d)=\gcd(d,D+1)=1\); no relation involving the abelianization of the unknown word \(U\) remains since it cancels with its inverse.

Finally the group in (1) is the genuine common trace \(\pi_1(E)/\langle\!\langle\mu,\lambda\rangle\!\rangle\) with its additional true \(f\)-relation, since the preferred zero already kills the actual longitude. Thus every actual marked filled recipient of the same exterior has this quotient. The calculation provides an exact target for a supplied swept word \(U\); it does not identify that word up to length from the unmarked parameters \(j,r,k\), infer core avoidance of \(S\), or assert that a specific finite or nontrivial quotient exists for arbitrary \(U\).