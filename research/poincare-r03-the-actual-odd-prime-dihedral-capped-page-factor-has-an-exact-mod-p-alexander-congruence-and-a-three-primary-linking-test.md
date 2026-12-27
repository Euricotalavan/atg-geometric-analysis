# The actual odd-prime dihedral capped-page factor has an exact mod-\(p\) Alexander congruence and a three-primary linking test

**R614 — actual deck-filtered cellular chains in characteristic \(p\).** Use the same actual fibred odd-prime irregular dihedral branch and its genuine cyclic closed-page cover \(\bar F'\to\bar F\), with actual carried monodromies \(\bar\psi,\bar h\) and monic polynomials \(D_L(t),P_p(x)\) of [the actual even reciprocal factorization](poincare-r03-every-actual-odd-prime-dihedral-fibred-branch-has-an-even-reciprocal-capped-page-monodromy-factor.md). Then the exact polynomial identity over \(\mathbb F_p[t]\) is
\[
             (t^2-1)^{p-1}P_p(t^2)
            =\bigl(D_L(t)D_L(-t)\bigr)^{(p-1)/2}.
\]
In particular if \(D_L(t)\) has algebraic root multiplicity \(a\) at \(-1\) over \(\mathbb F_p\), then \(a\) is positive even, hence at least two. The other sign is not a root of \(D_L(t)\), since \(D_L(1)=\pm1\) integrally. The polynomial
\[
    U_p(t^2)=\frac{D_L(t)D_L(-t)}{(t^2-1)^2}\quad\text{in }\mathbb F_p[t]
\]
is a genuine even monic polynomial (division is exact, not a rational-polynomial convention). Consequently \(U_p(x)\in\mathbb F_p[x]\) and
\[
          P_p(x)=U_p(x)^{(p-1)/2}\pmod p,\qquad
          \operatorname{ord}_{x=1}(P_p\bmod p)=\tfrac{p-1}{2}(a-2).
\]

If the actual irregular source is additionally a mod-\(p\) homology sphere, then the \(-1\) eigenspace of the true lower capped-page homology map over \(\mathbb F_p\) has dimension exactly one: its algebraic multiplicity \(a\) is the size of one Jordan block, not a count of independent eigenvectors. For the actual simple threefold integral-homology-sphere fibred branch with signed \(l=2d\) in the predecessor, this yields the precise ordinary integer test
\[
       3\mid d \quad\Longleftrightarrow\quad
       (t+1)^4\text{ divides }D_L(t)\text{ in }\mathbb F_3[t].
\]
The left side includes the actual zero-linking possibility \(d=0\). This is a restriction on the actual marked branch polynomial and carried linking number, not an assertion that any particular Jordan block or linking number occurs, or that an arbitrary branch source is recognized.

## Proof

Choose an ordinary finite CW decomposition of the actual closed lower page \(\bar F\) and lift it to the genuine ordinary cyclic degree-\(p\) page covering. Work over \(k=\mathbb F_p\), write \(S\) for the actual rotation acting on the cellular chains upstairs, and put \(R=k[C_p]\) with \(\epsilon=S-1\). Thus \(R\cong k[\epsilon]/(\epsilon^p)\). The actual cellular chain groups \(C_i(\bar F';k)\) are free \(R\)-modules with one actual chosen lifted cell for each lower cell, since the cover is ordinary across the page capping discs as well as the original open surface.

Take a cellular approximation of the actual \(\bar h\) on the fixed lower CW structure. Lift the approximating homotopy starting at the actual \(\bar\psi\); its terminal map is cellular upstairs, since the lifted CW structure is the ordinary covering structure. The lifted map induces the original actual \(\bar\psi_*\) on homology. Its deck conjugation is still inversion: the lifted homotopy of each point and its rotated mate respects the same deck relation at every time by the uniqueness of path lifting, so the terminal map satisfies the literal equality with the inverse rotation as well. Hence its actual induced \(k\)-linear chain map \(f_i'\) is semilinear for \(S\mapsto S^{-1}\) on the free modules \(C_i(\bar F';k)\). This choice of cellular approximation needs no individual cap disc pointwise fixed by the return map, and the lower and lifted actual deck markings remain unchanged.

The filtration by \(\epsilon^j C_i\), \(0\le j\le p\), is preserved by these chain maps and the differentials. Indeed the latter are \(R\)-linear by true covering equivariance, and the former send \(\epsilon\) to \(S^{-1}-1=-\epsilon+\epsilon^2-\cdots\), whose leading term is \(-\epsilon\). The natural quotient \(C_i/\epsilon C_i\) is identified by pushing the actual chosen cells with \(C_i(\bar F;k)\), with its exact lower differential and chain map \(f_i\). For each \(0\le j<p\), multiplication by \(\epsilon^j\) from this quotient into \(\epsilon^j C_i/\epsilon^{j+1}C_i\) is an isomorphism of \(k\)-vector spaces because \(C_i\) is a free \(R\)-module. Under it the induced differential is the same lower differential, and the induced return map is \((-1)^j f_i\), since semilinearity gives \((S^{-1}-1)^j\equiv(-1)^j\epsilon^j\pmod{\epsilon^{j+1}}\). Thus the actual graded chain maps are precisely \((p+1)/2\) copies of \(f_\bullet\) and \((p-1)/2\) copies of \(-f_\bullet\).

Take determinants of \(tI-f_i'\) on these filtered vector spaces. The determinant of a linear operator preserving a finite filtration is the product on its successive actual quotients by block triangularity. For any finite chain complex and chain endomorphism \(u_\bullet\) over \(k\), multiplicativity of characteristic polynomials in the two short exact sequences through its cycles and boundaries gives the alternating rational-polynomial identity
\[
   \prod_i\det(tI-u_i|C_i)^{(-1)^i}
       =\prod_i\det(tI-u_{*,i}|H_i)^{(-1)^i}.
\]
Indeed the boundary-space factors in adjacent degrees cancel, leaving exactly the homology factors; this argument does not require a chain map to be an isomorphism. Apply this identity to the upstairs map and to the two types of graded lower complexes. For the connected closed oriented surfaces both original homology maps act by \(+1\) on \(H_0,H_2\), because the actual lifts preserve orientation. The negative endomorphism on the lower chain complex acts by \(-1\) on these two homologies, and on its \(2g\)-dimensional \(H_1\) its determinant polynomial is \(D_L(-t)\), because \(2g\) is even. Let \(D'(t)=\det(tI-\bar\psi_*|H_1(\bar F';k))\). Reduction of the integral characteristic polynomial really gives this polynomial, as the integral surface \(H_1\) is free and its reduction is the actual field homology. The chain identity and the filtration therefore give
\[
 \frac{(t-1)^2}{D'(t)}
  =
  \left(\frac{(t-1)^2}{D_L(t)}\right)^{(p+1)/2}
  \left(\frac{(t+1)^2}{D_L(-t)}\right)^{(p-1)/2}
\]
in \(k(t)\). Cross multiplication, followed by cancellation of the nonzero formal polynomial \((t-1)^2\), yields the true polynomial equality
\[
   D'(t)(t^2-1)^{p-1}
      =D_L(t)^{(p+1)/2}D_L(-t)^{(p-1)/2}.
\]
The predecessor's actual integral factorization reduces to \(D'(t)=D_L(t)P_p(t^2)\). Since \(D_L\) is monic, it is a nonzero element of the polynomial ring in this field, so cancel it in the last equality. This is exactly the claimed congruence.

As \(D_L(1)=\pm1\), the vanishing order at \(t=1\) of the congruence's right side is \(\tfrac{p-1}{2}a\); that on its left is at least \(p-1\). Thus \(a\ge2\), and the same root calculation at \(t=-1\) confirms that \(D_L(t)D_L(-t)\) is divisible by \((t^2-1)^2\). The reciprocal identity of the lower monic symplectic polynomial is \(D_L(t)=t^{2g}D_L(t^{-1})\). At \(t=-1\) the map \(t\mapsto t^{-1}\) fixes the root with derivative \(-1\), and the factor \(t^{2g}\) takes value one. Comparing the first nonzero terms in the expansions proves \((-1)^a=1\) in \(k\), hence \(a\) is even since \(p\) is odd. The quotient \(D_L(t)D_L(-t)/(t^2-1)^2\) is monic and even because numerator and denominator are even and the denominator is nonzero. Therefore it has the asserted even form \(U_p(t^2)\); cancel the denominator power in the proved congruence and identify the injection \(k[x]\to k[t]\), \(x\mapsto t^2\). Its order at \(x=1\) equals \(a-2\), since \(t^2-1\) has a simple root at \(t=1\) in odd characteristic. This proves the precise multiplicity formula.

To verify the additional geometric-multiplicity claim use the actual ordinary double cover of the lower knot exterior given by time two in its fibration, and complete by the true meridian \(\mu^2\) as the ordinary double branched cover \(Y\) over this same \(L\). The lower time-two bundle has true connected page \(F\) and monodromy \(h^2\), and its ordinary Wang sequence identifies its fibre subgroup in \(H_1\) with the actual integral cokernel \(H_1(F)/ (h_*^2-I)H_1(F)\). The actual meridional cap \(\mu^2\) kills the real time splitting and nothing in that cokernel. Hence \(H_1(Y;\mathbb Z)\) is this actual cokernel. Since \(h_*-I\) is an invertible integral matrix by the actual known-sphere knot's time-one \(H_1=\mathbb Z\), and commutes with \(h_*+I\), its image relation is exactly that of \(h_*+I\). Also capping the single lower boundary does not change this actual \(H_1\) matrix. The previous [odd-prime cyclic primary theorem](poincare-r03-every-actual-odd-prime-dihedral-mod-p-homology-sphere-source-with-finite-double-homology-has-cyclic-p-primary-layers-and-unique-monodromy.md), under the supplied mod-\(p\) homology sphere condition, says the actual \(B_p=H_1(Y)_{(p)}\) is nontrivial cyclic. Thus \(\dim_k\operatorname{coker}(\bar h_*+I)=1\). This square matrix has one-dimensional kernel, proving exactly one Jordan block at the rational field root \(-1\), of size the already determined algebraic multiplicity \(a\). Nothing about geometric multiplicity follows merely from the even-polynomial congruence without this actual homology condition.

Finally, for \(p=3\) and the actual integral-homology-sphere branch source the predecessor gives \(|P_3(1)|=|d|\) over \(\mathbb Z\). Reduction and the proved multiplicity formula then say precisely that \(P_3(1)=0\bmod3\) if and only if \(a>2\). Since \(a\) is positive even, this is exactly \(a\ge4\), giving the displayed linking test with no unproved sign normalization. \(\square\)
