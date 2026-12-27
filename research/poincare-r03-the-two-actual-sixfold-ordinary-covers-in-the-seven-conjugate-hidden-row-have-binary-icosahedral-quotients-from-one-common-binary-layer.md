# The two actual sixfold ordinary covers in the seven-conjugate hidden row have binary icosahedral quotients from one common binary layer

**R623 — shared genuine binary lift in the conditional seven-conjugate row.** Keep the actual hyperbolic integral homology sphere \(W\) and the two genuine ordinary degree-six hyperbolic manifold covers \(W_1,W_2\to W\) of [the exceptional six-letter comparison](poincare-r03-the-seven-conjugate-hidden-row-has-an-outer-six-letter-simple-branch-cover-with-a-marked-pair-of-degree-six-ordinary-covers.md). These have actual group images the two point stabilizers \(A_5\) in the genuine quotient
\[
                  \varrho:\Gamma=\pi_1(W)\twoheadrightarrow A_6
\]
using respectively the original and outer six-letter markings. The inverse image \(\widehat A_6\) of the ordinary permutation representation \(A_6<SO(6)\) in \(\operatorname{Spin}(6)\to SO(6)\) is a nonsplit central double of \(A_6\). The actual \(\varrho\) has a unique lift
\[
                     \widehat\varrho:\Gamma\twoheadrightarrow\widehat A_6
\]
to this specified extension, and the lift is surjective. Its genuine regular kernel manifold cover \(\widehat W\to W\) has degree \(720\); it is a genuine ordinary connected double cover of the common regular degree-\(360\) manifold layer of the two sixfold diagrams.

The restriction of \(\widehat\varrho\) to each of the two actual degree-six subgroups \(\pi_1(W_i)\subset\Gamma\) surjects onto a binary icosahedral group \(2I\) of order \(120\). Thus the same actual \(\widehat W\) is a genuine ordinary regular \(2I\)-cover of each of these actual \(W_i\), with its central double quotient their common regular \(A_5\)-cover. This construction uses the given perfect integral homology sphere \(W\) for the binary lift: no homology-sphere assertion about the two degree-six recipients is needed. It is not a claim of a compact \(SU(2)\) representation of \(\widehat A_6\) itself, or of occurrence or recognition of any actual seven-conjugate row.

## 1. Exact nonsplit Spin pullback and the genuine group lift

Use the real six-dimensional permutation representation on the six original other letters. Even permutations are positive orthogonal maps. Their inverse image under the ordinary double covering \(\operatorname{Spin}(6)\to SO(6)\) gives the central extension
\[
            1\longrightarrow\{1,-1\}\longrightarrow
             \widehat A_6\longrightarrow A_6\longrightarrow1 .
\]
This is the inverse image of the concrete finite permutation subgroup, so has order \(720\). It is nonsplit for an elementary reason that also controls both actual point stabilizers. Every nonidentity involution in \(A_6\) is a product of two disjoint transpositions: one or three transpositions would have odd sign, and an involution can have only disjoint transpositions as its nontrivial cycles. Its permutation matrix is minus identity on the two-dimensional span of the respective normalized difference vectors of the two swapped coordinate pairs, and identity on the orthogonal complement. It is therefore the rotation by angle \(\pi\) in that plane. Its two Spin lifts both square to the nontrivial kernel element \(-1\): explicitly in the real Clifford algebra with unit-vector square \(-1\), the lifts are \(\pm u v\) for orthonormal unit vectors \(u,v\) spanning the indicated plane; their square is \(-1\) by anticommutation. Hence every such involution has only order-four lifts, and no subgroup section of \(A_6\) is possible. This argument uses the defining local double covering, not a classification of its Schur multipliers.

The actual \(W\) is closed hyperbolic, hence it is aspherical with universal cover the real hyperbolic three-space. Its integral homology sphere condition gives
\[
                 H^2(\Gamma;C_2)=H^2(W;C_2)=0,\qquad
                 H^1(\Gamma;C_2)=0 .
\]
The coefficient action here is trivial because the finite kernel is central. Thus the pullback of this central extension along the actual \(\varrho\) splits and yields a group homomorphism \(\widehat\varrho\) lifting \(\varrho\). More explicitly, choose a section of the finite extension as a set map, take its central 2-cocycle and pull it back to \(\Gamma\). Its cohomology class is zero by the displayed calculation, so adjusting the set-theoretic lift by a central 1-cochain makes its multiplication exact. Two lifts differ by a homomorphism to \(C_2\), hence are equal by the other displayed vanishing. The image of this unique lift projects onto \(A_6\) by the actual surjectivity of \(\varrho\). If it did not contain the central kernel, projection on that image would be an isomorphism onto \(A_6\) and a section, contrary to the verified involution lift obstruction. Thus the lift is surjective onto \(\widehat A_6\).

The actual kernel is an index-\(720\) normal subgroup of the true torsion-free group \(\Gamma\), contained in \(\ker\varrho\), with additional index two there. Ordinary hyperbolic manifold coverings therefore give the single genuine upper binary layer stated above and its actual central twofold deck quotient. We have not obtained it by lifting a representation of the ordinary unknown underlier \(Q\).

## 2. The two marked \(A_5\) subgroups and their binary extensions

Let \(A_{5,i}\le A_6\) be the actual point stabilizer in the respective original or exceptional action. In that action it is precisely the alternating subgroup on the five remaining letters, hence genuinely isomorphic to \(A_5\). The actual subgroup \(\Gamma_i=\pi_1(W_i)\) is \(\varrho^{-1}(A_{5,i})\) by the real covering construction. Therefore the restriction of the lift maps it onto the full inverse image \(\widehat A_{5,i}\) in \(\widehat A_6\): for any element of that inverse image choose its genuine antecedent under the surjection \(\widehat\varrho\); its downstairs image under \(\varrho\) lies in \(A_{5,i}\), so that antecedent is already in \(\Gamma_i\). The inverse image has order \(120\), and is a nonsplit central double of \(A_5\) since every nontrivial involution of the subgroup is still an involution in the actual original \(A_6\) and thus has only order-four lifts.

Here the elementary binary identification does not need a general classification of central extensions of finite simple groups. For a genuine \(A_5\) use the classical spherical triangle presentation
\[
                   A_5=\langle a,b\mid a^2=b^3=(ab)^5=1\rangle
\]
of the orientation-preserving icosahedral rotation group. For instance the usual five-letter generators \(a=(12)(34), b=(135)\) have the indicated orders and generate \(A_5\): their product has order five, their generated group's order is divisible by \(2,3,5\), and order thirty is excluded by simplicity. The order-sixty presentation is equivalently the classical orientation-preserving spherical \((2,3,5)\) triangle reflection construction. In any of the two genuine extensions \(\widehat A_{5,i}\), denote its nontrivial central element by \(z\). Lift these actual \(a,b\) to \(A,B\). We have \(A^2=z\) by the Spin calculation. The sign of \(B\) can be chosen to give \(B^3=1\) because the exponent three is odd. Subsequently the sign of \(A\) can be chosen to give \((AB)^5=z\) because the exponent five is odd, without changing \(A^2=z\). These chosen lifts generate the whole extension since they project onto \(A_5\) and contain \(z=A^2\). Both extensions are consequently quotients of the same presented group
\[
 \langle A,B,z\mid z^2=1,\ z\text{ central},\
                    A^2=z,\ B^3=1,\ (AB)^5=z\rangle .
\]
This group has order at most \(120\), because its quotient by the central subgroup of order at most two generated by \(z\) is exactly the indicated order-sixty triangle group. It also surjects onto the genuine classical binary icosahedral group \(2I\) of order \(120\), obtained by taking the inverse image of the actual icosahedral rotation group under \(SU(2)\to SO(3)\): its nontrivial involutions downstairs lift to order four, and the same sign choice gives the displayed lift relations. Hence all three surjections (to the two actual extensions and to \(2I\)) are isomorphisms by order. In particular the two finite images on the real \(W_i\) can each be identified with a genuine binary icosahedral group in \(SU(2)\).

The exact ordinary subgroup indices now give \([\Gamma_i:\ker\widehat\varrho]=120\) with the stated quotient, and \([\Gamma_i:\ker\varrho]=60\) with quotient \(A_{5,i}\). These are actual regular manifold covers, and the central quotient relates the two levels in each diagram. Both diagrams have the same genuine \(\widehat W\) since their kernels there are the same original \(\ker\widehat\varrho\). No assertion of a simultaneous compact realization of the whole order-\(720\) group, or of an extension of this lift to the original branched reflection quotient, has been made. \(\square\)
