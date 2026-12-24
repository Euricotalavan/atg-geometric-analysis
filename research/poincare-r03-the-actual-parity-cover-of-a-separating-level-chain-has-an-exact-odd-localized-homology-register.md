# The actual parity cover of a separating level chain has an exact odd-localized homology register

Use the genuine ordered separating level chain and its [actual signed page register](poincare-r03-actual-separating-level-chains-have-a-signed-circle-normalizer-character-register.md), with the real meridians \(\mu_i\), longitudes \(\lambda_i\), and signed primitive fillings \(p_i\mu_i+q_i\lambda_i\). Let \(Y\) be the actual **closed** filled manifold. Choose a nonzero meridional parity vector \(e=(e_i)\), with \(e_i=1\) only when \(p_i\) is even (zero allowed). It defines an actual epimorphism \(\epsilon:\pi_1(Y)\to C_2\) trivial on both genuine old banks, sending the true \(\mu_i\) to \(e_i\). Let \(\widetilde Y_e\to Y\) be its genuine connected unbranched double cover, with its actual deck involution \(\tau\). Put \(k=\#\{i:e_i=1\}\ge1\) and \(R=\mathbb Z[1/2]\). The exact negative deck module is
\[
 H_1(\widetilde Y_e;R)^-
     \ \cong\ (B(e)\otimes_{\mathbb Z}R)\
          \oplus\!\!\bigoplus_{e_i=0}(C_{|p_i|}\otimes_{\mathbb Z} R)\
          \oplus R^{\,k-1},
 \qquad B(e)=H_1(S;\mathbb Z)/(L_A+R(e)L_B).
\]
Here \(R(e)\) is the same ordered product of actual signed page involutions, \(C_0=\mathbb Z\), \(C_1=0\) in the additive formula. Negative means \(\tau=-1\), not the homology of a quotient by a deck relation over \(\mathbb Z\). The \(k-1\) coordinates are marked by the true remaining sign-one meridians after fixing a reference sign-one meridian; the \(B(e)\) coordinate retains its actual \(H_1(S)\) marking. This is an exact odd-localized module, including its odd torsion, not a claim about the integral \(2\)-primary part.

The positive summand is the actual base \(H_1(Y;R)\). For an integral homology sphere original, \(B(e)\) is finite odd as in the signed page theorem, and the first Betti number of the actual double cover is
\[
                 b_1(\widetilde Y_e)
                   =\#\{i:p_i=0\}+ \#\{i:e_i=0,\ p_i=0\}+k-1.
\]
In particular if all filled numerators are nonzero, this exact Betti number is \(k-1\). None of this recognizes the unfilled original or identifies the integral cover homology.

## 1. Use the true same sheet-sign registry with arbitrary coefficients

The actual one-bank killed quotient maps to \(C_2\) by the specified parities: the true relation \(\mu_i^{p_i}=1\) is compatible precisely under the stated even condition in every sign-one slot. The old banks are killed and at least one real meridian maps nontrivially, so the induced double cover is connected and genuine.

Let \(A\) be any \(R\)-module, with the sign action from \(\epsilon\). A crossed homomorphism \(d:\pi_1(Y)\to A\) represents a homomorphism \(\pi_1(Y)\to A\rtimes C_2\) with the second coordinate \(\epsilon\):
\[
 d(xy)=d(x)+(-1)^{\epsilon(x)}d(y).
\]
The same genuine page-and-drill presentation gives its complete parameter set. These are the usual degree-one local-system cocycles: for a one-vertex CW presentation, the degree-two cell conditions impose the crossed relation on each attaching word, and degree-zero coboundaries are precisely the principal crossed homomorphisms. No asphericity is needed. On the near bank the values lie in the abelian first factor. On each real upper face the first actual page has unchanged values and the second has them multiplied by \((-1)^{e_i}\) because of the true once-meridional conjugation, entirely independent of the additive meridian coordinate. In these real accesses the true longitude is a separating page boundary and has zero additive coordinate. As in the circle proof the initial old coordinate is exactly a map \(B(e)\to A\). Each \(e_i=0\) assignment is an arbitrary \(a_i=d(\mu_i)\in A\) with \(p_i a_i=0\); each \(e_i=1\) assignment is arbitrary in \(A\), because \((a_i,1)^2=(0,0)\) in the additive \(\pm1\) semidirect product and the actual numerator is even. Conversely the true local star presentations and final old \(L_B\) condition give an actual crossed homomorphism for every such choice. This is the same physical construction with an arbitrary module in place of a circle, not a conclusion from equality of abstract deformations.

Modding out by principal crossed homomorphisms changes none of the old coordinate or sign-zero meridional coordinates, and changes every sign-one \(a_i\) by the same \(2a\) (up to the common convention on the sign of a coboundary). Because \(2\) is invertible on \(A\), using one actual sign-one meridian as reference uniquely normalizes its value to zero. Thus for every \(A\) the marked twisted cohomology \(H^1(Y;A_\epsilon)\) is naturally isomorphic to
\[
 \operatorname{Hom}_R\!\left(
      (B(e)\otimes R)\oplus\!\!\bigoplus_{e_i=0}(C_{|p_i|}\otimes R)
                   \oplus R^{k-1},\ A\right).
\]
The naturality here includes arbitrary \(R\)-linear coefficient maps, not only maps between fields. In particular it retains all odd-primary torsion information.

## 2. Read the actual cover idempotents, not just a character count

Use any actual finite CW structure of \(Y\) and its lifted \(R\)-chains. The deck idempotents \((1\pm\tau)/2\) split the chain complex. Twisted cochains with the above sign coefficient identify with \(R\)-linear cochains on its negative direct summand: in each actual lifted cell pair the sign cochain takes opposite values. This identifies the differential as well, by the same actual monodromy; no comparison between different coverings is involved. The chain summands are projective over the PID \(R\). Since the cover is connected, its negative \(H_0\) is zero. The universal coefficient sequence in degree one thus identifies \(H^1(Y;A_\epsilon)\), naturally for all \(A\), with \(\operatorname{Hom}_R(H_1(\widetilde Y_e;R)^-,A)\). Comparing the two natural descriptions gives the asserted module isomorphism by representability: evaluate each natural transformation on the identity of its representing module, obtaining mutually inverse \(R\)-linear maps. Working over \(R\) is essential to both the normalized sign-one coordinate and the chain splitting.

On the positive chain summand, projection to \(Y\) and the sum over the actual lifted cell pair give inverse chain identifications after dividing by two, so the positive homology is \(H_1(Y;R)\). In any oriented starting manifold, the genuine disjoint spanning pages give the actual integral split \(H_1(Y)=H_1(M)\oplus\bigoplus_i C_{|p_i|}\). Indeed in the pair sequence for the exterior the \(s\) meridians inject because all \(c_i\) are nullhomologous in \(M\), and their left inverse is actual crossing against the \(s\) disjoint spanning pages. Each true longitude bounds its genuine page so the fillings impose exactly their independent numerator multiples. In the IHS case \(B(e)\) is finite, so this positive summand contributes one free generator per zero numerator, and the displayed negative summand contributes one per sign-zero zero numerator and \(k-1\) from the sign-one differences. This proves the exact Betti statement and specifies the odd torsion on both deck eigensummands. No integral splitting at the prime two is inferred.