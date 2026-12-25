# Every actual cyclic native half-Alexander module has its principal normalized presentation

For each genuine native orientation double \(E\to M\) in the [general native half-norm theorem](poincare-r03-every-actual-native-quotient-has-an-integral-half-alexander-norm-without-a-cyclic-fox-presentation.md), write \(A_M\) for the actual integral half-Alexander module over \(\Lambda=\mathbb Z[t,t^{-1}]\), with actual normalized half-polynomial \(D_M\). Then \(A_M\) has no torsion as an **abelian group**. If it is cyclic over \(\Lambda\), it is necessarily \(\Lambda/(D_M)\). No assertion of cyclicity for an arbitrary native quotient is made.

In particular in a supplied [actual equivariant hyperbolic descent](poincare-r03-every-actual-native-exterior-over-a-nonstandard-su2-cyclic-integral-homology-sphere-reduces-to-a-hyperbolic-exterior-by-strict-degree-one-steps.md) starting with a genuine cyclic half-module, all actual replacement modules stay principal cyclic. At a genuine fixed-leaf extraction, the actual centered pattern and extracted factors satisfy the integral comaximality test
\[
                    \bigl(D_{M_P}(t),D_N(t^w)\bigr)=\Lambda .
\]
Thus the extra principal hypothesis in the [conditional CRT proof](poincare-r03-the-actual-native-hyperbolic-descent-has-a-half-alexander-quotient-and-a-conditional-crt-extraction-obstruction.md) is automatic in this genuine cyclic setting. The test retains the actual marked extraction, nonzero odd winding, and native ambient hypotheses.

## 1. Integer-torsion freeness from the actual cut matrix

The native exterior \(E\) is the genuine exterior of a knot in an integral homology sphere \(Q\); no fibration or irreducibility is needed in this step. Choose an actual connected orientable Seifert surface with one boundary of genus \(g\). Write \(F\) for its proper part in \(E\) and \(W\) for the actual exterior cut along \(F\), including its two genuine face copies. Up to rounding the product corners and adjusting collars of the knot, this cut-open manifold is the complement of the interior of a regular product neighborhood \(N\) of the spanning surface in \(Q\). In particular the relative homology \(H_i(Q,W;\mathbb Z)\) is \(H_i(N,\partial N;\mathbb Z)\) by excision. By duality this is \(H^{3-i}(N;\mathbb Z)\), since \(N=F\times I\) up to the boundary collars and is orientable. As the actual \(Q\) is an integral homology sphere, the pair sequence gives \(H_1(W)=H^1(N)=\mathbb Z^{2g}\), and \(W\) is connected (use \(H_1(Q,W)=H^2(N)=0\) and \(H_0(Q,W)=H^3(N)=0\)). The actual two face inclusions give two integral \(2g\)-square matrices \(P_+,P_-\) from \(H_1(F)\) to \(H_1(W)\) in any real integral bases.

Stack the actual cut copies along their face identifications to make the infinite cyclic cover of \(E\), in the actual preferred meridian deck variable \(s\). The genuine equivariant Mayer--Vietoris sequence gives
\[
 H_1(F)\otimes\mathbb Z[s^{\pm1}]
 \xrightarrow{P_+-sP_-}
 H_1(W)\otimes\mathbb Z[s^{\pm1}]
 \longrightarrow H_1(\widetilde E)
 \longrightarrow \mathbb Z[s^{\pm1}]\xrightarrow{1-s}\mathbb Z[s^{\pm1}],
\]
possibly reversing the chosen face names and \(s\) together. The final map is injective, so the actual cut matrix presents the module, as in the usual Seifert-matrix proof. In the ordinary one-level gluing recovering \(E\), the corresponding map on \(H_0(F)\to H_0(W)\) is zero and the crossing map \(H_1(E)\to H_0(F)\) is an isomorphism: the actual meridian has one signed transverse intersection with the Seifert surface and generates the actual \(H_1(E)=\mathbb Z\). Thus \(P_+-P_-\) is surjective between free integral groups of the same rank, and its determinant is \(\pm1\). This includes genus zero with the empty matrix.

For every ordinary prime \(\ell\), reduction of the Laurent determinant of \(P(s)=P_+-sP_-\) at \(s=1\) is still \(\pm1\) modulo \(\ell\). Hence the square matrix \(P(s)\bmod\ell\) is injective over the integral domain \(\mathbb F_\ell[s^{\pm1}]\), by the adjugate identity. If an actual module class represented by \(v\) is killed by \(\ell\), then \(\ell v=P(s)h\) in the free integral Laurent target. Reduction gives \(h=0\bmod\ell\), so \(h=\ell h_0\). Cancellation of \(\ell\) in that free target gives \(v=P(s)h_0\). Thus the actual Alexander module has no \(\ell\)-torsion and hence no nonzero finite-order integral element.

The [actual half-norm construction](poincare-r03-every-actual-native-quotient-has-an-integral-half-alexander-norm-without-a-cyclic-fox-presentation.md) identifies the ordinary and the half infinite cyclic covering spaces: the actual orientation double corresponds to the reduction modulo two of the primitive downstairs half-character, and the primitive upstairs character is its restriction divided by two. Thus their kernels are identical and the two modules have exactly the same underlying abelian group, with \(s=t^2\). This proves the claimed integer-torsion freeness on \(A_M\).

## 2. Integral saturation of the annihilator and the true CRT consequence

For any actual half-module the rational Laurent module is torsion, by the genuine half-norm proof. Write \(I=\operatorname{ann}_\Lambda(A_M)\). This ideal is saturated with respect to nonzero integers: if \(nf\in I\) for a nonzero integer \(n\), then every \(f a\), \(a\in A_M\), is killed by \(n\), so \(f a=0\) by §1. Thus \(I=I\mathbb Q[t^{\pm1}]\cap\Lambda\). The rational ideal is nonzero: the module is finitely generated and rational torsion, so a common integral multiple of the rational annihilators of finitely many generators kills them rationally, and integer-torsion freeness makes it kill them integrally.

If the actual module is cyclic, \(A_M\cong\Lambda/I\), including the zero module with \(I=\Lambda\). The rational ideal is principal and is generated up to units by the actual rational order, namely the primitive integral \(D_M\) from the half-norm theorem. Gauss' lemma in the Laurent UFD gives
\[
 (D_M)\mathbb Q[t^{\pm1}]\cap\mathbb Z[t^{\pm1}]=(D_M):
\]
multiply a proposed Laurent quotient by a Laurent unit to reduce to the ordinary primitive-polynomial divisibility statement over \(\mathbb Z[t]\). The integral saturation therefore gives \(I=(D_M)\), as claimed. This is a consequence of the actual topology and integer torsion freeness, not a claim that every cyclic quotient of an abstract Laurent ring has principal annihilator.

Finally the genuine replacement maps have the integral module epimorphisms of the cited CRT proof. A quotient of an actual cyclic module stays cyclic, and each actual replacement remains an orientation double of the indicated genuine knot exterior in an integral homology sphere. Hence the new principality assertion holds inductively throughout these supplied replacement steps. At the genuine fixed-leaf extraction the [actual half-module splitting](poincare-r03-an-actual-native-fixed-leaf-extraction-gives-a-split-half-alexander-module-and-an-odd-winding-factor.md) gives the actual direct sum of the pattern module and the induced extracted module. Apply §3 of the cited conditional CRT proof with the now established actual principal presentation to obtain the displayed integral comaximality. In particular any actual common nonzero-parameter root of the two reductions over any field rules out that supplied extraction of a cyclic native module. This does not force the existence of a particular extraction, and does not require a fibre or arbitrary manifold recognition.
