# The actual finite-field PSL-two deck action has an exact nontriviality threshold and homology rank bound

## 1. Statement for the genuine finite regular cover (R566)

Let \(V\to M\) be an actual connected finite regular cover of closed connected oriented three-manifolds, whose true finite deck group contains \(G=\operatorname{PSL}_2(\mathbb F_{p^f})\), \(p\) prime and \(q=p^f\ge4\). Set
\[
 h(p,f)=
 \begin{cases}
 f,&p=2,\\
 f(p-2),&p\text{ odd}.
 \end{cases}
\]
If \(h(p,f)\ge5\), then the actual action of \(G\) on \(A=H^1(V;\mathbb F_p)\) is nontrivial and
\[
                           \dim A\ge\max(3,f).
\]
The threshold is exact for the **first positive-degree trivial-coefficient cohomology of the actual upper triangular projective subgroup** proved below. We do not claim that \(h<5\) implies existence of any action on a homology sphere, nor that the dimension lower bound is always attained. The result needs no ambient SU(2)-cyclicity or closed-manifold recognition.

## 2. Genuine Borel cohomology and exact cyclic-digit minimum

Choose a primitive unit \(a\in\mathbb F_q^\times\) and actual projective diagonal \(t=\operatorname{diag}(a,a^{-1})\). The genuine embedded upper-unipotent group \(U=\{u(x):x\in\mathbb F_q\}\) is additive \((C_p)^f\), and \(t u(x)t^{-1}=u(rx)\), \(r=a^2\). The true order of \(t\) and \(r\) is
\[
                     m=\frac{q-1}{\gcd(2,p-1)}.
\]
Thus \(L=U\rtimes\langle t\rangle\) is an actual subgroup of the deck group. Since \(m>p^{f-1}-1\), the field \(\mathbb F_p[r]\) is all of \(\mathbb F_q\): any proper subfield has at most \(p^{f-1}\) elements and hence cannot contain this unit of order \(m\). This holds also for \(f=1\). Multiplication by \(r\) therefore has the \(f\) distinct eigenvalues \(r^{p^i}\), \(0\le i<f\), over \(\overline{\mathbb F_p}\), by separability of the finite field and the minimal polynomial of its generator. In degree one cohomology the usual inverse-conjugacy action gives eigenweights \(r^{-p^i}\).

The cyclic resolution in [Brown, Example 1.3 and Example 3.2](https://pi.math.cornell.edu/~kbrown/papers/cohomology_hangzhou.pdf#page=15) gives one-dimensional trivial-coefficient cohomology in every degree of \(C_p\). For odd \(p\) its ring is exterior on a degree-one character \(x\) and polynomial on \(\beta x\) in degree two: the Bockstein is nonzero because the nonzero character to \(\mathbb Z/p\) does not lift to a homomorphism to \(\mathbb Z/p^2\), the cyclic degree-two extension is a generator implementing period two by Yoneda dimension shifting, and \(x^2=0\) by odd graded commutativity. For \(p=2\), the Bockstein \(x^2\) is likewise nonzero (the product of two degree-one mod-two character cocycles is exactly the carry cocycle for the lift to \(\mathbb Z/4\)), so the ring is polynomial on its degree-one generator. The Kunneth product for the \(f\) cyclic groups gives, naturally under the actual additive automorphisms of \(U\), a polynomial ring on \(H^1\) at \(p=2\); at odd \(p\) it gives the exterior algebra on \(H^1\) tensored with the polynomial algebra on its Bocksteins. Naturality follows because these generating subspaces are preserved, and the monomial bases from a coordinate basis give the ring isomorphisms. This remains true after extending the coefficient field, and invariants commute with this flat extension by averaging over the order-\(m\) group.

Take a degree-one eigenbasis \(x_i\) after this extension. Its degree-two Bocksteins, for odd \(p\), have the same eigenweights by linear extension of Bockstein naturality. An eigenmonomial is invariant if and only if
\[
             \sum_{i=0}^{f-1} n_i p^i\equiv0\pmod m .
\]
Here \(n_i\ge0\) is the exponent of \(x_i\) at \(p=2\), or the sum of the exterior exponent \(e_i\in\{0,1\}\) and Bockstein polynomial exponent \(b_i\ge0\) at odd \(p\). Its degree is \(\sum n_i\) when \(p=2\). At odd \(p\) it is \(\sum(e_i+2b_i)\), at least
\[
                    C(n)=\sum_i(2n_i-\mathbf1_{\{n_i>0\}}),
\]
and this minimum cost is attained for any chosen vector of exponents by taking \(e_i=1\) precisely on its nonzero coordinates.

For a nonzero invariant exponent vector perform a cyclic carry whenever \(n_i\ge p\): subtract \(p\) from \(n_i\) and add one to \(n_{i+1\bmod f}\). This preserves the indicated residue (at the wrap it changes the represented integer by \(1-p^f\), divisible by \(m\)); it leaves a nonzero vector with nonnegative entries. If \(f=1\), this simply subtracts \(p-1\) from the single entry. Each step strictly decreases cost: at \(p=2\) the total exponent sum decreases by one; at odd \(p\) and \(f>1\) subtracting \(p\) decreases the cost of that entry by at least \(2p-1\), and adding one increases the next by at most two. At odd \(p\) and \(f=1\), the function \(2n-\mathbf1_{n>0}\) is strictly increasing on nonnegative integers. This proves termination and the nonincrease of every minimum degree under the carrying, without any assumptions on the order of the steps.

After termination the represented integer is in \([1,q-1]\), and is divisible by \(m\). For \(p=2\), the only possibility is \(q-1\), having \(f\) binary ones and cost \(f\). For odd \(p\), the possibilities are \(m=(q-1)/2\), whose base-\(p\) digits all equal \((p-1)/2\), and \(2m=q-1\), whose digits all equal \(p-1\). The respective minimum costs are \(f(p-2)\) and \(f(2p-3)\). Both normal exponent vectors actually give invariant monomials of these costs: at odd \(p\) take each exterior generator once and its Bockstein to the required remaining exponent. At \(p=2\) use each degree-one generator once. Consequently the smallest positive degree of any invariant monomial, hence of any invariant cohomology vector, is exactly \(h(p,f)\).

By the same averaging and Lyndon–Hochschild–Serre argument used in the [actual prime-field module theorem](poincare-r03-an-actual-prime-field-psl-two-deck-group-must-act-nontrivially-on-mod-prime-first-homology.md), the trivial-coefficient \(H^*(L;\mathbb F_p)\) is the invariant ring just computed. Thus it has zero groups in \(1,\ldots,h-1\) and a nonzero group in degree \(h\). This is an exact register for the genuine projective upper triangular subgroup, not an assertion about the full group's cohomology.

## 3. True three-manifold quotient and the dimension bound

All actual deck elements preserve orientation and act freely. Therefore \(V/L\) is a genuine closed oriented three-manifold. The actual free-cover Cartan–Leray sequence of the preceding module theorem applies. If \(L\) acts trivially on \(A=H^1(V;\mathbb F_p)\), then all four actual fibre cohomology groups in degrees zero through three are trivial modules (by genuine orientation, connectedness, and Poincare duality). An actual nonzero \(E_2^{h,0}=H^h(L;\mathbb F_p)\) class can have no outgoing differential. All possible incoming differentials of lengths two, three and four come from strictly positive degrees \(h-2,h-3,h-4\) less than \(h\), whose page-two coefficient groups vanish under this trivial-action assumption. Larger lengths have zero fibre row. Since \(h\ge5\), the class survives forever, contrary to the actual quotient's cohomology being zero above degree three. This proves that \(L\), and therefore \(G\), acts nontrivially on \(A\).

Let \(n=\dim A\). The actual action of \(G\) has nontrivial restriction to \(U\): otherwise its conjugate lower-unipotent subgroup also acts trivially, and these generate \(G\) by elementary row operations. The kernel on \(U\) is an additive subgroup of \(\mathbb F_q\) stable under multiplication by \(r\), because \(t\) is an actual normalizer. It is thus an \(\mathbb F_p[r]=\mathbb F_q\) subspace of the one-dimensional \(\mathbb F_q\), so it is either all or zero. Nontriviality excludes all. Hence \(U\) acts faithfully. The image of the actual diagonal \(t\) now has order exactly \(m\): any smaller positive exponent in its kernel would centralize the faithful image of \(U\), contradicting the exact order \(m\) of multiplication by \(r\) on \(U\).

As \(p\nmid m\), the genuine image matrix of \(t\) over \(\mathbb F_p\) is semisimple. If its distinct irreducible characteristic factors have degrees \(d_1,\ldots,d_s\), then each factor's eigenvalues have order dividing \(p^{d_i}-1\), and \(\sum d_i\le n\). Therefore
\[
             m\le\prod_i(p^{d_i}-1)\le p^n-1.
\]
The last inequality follows inductively from \((p^u-1)(p^v-1)\le p^{u+v}-1\). Since \(m>p^{f-1}-1\), we conclude \(n\ge f\).

Finally \(G\) is perfect: every upper unipotent is \([t,u(x)]=u((r-1)x)\) for an appropriate \(x\), because \(r\ne1\) in our range; conjugation handles the lower subgroup, and they generate. Thus \(n=1\) would give trivial action. In odd characteristic \(n=2\) would have determinant one, so the projective Weyl element of order two would map to a central \(I\) or \(-I\) in \(\operatorname{SL}_2(\mathbb F_p)\). Its conjugation would then identify the image of the upper and lower unipotent groups, making the image abelian and perfect, hence trivial. In characteristic two the only two-dimensional group of invertible matrices over \(\mathbb F_2\) is \(\operatorname{GL}_2(\mathbb F_2)=S_3\), which is solvable and has no nontrivial perfect subgroup. This also contradicts nontriviality. Hence \(n\ge3\) in all cases, and together with the previous inequality gives the promised \(\max(3,f)\). ∎