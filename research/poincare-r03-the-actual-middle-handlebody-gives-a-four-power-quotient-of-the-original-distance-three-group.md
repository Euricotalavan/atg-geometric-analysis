# The actual middle handlebody gives a four-power quotient of the original distance-three group

Keep one genuine genus-two distance-three chart, with original handlebody banks \(A,B\), original level \(\Sigma\), and actual nonseparating middle disk rims \(u,v\) that cut to the actual ordered middle handlebody \(C\). Thus \(u\) misses an original \(A\)-meridian, \(v\) misses an original \(B\)-meridian, and the \(u,v\) disks make a complete system in \(C\). Use the [true common-rim splitting spheres and genus-one factors](poincare-r03-every-actual-distance-three-middle-handlebody-has-two-marked-genus-one-auxiliary-factors.md), §§1–2. Let \(w_A,w_B>0\) be the native first windings and let \(d_A,d_B\ge0\) be the other two actual genus-one orders, with order zero meaning \(S^1\times S^2\). In the positive-determinant case these are \(d_i=D_i/w_i\).

Let \(K_A,K_B,K_C\) be the three actual kernels from \(\pi_1\Sigma\) to the three named handlebody groups, all at the same basepoint. The indicated quotient of the original group has the exact marked presentation
\[
\frac{\pi_1(M)}{\langle\!\langle \operatorname{image}(K_C)\rangle\!\rangle}
\ \cong\
\langle X,Y\mid Y^{d_A},X^{d_B},(XY^j)^{w_A},(X^kY)^{w_B}\rangle .
\tag{1}
\]
The coordinates \(j,k\) are signed readings of two genuine disks of \(C\), specified below. In particular this is a quotient diagnostic; one cannot reverse the implication from its triviality to triviality of the original group. Zero powers in (1) are vacuous relators.

## 1. The two physical genus-one decompositions in the same middle bank

Orient and order the old rims \(u,v\). Orient the meridian disks of \(C\) to agree with that choice. Cut on these two disks, and use access arcs in the resulting actual ball and through the two disk handles to take a free basis \(X,Y\) of \(\pi_1(C)\). Fix its signs so the algebraic evaluations against \(u,v\) are the standard two coordinate functions, respectively. Equivalently these are the two genuine dual coordinates in \(H_1(C;\mathbb Z)\).

The actual \(A/C\) separating sphere cuts \(C\) into two solid tori. The first has genuine meridian \(u\). Let \(z_A\) be a meridian of the other side, viewed as an old actual nonseparating disk rim on \(\Sigma\), not merely a homology class chosen to complement \(u\). The pair \(u,z_A\) also cuts \(C\) to one ball; orient \(z_A\) so its coefficient along \([v]\) in the old \(C\) meridian lattice is \(+1\). On the original level the relation reads
\[
[z_A]=[v]-j[u].
\]
The dual core classes of the two actual \(C\)-solid-torus arms, positively oriented by evaluation against \(u,z_A\) respectively, have \((X,Y)\)-coordinates \((1,j)\) and \((0,1)\): their evaluations against \(u,z_A\) are \((1,0)\) and \((0,1)\). Each core represents a primitive of this same \(\pi_1(C)\), since the two tori joined across their true sphere disk give its free product basis, with either access taken via the joining disk.

Now use one actual meridian of each corresponding \(A\)-arm. Together they are a complete disk system in \(A\) since each of the two actual arms is a solid torus. Their images in \(C\) are powers of the two actual \(C\)-core words, up to base conjugation and sign. The absolute exponents are exactly \(w_A,d_A\), the two true slope intersections on the filled genus-one levels. This statement uses a meridian of a physically cut \(A\)-arm, not a root extracted from a word in \(\pi_1(A)\). The analogous true \(B/C\) sphere uses \(v\) in its first \(C\)-arm and \(z_B\) in its other one. Orient \(z_B\) so
\[
[z_B]=[u]-k[v].
\]
Now the positively oriented first and other \(C\)-core classes have coordinates \((k,1)\), \((1,0)\), and the exponents of a true complete pair of \(B\)-meridians are \(w_B,d_B\). These determinant-one orientation normalizations require only the two actual complete disk pairs in \(C\); the choice of access does not change either exponent or homology coordinate.

## 2. Read the quotient without identifying it with the whole closed group

In a rank-two free group, oriented primitive conjugacy classes are distinguished by their abelianization, by [Clay–Conant–Ramasubramanian, Corollary 4.4](https://msp.org/involve/2014/7-4/involve-v7-n4-p01-p.pdf#page=18), giving a proof of the rank-two Nielsen property. The words \(XY^j,Y,X^kY,X\) are primitive (they are explicit Nielsen changes of the original \((X,Y)\)); they have exactly the four oriented dual coordinate pairs above. Thus each of the four actual bank meridians maps to a conjugate of the specified power or its inverse. Independent choices of conjugacy do not affect the normal closure.

By the actual gluing presentation, \(\pi_1(M)=\pi_1\Sigma/(K_AK_B)\). The further quotient in (1) is \(\pi_1\Sigma/(K_AK_BK_C)\), hence the quotient of \(\pi_1(C)\) by the normal closure of the two genuine \(A\)-meridians and the two genuine \(B\)-meridians just read. This proves (1), with no handle-slide assumption on the original \(A/B\) overlap.

For example, when \(d_A d_B>0\), the abelianization order of (1) is the gcd of the six two-by-two minors of its marked two-row exponent matrix:
\[
\gcd\bigl(d_A d_B,\ d_A w_A,\ d_A k w_B,\ d_B j w_A,\ d_B w_B,\ w_Aw_B(1-jk)\bigr),
\]
where the gcd is taken nonnegative. If \(M\) is an integral homology sphere, this gcd must be one since the quotient inherits zero abelianization. This does not supply any lower bound for the original group in the remaining gcd-one cases; a nonabelian witness for (1) would separately do so.
