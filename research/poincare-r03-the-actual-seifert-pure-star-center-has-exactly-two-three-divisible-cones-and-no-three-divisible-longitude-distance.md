# The actual Seifert pure-star center has exactly two three-divisible cones and no three-divisible longitude distance

**R617 — exact arithmetic in the genuine hypothetical Seifert-center row.** Retain the actual nonempty pure Conway star and its genuine Seifert central ordinary-double piece \(H_Y\) as in [the actual planar-base theorem](poincare-r03-the-actual-seifert-center-of-a-pure-conway-star-has-a-planar-base-and-a-fibre-slope-obstruction-to-two-singleton-contacts.md). Write \(\alpha_j\) for its actual cone orders, \(f_i\) for its regular-fibre slope on the \(i\)-th true boundary, and \(\lambda_i\) for the independently known-sphere preferred longitude of that same genuine active limb. Exactly two \(\alpha_j\) are divisible by three. Every integer \(\Delta(\lambda_i,f_i)\) is positive and prime to three. The actual connected regular inverse \(H_X\) has planar base, with three degree-one inverse boundary circles over each actual base boundary circle. The two distinguished cone points each lift once with cone order \(\alpha_j/3\) (an ordinary marked point if this is one); every other cone has three inverses of the original order.

More precisely let \(r_1,r_2\) be the three-valuations of the two distinguished cone orders and \(R=v_3|H_1(Y)|\) for the actual original ordinary double. Then \(R\ge \min(r_1,r_2)\), with equality if \(r_1\ne r_2\). The formula below records the possible cancellation when the two valuations are equal. These are actual compact-piece and homology statements, not an arbitrary rational cap or a source recognition proof.

## 1. The true longitude relations and mod-three rank

The actual ordinary double is precisely \(H_Y\) glued to the genuine ordinary active tangle doubles \(U_i\) along the original marked tori. Each \(U_i\) has the actual known-sphere knot-exterior homology map \(\mu_i\mapsto[\mu_i]\) generating \(H_1(U_i)=\mathbb Z\) and \(\lambda_i\mapsto0\). For the connected star of spaces, the map from the direct sum of the interface \(H_0\)'s to the piece \(H_0\)'s is injective; hence the integral Mayer–Vietoris presentation lets one eliminate each limb meridian generator with its genuine torus meridian relation. It gives exactly
\[
              H_1(Y;\mathbb Z)
          \cong H_1(H_Y;\mathbb Z)/\langle [\lambda_i]\ \text{for all }i\rangle .
\]
No assumption of a prior cap homeomorphism is made for this computation.

Choose actual boundary section slopes \(d_i\) for the planar Seifert model, and a common directed fibre \(h\), so \(\lambda_i=a_i h+c_i d_i\) with primitive coefficients and \(|c_i|=\Delta(\lambda_i,f_i)\). A genuine Seifert presentation has abelian generators \(h,x_j,d_i\) and relations
\[
 \alpha_j x_j+\beta_j h=0,\qquad
 \sum_j x_j+\sum_i d_i=b_0 h,\qquad
 a_i h+c_i d_i=0 ,
\]
where the last relations are precisely the preceding carried Mayer–Vietoris longitude relations and \(\gcd(\alpha_j,\beta_j)=1\). These signs fix the convention for \(b_0\); subsequent claims do not depend on choosing orientations of the actual primitive longitude slopes.

By the actual planar-base theorem at least two \(\alpha_j\) are divisible by three. Working over \(\mathbb F_3\), any one of those relations forces \(h=0\), since its \(\beta_j\) is a unit. The surviving \(x_j\)'s are exactly those for \(3\mid\alpha_j\), and the surviving \(d_i\)'s exactly those for \(3\mid c_i\), counting zero as divisible. Their only remaining relation is one sum with nonzero coefficients (there are at least two surviving variables). By [the actual cyclic three-primary layer theorem](poincare-r03-an-actual-simple-threefold-integral-homology-sphere-source-with-finite-double-homology-has-cyclic-three-primary-profinite-layers-and-unique-monodromy.md), the genuine \(H_1(Y;\mathbb F_3)\) has dimension exactly one. Thus
\[
               \#\{j:3\mid\alpha_j\}+\#\{i:3\mid c_i\}=2 .
\]
The existence of at least two distinguished cones proves both exact claims, including exclusion of every fibre longitude.

## 2. Actual cover and integral signed valuation

The actual connected degree-three central cover is obtained from the marked character on the base orbifold, because it kills the regular fibre. That character is trivial on all base boundaries by the true degree-one lifting at pure ports. It is nontrivial on exactly the two distinguished cone generators (its total sum is zero, and no other cone can carry nonzero image). Thus at each distinguished cone the underlying base cover has one preimage of local degree three, with orbifold order \(\alpha_j/3\). At every other cone the three real inverse points keep that old order. Each actual boundary circle has three degree-one preimages. Cap those base boundary circles upstairs and downstairs by ordinary disks; the marked surface cover extends unbranched on all cap disks, so is a connected degree-three cover of a sphere, branched at exactly two points of full index three. Its underlying Euler characteristic is \(3\cdot2-2(3-1)=2\). This proves that its upper closed base is a sphere, and hence the actual central upper base is planar with the indicated true boundaries.

Because every \(c_i\) is nonzero, the displayed integral presentation gives, by rational row elimination and determinant,
\[
 |H_1(Y;\mathbb Z)|
   =\left| \left(\prod_j\alpha_j\right)\left(\prod_i c_i\right)
             \left(b_0+\sum_j\frac{\beta_j}{\alpha_j}
                         +\sum_i\frac{a_i}{c_i}\right)\right| .
\]
The parenthesized sum is nonzero since the actual ordinary knot double has finite first homology. All its terms except the two distinguished cone contributions are three-integral. Those two have valuations \(-r_1,-r_2\) since their numerators are units. Therefore the valuation of the sum is at least \(-\max(r_1,r_2)\), and equals that bound when the two valuations differ (there is then a unique lowest-valuation term). The prefactor contributes \(r_1+r_2\) and no other three-power. This proves the claimed exact lower bound and equality case, leaving cancellation in the equal case to the actual signed sum. \(\square\)
