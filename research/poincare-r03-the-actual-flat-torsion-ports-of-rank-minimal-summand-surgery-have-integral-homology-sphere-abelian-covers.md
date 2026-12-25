# The actual flat torsion ports of rank-minimal summand surgery have integral homology sphere abelian covers

Let \(Y\) be a genuine oriented integral homology sphere with framed instanton rank one. Suppose a genuine nonzero integral surgery \(Y_{\epsilon N}(K)\), \(\epsilon=\pm1\), is a connected sum of actual rational homology spheres of specified positive homology orders whose **actual** framed ranks equal those orders. Write \(N=\prod_i d_i\) for those orders. The true meridian projects to generators \(u_i\) of the actual cyclic summand homologies. The nonunit orders are pairwise coprime.

If there are exactly two nonunit orders \(p,q>1\) and no extra order-one factors, at least one summand has a connected \(d\)-sheeted abelian cover which is an **integral** homology sphere, where \(d\) is its own homology order. If there are exactly three nonunit orders (extra rank-one order-one factors are permitted), then they must be \(2,3,5\), and **each** of these three actual summands has a genuine abelian cover of its own degree which is an integral homology sphere. In the latter case the absolute torsion of each such summand at the true character \(u_i\mapsto\zeta\), for every nontrivial \(d_i\)-th root of unity, is
\[
                     |\tau(N_{d_i},\chi_\zeta)|=|1-\zeta|^{-2}.
\]
No lens-space or standard-sphere topology is inferred for any actual summand or its cover.

## 1. An exact integral-cover consequence of flat absolute torsion

In fact use any genuine oriented closed rational homology three-sphere \(M\) with \(H_1(M;\mathbb Z)=C_d\), \(d>1\). Fix a generator \(u\). Suppose every nontrivial character \(u\mapsto\zeta\) of the actual \(C_d\) has acyclic complex local homology and their absolute Reidemeister torsions have product \(d^{-2}\). For example the displayed lens form
\[
          |\tau(M,\chi_\zeta)|
          =\frac{1}{|1-\zeta^a|\,|1-\zeta^b|}
          \qquad ((a,d)=(b,d)=1)
\]
has this product: multiplication of the nontrivial roots by either exponent permutes them, and \(\prod_{\zeta\ne1,\ \zeta^d=1}|1-\zeta|=d\), by evaluating \((t^d-1)/(t-1)\) at \(1\).

Let \(\widetilde M\) be the actual connected cover corresponding to the kernel of the abelianization onto \(C_d\). The trivial local system has zero \(H_1\) over \(\mathbb C\) and all the other local systems are acyclic, so the genuine complex cellular chain decomposition of \(\widetilde M\) by the regular representation gives \(H_1(\widetilde M;\mathbb C)=0\). Thus \(\widetilde M\) is a rational homology sphere.

Here is the exact integral order calculation, including the otherwise significant top homology normalization. Take a finite genuine oriented cellular structure on \(M\), and one lift to \(\widetilde M\) of each of its cells. The genuine covering chain groups with their integral cellular bases are direct sums of regular modules \(\mathbb Z[C_d]\). Pass to complex chains and use the unscaled character-evaluation isomorphism
\[
              \mathbb C[C_d]\longrightarrow\bigoplus_{\zeta^d=1}\mathbb C,\qquad
               \sum_j c_j u^j\longmapsto\big(\sum_j c_j\zeta^j\big)_{\zeta}.
\]
The Fourier matrix has absolute determinant \(d^{d/2}\) by its orthogonal rows. Its determinant contributions in the absolute cellular torsion cancel: the same magnitude occurs for each base cell, and the alternating sum of the numbers of those cells is \(\chi(M)=0\). Reordering the direct sum changes no absolute determinant. The trivial evaluation is precisely the cellular chain pushforward under the actual covering map. In its homology it carries the genuine integral generator of \(H_0(\widetilde M)\) to the integral generator of \(H_0(M)\) and the oriented generator of \(H_3(\widetilde M)\) to \(d[M]\) because the genuine cover has oriented degree \(d\). All other character blocks have no homology.

Use the torsion convention in which a finite invertible degree-two to degree-one chain block contributes its absolute determinant, equivalently the exponent for a basis determinant in degree \(i\) is \((-1)^{i+1}\). The absolute untwisted torsion of a closed rational homology sphere with its integral \(H_0,H_3\) generators is the order of its integral \(H_1\). This follows directly by taking a genuine Heegaard cellular structure with one zero-cell and one three-cell: the ordinary boundary maps in degrees one and three are zero, while the square degree-two to degree-one matrix has finite cokernel \(H_1\), and its determinant has that order. Alternatively the integral elementary-divisor torsion calculation gives the same value in any cellular structure. In the trivial character block the **carried** top basis is \(d[M]\), instead of \([M]\). Its change of homology-basis determinant has exponent \(+1\) in degree three; the carried degree-zero basis is unchanged. Hence the trivial block contributes \(d\cdot|H_1(M;\mathbb Z)|=d^2\), not just \(d\). Multiplication of the direct-sum torsions with these actual carried bases now gives
\[
        |H_1(\widetilde M;\mathbb Z)|
         =d^2\prod_{\substack{\zeta^d=1\\\zeta\ne1}}|\tau(M,\chi_\zeta)|
         =1.
\]
Integral orientable Poincaré duality supplies the remaining homology. This is an integral homology sphere cover statement, not a simple-connectivity assertion.

## 2. Apply the character calculation at the actual summing spheres

For the stated two-summand surgery, the [actual pure acyclic port theorem](poincare-r03-an-actual-rank-one-two-summand-surgery-has-a-pure-acyclic-port-with-marked-lens-torsion.md) gives one actual summand of order \(d\) whose full nontrivial character set is acyclic and whose actual absolute torsion is \((|1-\zeta|\ |1-\zeta^s|)^{-1}\) with \(s=N/d\) coprime to \(d\). Section 1 applies to its genuine abelian cover, including the characters of proper divisor order.

For exactly three nonunit orders, the [actual multiple rank-minimal summand width and Alexander theorem, §§1–2](poincare-r03-an-actual-multiple-rank-minimal-summand-surgery-has-at-most-three-nontrivial-orders-and-three-lenses-force-nonzero-casson.md) gives the orders \(2,3,5\) and the unique actual centered integral Alexander polynomial. Its cyclic residues on their genuine meridian characters are respectively
\[
 (-7,8),\qquad (7,-3,-3),\qquad (5,-1,-1,-1,-1).
\]
Thus for a nontrivial \(d\)-th root \(\zeta\), \(d=2,3,5\), the actual polynomial has nonzero value with absolute magnitude \(s=30/d=15,10,6\), respectively. The genuine character on the filled comparison sends its old meridian to \(\zeta\); its restriction is nontrivial only on the actual order-\(d\) summand and sends the projected generator \(u_d\) to \(\zeta\). If instead one chooses the element \((30/d)\) times the old meridian on this order-\(d\) factor, that gives the same projected character since \(30/d\equiv1\bmod d\).

By the actual Alexander specialization, the old exterior's first character homology vanishes. Its actual filling torus has acyclic local system since its core equals the old meridian up to sign for integral surgery; the same is true on the attaching torus. Hence the filled comparison has zero first character homology. Its genuine summing-sphere Mayer--Vietoris sequence with only one nontrivial side gives zero first character homology on the order-\(d\) summand itself: the map on \(H_0\) from the summing sphere to the trivial punctured side is an isomorphism, and the trivial side has zero rational first homology. The other factors can all be grouped into this genuine trivial side without changing that statement. Its closed nontrivial local system has zero \(H_0,H_3\) by nontriviality and orientable twisted duality, and \(H_2=0\) by the Euler characteristic. So it is acyclic.

Finally the same [actual based sphere-sum torsion calculation with trivial-character complementary rational homology sphere, §1](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md) gives absolute filled torsion \(s|\tau(N_d,\chi_\zeta)|\). Here the genuine trivial complementary factor has integral first-homology order \(s\); possible extra order-one factors do not change it. The [Turaev--Sakai surgery formula, Kadokami--Yamada Theorem 2.2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/EFA1B82DDC1DE6C5E2052CF17768F745/S0004972700038995a.pdf/div-class-title-a-deformation-of-the-alexander-polynomials-of-knots-yielding-lens-spaces-div.pdf#page=5) in this same true character gives \(|D(\zeta)|/|1-\zeta|^2=s/|1-\zeta|^2\), since the denominator identifies the genuine old meridian and the integral surgery dual up to sign. Cancel the nonzero factor \(s\) to obtain the asserted fixed torsion. Section 1 with \(a=b=1\) now proves the integral homology sphere assertion for all three actual covers.

In particular neither the two-factor result nor the three-factor result presupposes a lens genus-one decomposition of any of the selected summands. The arithmetic and covering conclusions are for the actual specified connected-sum fillings and do not imply their occurrence in an arbitrary three-manifold.