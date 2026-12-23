# The genuine single-frontier orientation double marks index two and core parity

Use the actual zero-bound, single-frontier support equality central piece of the [original genus theorem](poincare-r03-native-zero-bound-single-frontier-equality-reduces-original-genus-except-one-odd-winding-case.md), §§1–2. Thus \(Q=H_0\cup_U C_B\) is a true component along its single torus \(T\) in the original integral homology sphere, \(H_0\) is a handlebody of genus \(s\), and \(C_B\) is the genuine orientable interval bundle over \(N_{s,1}\) with its connected horizontal orientation double \(U\), genus \(s-1\) and two rims. Let \(c\) be the actual annular-core slope on \(T\). Then the image of the actual \(H_1(H_0;\mathbb Z)\) in \(H_1(Q;\mathbb Z)\cong\mathbb Z\) is exactly \(2\mathbb Z\). For either orientation of the generator of this \(\mathbb Z\), the true coefficient of \(c\) satisfies
\[
                              [c]_Q\equiv 2s\pmod4 .
\]
Its original class in \(H_1(H_0;\mathbb F_2)\) is nonzero, so the actual 2-handle cap \(H_0[c]\) has mod-two first Betti number \(s-1\). In the residual with genuine solid torus exterior of slope \(\mu\) and \(q=\Delta(\mu,c)\ge3\), the actual \([c]_Q\) is nonzero and \(|H_1(Q(c);\mathbb Z)|=|[c]_Q|\) with the asserted mod-four parity. No recognition or extra bound on \(q\) is inferred.

## 1. The actual seam lattice gives the integer index

Write \(X=H_1(H_0;\mathbb Z)\) and \(Y=H_1(C_B;\mathbb Z)\); both have rank \(s\). As in the [real torus-side homology calculation](poincare-r03-native-twisted-support-equality-forces-an-odd-marked-torus-cycle.md), §2, \(H_1(Q;\mathbb Z)\) is infinite cyclic. The actual connected-seam Mayer–Vietoris sequence makes this group the cokernel of
\[
                           H_1(U;\mathbb Z)\longrightarrow X\oplus Y .
\]
Its domain has rank \(2s-1\), so this map is injective and its image \(L\) is primitive (the displayed cokernel is torsion-free). The two maps on the lid use opposite signs in this sequence; signs do not affect the subgroup of either coordinate into which its classes land. Take the genuine marked quotient \(X\oplus Y\xrightarrow{\lambda_X+\lambda_Y}\mathbb Z\), with kernel \(L\), by choosing a generator of \(H_1(Q)\).

The projection of \(L\) to \(Y\) is exactly the kernel of the true base orientation character on \(H_1(C_B;\mathbb Z)\), a subgroup of index two. Indeed the actual horizontal group is precisely the orientation kernel in the bundle group. This character factors through abelianization, and every abelianized class in its kernel lifts to a loop in the orientation kernel by choosing any preimage in the base group. Consequently the projection is full-rank. In particular \(\lambda_X\ne0\): otherwise the projection of \(L\) would be the kernel of the nonzero \(\lambda_Y:Y\to\mathbb Z\), of rank at most \(s-1\).

Let \(d>0\) generate \(\lambda_X(X)\). The projected lattice is exactly \(\{y:\lambda_Y(y)\equiv0\bmod d\}\), since this is precisely when \(\lambda_X(x)+\lambda_Y(y)=0\) has a solution. The joint quotient \(\lambda_X+\lambda_Y\) is surjective, so \(\lambda_Y\) reduced modulo \(d\) surjects onto \(\mathbb Z/d\). Thus this projected lattice has index \(d\). Comparing with the actual orientation kernel gives \(d=2\), as claimed.

## 2. The same original rim in both genuine blocks

In a crosscap core basis \(x_1,\ldots,x_s\) for the actual single-boundary base of \(C_B\), the unfilled boundary circle is \(2\sum_i[x_i]\) up to orientation, taking the core orientations coherent with the boundary word. Since \(\lambda_Y\) mod two is the actual orientation character, \(\lambda_Y([x_i])\) is odd for every core. The genuine original marked slope \(c\) is freely parallel to either true rim of \(U\) in the real vertical annulus, so this is the class to evaluate. Its image in \(H_1(Q)\) is \(2\sum_i\lambda_Y([x_i])\), up to overall sign, which is \(2s\bmod4\); overall sign does not change that residue.

The class of either true lid rim is primitive and nonzero in \(H_1(U;\mathbb Z)\), since \(U\) is connected with two distinct rims. Its image in \(Y\) is even by the same actual base calculation. The primitive injection of \(H_1(U)\) into \(X\oplus Y\) remains injective mod two. Thus this rim has nonzero image mod two in \(X\). Attaching the one real 2-handle along \(c\) kills precisely that class in \(H_1(H_0;\mathbb F_2)\), giving dimension \(s-1\).

Finally in the genuine solid-torus exterior case, \(\mu\) is its actual meridian and a generator of \(H_1(Q;\mathbb Z)\), by the integral Mayer–Vietoris isomorphism for the original one-torus split. Choose the actual primitive null-homologous longitude \(\ell\) of \(Q\), so \((\mu,\ell)\) is an integral torus basis. If the primitive \(c\) had zero image in \(H_1(Q)\), it would be \(\pm\ell\), giving distance one from \(\mu\), contrary to the stipulated \(q\ge3\). Filling the true \(c\) kills exactly \([c]_Q\) on first homology, by the usual Mayer–Vietoris computation with the actual \(c\)-meridian solid torus. Its nonzero order and residue are therefore as asserted.
