# The actual degree-two wreath closure has an exact linking-parity pro-two register

**R577 — complete remaining defining-prime row.** Supply an actual normalized simple irregular threefold knot covering of the known sphere by an oriented integral homology sphere \(Q\), with actual disk-bounding ramification \(B\), genuine pseudobranch \(J\), original true regular closure \(N\), and actual octahedral regular closure \(Y_2\) of [the genuine wreath theorem](poincare-r03-every-actual-cyclic-ramified-branch-of-a-normalized-threefold-cover-has-an-exact-regular-wreath-closure.md). Write \(F_1,F_2,F_3\) for the three genuine original inertia circles in \(N\), with their positive orientations transported from the downstairs knot, and
\[
                    k=\operatorname{lk}_N(F_i,F_j)
                        =\operatorname{lk}_Q(B,J)/2\quad(i\ne j).
\]
This is the genuine integer of [the integral inertia register](poincare-r03-an-actual-simple-threefold-cover-over-a-homology-sphere-has-an-exact-regular-closure-determinant-and-linking-register.md). Let
\[
   \Gamma=\pi_1^{\rm orb}(N;F_1,F_2,F_3;2),\qquad \Pi=\pi_1(Y_2).
\]
Then the actual defining-prime register is exact:
\[
 \begin{array}{c|c|c}
        &\widehat\Pi_2&\widehat\Gamma_2\\\hline
   k\text{ even}&\text{infinite}&\text{infinite}\\
   k\text{ odd}&C_4&D_8*_{C_2}C_4\quad(\text{order }16).
 \end{array}
\]
Here the central product uses the order-two center of the order-eight dihedral group and the order-two subgroup of \(C_4\). More precisely in the odd row, if \(a_1,a_2,a_3\) denote the actual positive inertia meridians in \(\widehat\Gamma_2\), the product \(z=a_1a_2a_3\) is a generator of the true kernel \(C_4\), and with \(a=a_1,b=a_2\) the actual marked presentation is
\[
 \langle a,b,z\mid a^2=b^2=z^4=1,\ z\text{ central},\ [a,b]=z^2\rangle ,
          \qquad a_3=baz .
 \tag{1}
\]
The actual 2-primary first integral homology in the odd row is \(C_4\) and its rational Betti number is zero. No conclusion of finiteness of the actual discrete \(\pi_1(Y_2)\) follows, and no claim of an infinite tower at another prime in this row is made. Combined with [the genuine all-odd-divisor tower theorem](poincare-r03-every-actual-full-wreath-closure-with-an-odd-prime-dividing-its-degree-has-an-infinite-defining-prime-cover-tower.md) and [the actual degree-four tower theorem](poincare-r03-the-actual-degree-four-full-wreath-closure-has-an-infinite-pro-two-completion-by-its-marked-inertia-centralizer.md), this completes the defining-prime infinitude register at all \(m\ge2\): every prime divisor of the degree yields an infinite pro-prime completion except the prime two in the degree-two odd-linking row and, as not decided here, the prime two in degrees of two-adic valuation one larger than two. In particular every degree \(m\ge3\) has an infinite prime-power tower for at least one of its prime divisors. We retain that precise last statement without assuming a prime-to-two finite-index subgroup has the induced two-adic topology.

## 1. Exact actual lifted homology rank and the completion extension

The actual order-two translation group is the even-sum subgroup of \(C_2^3\),
\[
 V=V_2=C_2^2,\qquad
 v_1=(1,1,0),\quad v_2=(1,0,1),\quad v_3=(0,1,1).
\]
These are the genuine images of the respective true positive meridians \(a_i\), of exact order two in \(\Gamma\); they obey \(v_1+v_2+v_3=0\). The genuinely constructed \(Y_2\to N\) is the regular manifold cover of the actual full order-two three-inertia orbifold. Its true group extension is \(1\to\Pi\to\Gamma\to V\to1\).

The [actual octahedral mod-two parity theorem](poincare-r03-the-actual-octahedral-mod-two-betti-row-is-detected-by-one-marked-pairwise-inertia-linking-parity.md) gives
\[
 \dim H_1(\Pi;\mathbb F_2)=
      \begin{cases}3&k\text{ even},\\1&k\text{ odd}.\end{cases}
 \tag{2}
\]
Its mod-two linking bit is the reduction of the actual integer \(k\): an actual integral spanning chain of a genuine nullhomologous \(F_i\) also gives the defining mod-two spanning chain after reduction. Its intersection number reduces accordingly. There is no change of the actual linking normalization. The finite old order \(|H_1(N;\mathbb Z)|\) is odd by the genuine original determinant theorem. Consequently \(N\) is a mod-two homology sphere; its actual three-core exterior has mod-two meridian basis by the ordinary pair sequence and excision. Imposing the three genuine meridian-square laws leaves that mod-two abelianization unchanged. Hence \(\dim H_1(\Gamma;\mathbb F_2)=3\), with basis the three actual positive meridians.

The genuine normal index-four subgroup \(\Pi\) of \(\Gamma\) has the full induced pro-two topology, by intersecting finitely many conjugates as in the preceding actual tower proofs. The completion sequence is thus
\[
         1\longrightarrow K=\widehat\Pi_2
           \longrightarrow G=\widehat\Gamma_2
                 \longrightarrow V\longrightarrow1.
 \tag{3}
\]
Indeed the completion of \(\Pi\) embeds into \(G\) by this cofinality, its image is its closed subgroup given by the kernel of the marked quotient onto \(V\) (use the finitely many actual open cosets), and the quotient is the same finite \(V\). The three actual meridian images topologically generate \(G\): in each finite two-group quotient their images span its mod-two abelianization, hence generate by the maximal-subgroup argument. This proves generation of the actual pro-two completion without assuming the three meridians abstractly generate the ordinary exterior group.

If \(K\) is finite, then \(G\) is finite. The kernel of the actual map \(\Gamma\to G\) lies in \(\Pi\); its full pro-two completion is trivial by the same finite-index cofinality, now for that normal finite two-power-index subgroup of \(\Pi\). The corresponding actual closed ordinary cover \(X\) of \(Y_2\) is a mod-two homology three-sphere, by orientability and \(H_1(X;\mathbb F_2)=0\). Its true composite orbifold cover over \(N\) is regular with group \(G\); the point stabilizers are cyclic of order two at the actual core lifts and trivial elsewhere, since local inertia already injects into the actual \(V\). The subgroup \(K\) acts freely. In particular \(K\) is cyclic or generalized quaternion: a free elementary rank-two subgroup would contradict the global Borel fixed-set dimension formula, so there is at most one involution in a nontrivial \(K\), and apply [Burnside Theorem VI, printed p.132 / physical p.163](https://people.math.rochester.edu/faculty/doug/otherpapers/burnside1911.pdf#page=163). The [degree-four tower theorem, §2](poincare-r03-the-actual-degree-four-full-wreath-closure-has-an-infinite-pro-two-completion-by-its-marked-inertia-centralizer.md) uses this same true action and formula; see Davis, Theorem 7, explicitly the mod-prime homology sphere global formula and empty dimension \(-1\), [printed p.74 / physical p.80](https://people.math.osu.edu/davis.12/old_papers/MultiaxialActions.pdf#page=80). A finite cyclic or generalized quaternion group has at most two generators. This contradicts the dimension-three row of (2), which is also the dimension of the mod-two abelianization of the pro-two completion by its universal finite quotient property. Thus the even row has infinite \(K\), and also infinite \(G\) by (3).

## 2. The actual inertia symmetry forces the odd row to be finite and central

In the odd row (2) gives one generator for the actual pro-two completion \(K\) by the finite two-group maximal-subgroup argument in all its finite quotients. Thus \(K\) is procyclic (finite cyclic of two-power order or \(\mathbb Z_2\)). Its continuous automorphism group is abelian: on a topological cyclic generator every such automorphism is given by a unit exponent, finite or compatible two-adic exponents, and these commute.

There is an actual \(S_3\)-action on \(N\) preserving the labelled-inertia orbifold structure on \((N;F_i;2)\), permuting its three actual circles transitively. Its induced outer action on \(\Gamma\) carries each actual positively oriented inertia meridian to a conjugate of the corresponding one. Indeed the actual oriented core maps to the same oriented downstairs knot with degree one, and the actual transverse disk orientations are preserved by the covering symmetries; at order two even inversion leaves the orbifold meridian unchanged. These actual outer automorphisms preserve the subgroup \(\Pi\): in the genuine wreath diagram the actual translation subgroup \(V\) is normal in the full wreath group \(G_2\), and the \(S_3\) deck action lifts to that actual regular cover, hence preserves its actual normal manifold-cover subgroup. Equivalently the genuine coordinate permutations of the three translation columns are the induced action on the quotient \(V\). Passing to pro-two completions gives actual outer automorphisms of \(G\) preserving its procyclic normal subgroup \(K\).

Let \(\alpha_i\) be the continuous automorphism of \(K\) induced by conjugation by the real \(a_i\in G\). The preceding outer automorphisms identify the \(\alpha_i\) up to conjugation in the abelian \(\operatorname{Aut}(K)\): replacing the meridian by a conjugate in \(G\) also only conjugates its action on the normal \(K\), again in this same abelian group. Hence \(\alpha_1=\alpha_2=\alpha_3=\alpha\). Because each actual meridian satisfies \(a_i^2=1\), \(\alpha^2=1\). On the other hand the actual product \(a_1a_2a_3\) belongs to \(K\), since \(v_1+v_2+v_3=0\) in the genuine quotient. It acts trivially by conjugation on the abelian \(K\). Consequently \(\alpha^3=1\), so \(\alpha=1\). As the actual three meridians topologically generate \(G\) by §1, \(K\) is central in \(G\); centrality is a closed condition in this profinite group.

It follows that \(G\) has class at most two since \(G/K=V\) is abelian. Every pair meridian commutator is central of order at most two, by the exact identity \([a_i^2,a_j]=[a_i,a_j]^2=1\) in a class-two group. The actual subgroup abstractly generated by these three involutions is therefore finite of exponent dividing four: write any word by class-two collection as a product of their exponents \(0,1\) and the central pair commutator exponents \(0,1\). Equivalently the square of each such product is a central element of exponent two. It has only finitely many possible collected words, is closed in \(G\), and was already topologically dense. Hence it is all of \(G\). In particular \(G\) is finite of exponent dividing four, and the procyclic \(K\) is now actually cyclic of order at most four.

The alternatives \(|K|=1\) and \(|K|=2\) are impossible. In the former case \(G\) would have order four, whereas its actual mod-two abelianization has dimension three. In the latter \(G\) would have order eight and mod-two abelianization of that same dimension, so \(G=C_2^3\). The actual finite completion then supplies \(X\) from §1 and this genuine elementary rank-three deck group. All its rank-two subgroups and itself have empty fixed sets because all actual point stabilizers are cyclic. The global Borel dimension formula on the actual mod-two homology three-sphere gives \(4=0\), contradiction. Therefore \(|K|=4\), proving \(K=C_4\) exactly and \(|G|=16\).

Finally let \(z=a_1a_2a_3\in K\) and \(a=a_1,b=a_2\). We have \(a_3=baz\) by the order-two relations and \(z\) central. Its square-one relation yields \([a,b]=z^2\) (the central commutator is its own inverse). If \(z\) failed to generate \(K=C_4\), then \(z^2=1\), making the three meridian generators commute, so \(G\) would have exponent dividing two, contrary to its actual subgroup \(K=C_4\). Thus \(z\) generates \(K\). Relations (1) now hold and the abstract presented group has at most \(2\cdot2\cdot4=16\) elements by ordinary central collection. Its surjection onto the actual order-sixteen \(G\) is therefore an isomorphism with the asserted actual horizontal and central markings. The subgroup \(\langle a,b\rangle\) is dihedral of order eight: \(a,b\) involutions with product of order four, and the actual commutator is \(z^2\). It meets the central \(\langle z\rangle\) in that same order-two center, yielding the stated central product.

The odd-row actual integral first homology is finitely generated by compactness of \(Y_2\); its pro-two completion as an abelian group is the abelianization of the pro-two completion \(K=C_4\), by the equivalence of actual maps to finite abelian two-groups. A free integral summand would contribute a \(\mathbb Z_2\) factor there, impossible. The actual rational rank is therefore zero, and the integral 2-primary subgroup is exactly \(C_4\). This is only a statement about the defining-prime completion and abelianization of the supplied ordinary manifold, not about its full discrete group or about occurrence of a nonstandard source. In the infinite row characteristic finite two-power-index normal subgroups give the genuine nested regular cover tower by finite generation as in the earlier proofs. \(\square\)
