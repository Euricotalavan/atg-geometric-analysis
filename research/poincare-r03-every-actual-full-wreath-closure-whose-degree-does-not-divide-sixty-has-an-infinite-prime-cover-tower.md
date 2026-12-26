# Every actual full wreath closure whose degree does not divide sixty has an infinite prime cover tower

**R577 — determinant-free extension to the actual full cyclic-degree register.** Supply an actual normalized simple irregular degree-three knot covering of the known sphere, with integral homology sphere source \(Q\), actual disk-bounding ramification \(B\), and true pseudobranch \(J\). Keep the genuine original regular closure \(N\), its three actual oriented inertia cores \(F_i\), and the actual full wreath closures \(Y_m\) of [the genuine wreath theorem](poincare-r03-every-actual-cyclic-ramified-branch-of-a-normalized-threefold-cover-has-an-exact-regular-wreath-closure.md), for every integer \(m\ge2\). The [genuine integral inertia register](poincare-r03-an-actual-simple-threefold-cover-over-a-homology-sphere-has-an-exact-regular-closure-determinant-and-linking-register.md) gives that each \(F_i\) is integrally nullhomologous in \(N\) and that \(N\) is a rational homology sphere with its actual finite first homology of odd order.

For **any prime** \(p\mid m\), put \(n=p^{v_p(m)}\) and \(s=\dim_{\mathbb F_p}H_1(N;\mathbb F_p)\). If any one of
\[
 n\ge7,\qquad
 n\ge4\text{ and }s\ge1,\qquad
 n\ge3\text{ and }s\ge2
 \tag{1}
\]
holds, then the actual full three-inertia orbifold group
\[
             \Gamma_m=\pi_1^{\rm orb}(N;F_1,F_2,F_3;m)
\]
has a strictly Golod–Shafarevich pro-\(p\) presentation. The genuine ordinary manifold group \(\pi_1(Y_m)\) has infinite pro-\(p\) completion and actual nested regular ordinary covers of unbounded \(p\)-power degree. This assertion does **not** require \(p\) to be prime to the old determinant; \(p=2\) is permitted in the first row, including every degree divisible by eight. The sufficient conditions in (1) are not claimed to be necessary. In particular all \(m\not\mid60\) satisfy the first row for some prime divisor \(p\) of \(m\), since the only prime powers smaller than seven are \(2,3,4,5\).

## 1. Genuine homology and actual relation bound without a determinant guard

Let \(E=N-\operatorname{int}\nu(F_1\cup F_2\cup F_3)\) and \(G=\pi_1(E)\), using the supplied actual tubes of the three genuine cores. By excision and the relative homology of each actual solid torus, \(H_2(N,E;\mathbb F_p)=\mathbb F_p^3\), with relative meridian disk generators. The map from \(H_2(N;\mathbb F_p)\) to this group is the three actual intersection numbers with the oriented cores: equivalently each coefficient pairs the two-class with the mod-\(p\) class of that oriented core by Poincare duality and the genuine oriented disk normal Thom class. Every such core is integrally nullhomologous in \(N\) by the cited integral register, hence is zero also in \(H_1(N;\mathbb F_p)\). Thus that map is zero, for all primes, including divisors of the old torsion. Since \(H_1(N,E;\mathbb F_p)=0\), the actual pair sequence gives
\[
 0\longrightarrow\mathbb F_p^3
   \overset{\text{positive meridians}}{\longrightarrow}
       H_1(E;\mathbb F_p)\longrightarrow H_1(N;\mathbb F_p)
             \longrightarrow0.
\]
It follows that the three genuine positive meridians are independent and \(d=\dim H_1(E;\mathbb F_p)=s+3\). The actual compact orientable exterior has three torus boundary components and Euler characteristic zero: double it across the boundary (its closed orientable odd-dimensional double has Euler characteristic zero) and use the zero boundary Euler characteristic. Since its boundary is nonempty, \(H_3(E;\mathbb F_p)=0\), and \(E\) is connected. Hence \(b_2(E;\mathbb F_p)=d-1=s+2\).

For completeness the needed pro-\(p\) relation-rank inference is exactly the elementary argument in [the actual prime-scope Golod–Shafarevich theorem, §1](poincare-r03-the-actual-odd-prime-full-wreath-closure-has-a-golod-shafarevich-pro-p-tower.md); its proof applies to any connected finite CW complex with the displayed \(d,b_2\) and does not require an odd prime. More explicitly, group \(H^2(G;\mathbb F_p)\) injects into \(H^2(E;\mathbb F_p)\) by extending the actual CW space by cells in dimensions at least three to a group classifying space. Also continuous \(H^2(\widehat G_p;\mathbb F_p)\) injects into discrete \(H^2(G;\mathbb F_p)\): splitting its true central extension over the dense ordinary group \(G\) gives a lift, whose finite \(p\)-group quotient maps extend to the completion and give a continuous splitting over the completed group. Consequently the continuous second cohomology has dimension at most \(s+2\). The true three meridian classes can be completed to a basis by \(s\) actual group elements, and generate the pro-\(p\) completion topologically as that whole basis, by the finite \(p\)-group maximal-subgroup argument. In the free pro-\(p\) presentation on these \(s+3\) chosen elements, its closed relation kernel lies in the Frattini subgroup. The continuous five-term sequence identifies the dual of its elementary abelian central relation quotient with the continuous second cohomology. Lifts of a basis of this quotient normally generate the closed kernel: otherwise a surviving nontrivial image \(T\) in a finite \(p\)-group quotient \(P\) would have nonzero \(T/[P,T]T^p\) by the nilpotence of the defining-prime augmentation ideal, contradicting the killed spanning generators. This is the same direct proof as in the prime-scope note and proves there are at most \(s+2\) intrinsic relators in this precise minimal generator presentation. All of them have Zassenhaus degree at least two.

## 2. True arbitrary-degree branching and the polynomial estimate

The actual local pure translation stabilizer of \(Y_m\to N\) has order \(m\) on each of the three genuine \(F_i\): its true generator is the corresponding positive meridian-square vector of the original order-\(2m\) local rotation in the wreath chart, and its order is exactly \(m\). This remains true at even \(m\) when the translation group is the even-total-sum subgroup. Thus the actual \(\Gamma_m\) is the ordinary exterior group \(G\) with the three actual positive meridian-\(m\)-power relators. By the constructed genuine orbifold covering sequence, its quotient by the actual ordinary manifold group \(\Pi_m=\pi_1(Y_m)\) is the finite actual \(V_m\). We need neither a mod-\(p\) meridian basis of \(V_m\) nor an independent local-inertia basis at an even degree.

Its pro-\(p\) completion has the presentation of §1 with the three actual power relators \(a_i^m\) added as closed normal relators. This follows by equality of the finite \(p\)-group quotient maps from the ordinary presentation and from the completed presentation. Write \(m=n u\) with \(n=p^{v_p(m)}\) and \(p\nmid u\). In the free pro-\(p\) group on our marked generators the exact Magnus degree of \(a_i^m-1\) is \(n\): its series is
\[
                (1+u_i)^m-1=(1+u_i^n)^u-1
\]
in characteristic \(p\), with nonzero coefficient \(u\bmod p\) on the lowest term \(u_i^n\). This checks the degree with no assumption that \(m\) itself is a prime power. By the usual Golod–Shafarevich strict criterion ([Ershov, Theorem 3.1, printed p.11 and the preceding degree definition](https://arxiv.org/pdf/1206.0490#page=11)), the presentation polynomial is bounded above, for \(0<t<1\), by
\[
     P(t)=1-(s+3)t+(s+2)t^2+3t^n
         =1-3t+2t^2+3t^n+s(t^2-t).
\]
When \(n\ge7\), evaluate at \(t=4/7\). The last term is nonpositive and the other terms are at most \(-1269/823543<0\), by the exact calculation in the prime-scope theorem. For the other two rows evaluate at \(t=1/2\):
\[
                         P(1/2)=-s/4+3/2^n .
\]
It is at most \(-1/4+3/16<0\) if \(s\ge1,n\ge4\), or at most \(-1/2+3/8<0\) if \(s\ge2,n\ge3\). These are sufficient strict inequalities and prove that the genuine \(\widehat\Gamma_{m,p}\) is infinite.

Finally \(\Pi_m\) is of finite index in \(\Gamma_m\) by the genuine branch covering sequence. Its image closure in \(\widehat\Gamma_{m,p}\) has finite index: the finitely many cosets of \(\Pi_m\) in \(\Gamma_m\) map into the same number of cosets of its image closure, whose union is closed and contains the dense image of \(\Gamma_m\). The infinite pro-\(p\) completion \(\widehat\Gamma_{m,p}\) therefore has an infinite closed subgroup given by this closure. The ordinary \(\Pi_m\) maps densely into that infinite pro-\(p\) subgroup and so has finite \(p\)-group quotients of unbounded order by the finite quotient separation property (the restriction of its map to every finite quotient of the subgroup is onto). No equality with the full induced pro-\(p\) topology of \(\Pi_m\) is asserted, since its actual index need not be a power of \(p\). As \(\Pi_m\) is the actual ordinary manifold group of a compact \(Y_m\), it is finitely generated. Intersecting its finitely many normal subgroups of \(p\)-power-index below each order bound yields cofinal characteristic finite \(p\)-power-index subgroups of unbounded index. Deleting repetitions gives the claimed actual nested regular ordinary manifold covers. In particular only the divisors \(m\ge2\) of \(60\) are outside the unconditional numerical first row, without any assertion of finiteness for those exceptional degrees. \(\square\)
