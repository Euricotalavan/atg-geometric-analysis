# The actual odd-prime full wreath closure has a Golod–Shafarevich pro-p tower

**R577 — defining-prime tower in the genuine full three-inertia layer.** Use an actual normalized simple irregular threefold knot covering of the known sphere by an integral homology sphere \(Q\), with its actual disk-bounding ramification and genuine regular closure \(N\). Use the actual positive inertia cores \(F_1,F_2,F_3\), common integer pair linking \(k=\operatorname{lk}_Q(B,J)/2\), and actual \(Y_p,\Gamma,\Pi,V\) of [the full marked class-two theorem](poincare-r03-the-actual-odd-prime-full-wreath-closure-has-an-exact-class-two-quotient-and-meridional-deck-coinvariant-module.md). Assume throughout this note that \(p\) is odd and \(p\nmid |H_1(N;\mathbb Z)|\).

If either
\[
 p\ge7,\qquad\text{or}\qquad p\ge5\ \text{and}\ p\mid k,
 \tag{1}
\]
then the actual full three-inertia orbifold group \(\Gamma\) has a strictly Golod–Shafarevich pro-\(p\) presentation. The pro-\(p\) completion of the actual ordinary manifold group \(\Pi=\pi_1(Y_p)\) is infinite. In particular the genuine closed \(Y_p\) has ordinary connected regular covers of unbounded \(p\)-power degree, which can be nested as a tower of characteristic finite-index normal subgroups of \(\Pi\). This does not assume hyperbolicity of the supplied branch or recognize the source.

## 1. The actual exterior bounds the intrinsic pro-p relations

Let \(E=N-\operatorname{int}\nu(F_1\cup F_2\cup F_3)\), \(G=\pi_1(E)\). The hypothesis on the old determinant and the actual pair calculation in §1 of the full marked theorem give
\[
 d=\dim H^1(E;\mathbb F_p)=3,\qquad
 b_2(E;\mathbb F_p)=2 .
\]
The three actual positive meridians \(a_1,a_2,a_3\) give a basis of \(H_1(G;\mathbb F_p)\). Let \(\widehat G_p\) be its actual group pro-\(p\) completion. The restriction map
\[
 H^2_{\mathrm{cont}}(\widehat G_p;\mathbb F_p)
         \longrightarrow H^2(G;\mathbb F_p)
 \tag{2}
\]
is injective. To see this directly, present a continuous class by a continuous two-cocycle with trivial coefficients in the finite discrete \(\mathbb F_p\); its central-extension group is a profinite group, indeed pro-\(p\), because its finite kernel and all its finite quotient images of the base are \(p\)-groups. If the pullback class vanishes on the discrete \(G\), the actual map \(G\to\widehat G_p\) lifts to a group homomorphism to that pro-\(p\) extension. Every homomorphism from \(G\) to a finite \(p\)-group is continuous for its defining pro-\(p\) topology. The lift therefore extends to a continuous homomorphism from \(\widehat G_p\) into the extension, by the compatible finite quotient universal property. Its composite to \(\widehat G_p\) is the identity on the dense image of \(G\), hence the identity. This is a continuous splitting, making the original class zero. This proves (2). The ordinary group-to-exterior \(H^2\) injection, established by attaching cells of dimension at least three in the full marked theorem, then gives
\[
 \dim H^2_{\mathrm{cont}}(\widehat G_p;\mathbb F_p)\le2.
 \tag{3}
\]

The three actual meridian images topologically generate \(\widehat G_p\): they span its mod-\(p\) abelianization and therefore generate every finite \(p\)-group quotient by the finite \(p\)-group maximal-subgroup argument. Their closed subgroup is consequently dense and closed, hence all of \(\widehat G_p\). Choose the free pro-\(p\) group \(F\) on precisely these three marked generators and epimorphism \(F\to\widehat G_p\) with closed normal kernel \(R\). This is a minimal generator presentation, so \(R\) lies in the Frattini subgroup of \(F\). There is a set of at most two closed normal generators of \(R\). Here is the relation-rank argument for this precise presentation.

For every continuous \(F\)-invariant character \(R\to\mathbb F_p\), the transgression in the ordinary continuous five-term sequence identifies the space of such characters with \(H^2_{\rm cont}(\widehat G_p;\mathbb F_p)\): restriction of characters of \(F\) is zero since \(R\) lies in its Frattini subgroup, and \(H^2_{\rm cont}(F;\mathbb F_p)=0\) for a free pro-\(p\) group. The latter follows directly from its defining lifting property, which splits any central finite continuous extension of \(F\) by choosing lifts of its free generators. Equivalently the needed injection of the character space into \(H^2\) follows by forming the central extension \(F/\ker\chi\) of \(\widehat G_p\) for each nonzero invariant character \(\chi\): a continuous splitting would extend \(\chi\) to a continuous character on \(F\), a contradiction. This map is the transgression, linear by pushout of central extensions. Thus the continuous dual of the elementary abelian profinite quotient \(R/\overline{[F,R]R^p}\) has dimension at most two by (3). The quotient itself has dimension at most two: continuous characters separate its points by its finite elementary abelian quotients.

Choose \(s\le2\) actual elements \(r_1,\ldots,r_s\in R\) lifting a basis of that quotient. To verify they normally generate \(R\) as a closed subgroup, quotient \(F\) by their closed normal closure. If the resulting image of \(R\) were still nontrivial, choose a finite \(p\)-group quotient of that pro-\(p\) group detecting a nontrivial image \(T\) of \(R\). This \(T\) is normal in the finite \(p\)-group \(P\). The quotient \(T/[P,T]T^p\) is nonzero: \(T/[T,T]T^p\) is a nonzero finite \(\mathbb F_p\)-space and its coinvariants under the finite \(p\)-group action are nonzero. For the last assertion one may filter any finite \(p\)-group module by trivial simple modules (the only simple module of a finite \(p\)-group over its defining prime field is trivial, by induction using a central subgroup of order \(p\)), or use the nilpotence of the augmentation ideal. But the spanning choice of the \(r_i\), whose images were all killed, gives \(T/[P,T]T^p=0\), contradiction. This proves the claimed closed normal generation with no unverified link presentation.

## 2. Exact defining-prime depths and tower

The actual \(\Gamma\) is the quotient of \(G\) by the normal closure of the three genuine meridian-\(p\)-power laws, with the actual ordinary manifold kernel \(\Pi\) of index \(p^3\). Its pro-\(p\) completion is the corresponding quotient of \(\widehat G_p\) by their closed normal closure: both have precisely the same homomorphisms to finite \(p\)-groups, by the completion universal property. It consequently has the pro-\(p\) presentation on the three marked meridian generators with the at most two intrinsic relators \(r_i\) and the three actual \(a_i^p\) relators.

Use the usual Zassenhaus degree \(D\) in the free pro-\(p\) group \(F\), equivalently the lowest total degree of the Magnus power series of \(f-1\) in \(\mathbb F_p[[F]]\) on the three free generators. The exact degree criterion for Golod–Shafarevich and this degree definition occur in [Ershov, *Golod–Shafarevich groups: a survey*, Theorem 3.1 and preceding definitions, printed p.11, Proposition 3.2 on the Zassenhaus filtration](https://arxiv.org/pdf/1206.0490#page=11). The criterion says that a finite-generator pro-\(p\) presentation with \(1-dt+\sum_{r}t^{D(r)}<0\) at some real \(0<t<1\) has infinite pro-\(p\) group. It follows directly from the complete filtered algebra inequality in that source, so in our use the degrees are on the actual free pro-\(p\) presentation just established.

Our intrinsic relators have \(D(r_i)\ge2\) by minimality (they lie in the Frattini subgroup), whereas the three actual meridian-\(p\)-power relators have exact degree \(p\), since the Magnus series of \(a_i^p-1\) is \(u_i^p\) in characteristic \(p\). If \(p\ge7\), at \(t=4/7\) the presentation polynomial is at most
\[
 1-3t+2t^2+3t^p
 \ \le\ -\frac3{49}+3\left(\frac47\right)^7
       =-\frac{1269}{823543}<0 .
\]

For the zero-linking row \(p\mid k\), the intrinsic relators satisfy the stronger \(D(r_i)\ge3\). Indeed by the full marked class-two theorem the actual \(\Gamma\) surjects, over the marked horizontal basis, onto the full free class-two exponent-\(p\) group on three generators, of order \(p^6\). This is also a finite \(p\)-quotient of the genuine \(\widehat G_p\). For the free pro-\(p\) group \(F\) on the chosen actual meridian lifts, its Zassenhaus subgroup \(D_3F\) is the closed subgroup generated by the third lower central subgroup and all \(p\)-th powers, for odd \(p\), by the verbal formula of the cited Proposition 3.2 (all other factors in that formula lie in this product). Thus \(F/D_3F\) is exactly its maximal class-two exponent-\(p\) quotient: it has order \(p^6\), by the same elementary wedge construction with \(W=0\) and the elementary upper bound from the three marked generator pair commutators. The epimorphism \(F\to\widehat G_p\to P\) onto the exhibited \(p^6\)-element quotient therefore has kernel exactly \(D_3F\). In particular every element of the actual intrinsic relation kernel \(R\) lies there, giving the asserted stronger degree. The three actual added power relators still have degree \(p\), independent of this improvement. For \(p\ge5\), at \(t=1/2\) the polynomial is now at most
\[
 1-3t+2t^3+3t^p
       \le -\frac12+\frac14+\frac3{32}
       =-\frac5{32}<0.
\]
Both rows of (1) prove that the actual \(\widehat\Gamma_p\) is infinite.

The pro-\(p\) topology on the actual normal index-\(p^3\) subgroup \(\Pi\triangleleft\Gamma\) is fully induced from \(\Gamma\). Indeed for any normal finite \(p\)-power-index subgroup of \(\Pi\), intersect its finitely many conjugates by a transversal for \(\Gamma/\Pi\); this subgroup is normal in \(\Gamma\), has \(p\)-power index in \(\Pi\) by the finite product of the quotient maps, and hence has \(p\)-power index in \(\Gamma\). This proves cofinality. The closure of \(\Pi\) in \(\widehat\Gamma_p\) is the open subgroup of index \(p^3\) given by the genuine quotient \(V\): the quotient extends to the completion, and the images of the finitely many cosets are dense in their corresponding open cosets. Thus \(\widehat\Pi_p\) is that open subgroup, which is infinite. In particular the actual \(\Pi\) has finite \(p\)-group quotients of unbounded order. Since it is a finitely generated genuine compact manifold group, intersect for each bound on the order all its normal subgroups with finite \(p\)-power-index at most that bound. There are finitely many by finite generation; these characteristic subgroups have finite \(p\)-power-index and are cofinal. Their indices are unbounded. They give, after deleting repetitions, the asserted nested actual regular ordinary manifold covers of \(Y_p\). No assertion that their mod-\(p\) ranks have a particular growth rate follows from this argument alone. \(\square\)
