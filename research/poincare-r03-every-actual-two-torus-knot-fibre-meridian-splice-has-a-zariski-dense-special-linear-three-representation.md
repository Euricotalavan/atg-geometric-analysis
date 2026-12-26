# Every actual two-torus-knot fibre–meridian splice has a Zariski-dense special linear three representation

**R605 — uniform closure of the actual rank-three construction, with no size hypothesis on the genuine products.** For every genuine fibre–meridian splice \(P\) of two nontrivial known-sphere torus-knot exteriors as in [the explicit absolutely irreducible rank-three theorem](poincare-r03-every-actual-two-torus-knot-fibre-meridian-splice-has-an-explicit-absolutely-irreducible-three-dimensional-representation.md), there exists one of its actual marked algebraic representations \(\pi_1(P)\to\mathrm{SL}_3(\overline{\mathbb Q})\) whose complex Zariski closure is \(\mathrm{SL}_3(\mathbb C)\). By the explicit theorem the same genuine group has only cyclic images in \(\mathrm{PSL}_2(\mathbb C)\). No faithfulness, metric realization or occurrence of a surgery with this recipient is asserted.

## 1. An actual parameter choice with a large-order \(X\)-meridian

Keep the actual oriented fibre exponents \(L,U\) of that theorem. Its exact gluing equations are
\[
                      s^2 t^U=-1,\qquad t^2 s^L=-1 .
\]
Put \(N=|LU-4|\ge32\). If \(U\) is odd, the exact projection of their solution set on the \(s\)-coordinate is \(s^N=-1\). Indeed substitute the second equation into the square of the first to get \(s^{LU-4}=(-1)^U\); conversely choose either square root of \(-s^{-L}\) for \(t\), and its sign can achieve the required \(t^U\) when \(U\) is odd. If \(U\) is even, substituting the actual value \(t^2=-s^{-L}\) directly into the first equation gives the exact projection
\[
                     s^{N/2}=(-1)^{U/2+1}.
\]
Every root of this equation works with either square root for \(t\). Taking absolute exponents in these two projection equations is valid for their signs \(\pm1\).

Choose \(s\) of order \(D=M\) if the projection equation is \(s^M=1\), or of order \(D=2M\) if it is \(s^M=-1\). Here \(M=N\) or \(N/2\) exactly as above. These primitive choices exist, give \(D\ge N/2\) and \(D\mid 2N\), and a corresponding \(t\) is a root of unity by its actual squared value. For \(N>60\), the projective order of the actual \(\mathrm{SL}_2\) meridian of \(X\), with eigenvalues \(s^3,s^{-3}\), is
\[
                    \operatorname{ord}(s^6)=D/\gcd(D,6)>5 .
\]
Also \(t^6=1\) would give \(s^{3L}=-1\) and \(D\mid6L\). But
\[
             \gcd(2N,6L)=2\gcd(N,3L)\le 6\gcd(N,L)
                         =6\gcd(4,L)\le24 ,
\]
contrary to \(D\ge N/2\). Thus both forbidden sixth-root conditions in the actual explicit theorem are avoided.

For completeness the genuine low-product cases are all checked as follows. The absolute product of the actual coprime cone orders of a nontrivial torus knot is either \(6\) or at least \(10\): after \(2,3\) the next possible pair beginning with \(2\) is \(2,5\), and a pair beginning with at least \(3\) has product at least \(12\). If \(N\le60\), the only possible absolute products \(|LU|\) are \(36,60\), and \(60\) can only have positive sign there. Hence \(N=32,40,56\), with \(U=\pm6\) or \(\pm10\), and our chosen \(D=N/2=16,20,28\) respectively, since \(U/2\) is odd. The orders of \(s^6\) are \(8,10,14\). For \(D=16,20\), \(L=\pm6\) and \(3L=\pm18\not\equiv D/2\pmod D\); for \(D=28\), \(L=\pm6\) or \(\pm10\), and neither \(\pm18\) nor \(\pm30\) is \(14\) modulo \(28\). Consequently \(s^{3L}\ne-1\) here too, so \(t^6\ne1\). This proves the required parameter choice for all actual signed products. Both actual bank two-dimensional representations are irreducible by the explicit theorem.

## 2. The actual two-dimensional \(X\) block is already dense

Consider its projective image. The two actual cone generators have orders exactly \(p,q\) in \(\mathrm{PSL}_2(\mathbb C)\) from their eigenvalues \(e^{\pm\pi i/p}\) and \(e^{\pm\pi i/q}\) in the explicit construction. Its actual meridian has projective order greater than five by §1. The projective image cannot preserve an unordered pair of distinct points of the projective line. If it did, both cone generators would either fix the two points separately or exchange them. An element exchanging two such points has projective order two. If neither exchanged them, the bank would preserve an actual complex line, contradicting irreducibility. Otherwise exactly one exchanges them (the coprime \(p,q\) cannot both be two); its exponent in the genuine meridian word is odd by the corresponding Bézout congruence. Then the genuine meridian would also exchange the pair and have order two, a contradiction.

A finite projective image containing an element of order greater than five either fixes a point or preserves such a pair. Here is the direct argument, including the large-order condition rather than requiring a finite subgroup table. The quotient of the Riemann sphere by a finite Möbius group is an oriented branched surface, with cyclic local stabilizers (a finite subgroup fixing a point acts faithfully by its derivative there). Riemann–Hurwitz gives genus zero and at most three branch values. If at most two, the group is cyclic since the deck group of the ordinary complement cover is a quotient of the fundamental group of the sphere minus those branch values. For three with orders \(j\le k\le l\), Riemann–Hurwitz gives \(1/j+1/k+1/l>1\). An element of order greater than five fixes a point and makes \(l\ge6\); hence \(j=k=2\) and the group order is \(2l\). The cyclic stabilizer of order \(l\) is normal of index two, so its two distinct fixed points are preserved as an unordered pair by the whole group. Both finite cases are impossible here.

Finally an infinite proper complex algebraic subgroup of \(\mathrm{PSL}_2\) must preserve a point or an unordered pair. Its positive-dimensional identity component has proper Lie algebra of dimension one or two. In dimension one the Jordan type gives a unipotent or torus connected subgroup, with respectively one or two common fixed points on the projective line. In dimension two the Lie algebra is solvable (its derived algebra has dimension at most one), so by Lie's theorem it is the full upper-triangular traceless subalgebra in a conjugate basis; the identity component then fixes exactly one point. These conclusions about the identity component also follow by exponentiating its Lie algebra; the normal full algebraic group must preserve its actual common fixed set. This excludes every proper infinite closure here as well. Thus the \(X\) block is projectively Zariski dense and its special-linear closure is \(\mathrm{SL}_2(\mathbb C)\) (the projective projection is finite and the dimensions agree).

## 3. The real overlapping second block gives all of \(\mathrm{SL}_3\)

Let \(\mathcal H\) be the complex Zariski closure of the actual representation from §1. The root-of-unity character twist \(s^{\ell_X}\) on the \(X\) bank has finite image; its kernel is of finite index. The original rank-two image of this kernel is still dense in \(\mathrm{SL}_2(\mathbb C)\): finitely many translates of its closure cover the dense bank closure, and a connected irreducible algebraic group cannot be a finite union of proper closed subsets. Thus \(\mathcal H\) contains the full embedded \(\mathrm{SL}_2\) on coordinates \(1,2\), fixing coordinate \(3\).

Write \(E_{ij}=e_i e_j^\ast\) in the actual matching basis. The Lie algebra of \(\mathcal H\) contains \(E_{12},E_{21}\) from this embedded group. The actual \(Y\) image acts by a line on \(e_1\) and irreducibly on \(\langle e_2,e_3\rangle\); scalar twist does not change the latter claim. Some such group element carries \(e_2\) to a vector with a nonzero \(e_3\) coefficient. Its adjoint action on \(E_{21}\) therefore has a nonzero \(E_{31}\) coefficient and lies in the linear span of \(E_{21},E_{31}\), proving \(E_{31}\) lies in the Lie algebra. Likewise the dual two-dimensional action is irreducible, so a possibly different actual \(Y\) element conjugates \(E_{12}\) to a combination with a nonzero \(E_{13}\) coefficient. This gives \(E_{13}\). Ordinary elementary brackets now give \(E_{23}=[E_{21},E_{13}]\), \(E_{32}=[E_{31},E_{12}]\) and all trace-zero diagonal directions. Consequently the closed algebraic subgroup has full Lie algebra \(\mathfrak{sl}_3\), hence equals the connected \(\mathrm{SL}_3(\mathbb C)\). The argument requires the second block to be genuinely irreducible, not dense by itself. \(\square\)
