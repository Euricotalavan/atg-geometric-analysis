# Odd narrow class number of the actual totally real subfield forces both reflection-equivariant geodesic plane orbits

**R620 — a sufficient arithmetic condition on the actual nonfree cap.** Keep the supplied arithmetic hyperbolic nonfree dihedral cap \(Z_3\) with actual finite core rotational order \(m\), actual invariant field \(k\), and actual maximal totally real subfield \(F=k\cap\mathbb R=\mathbb Q(\operatorname{trd}(B^m))\) with \([k:F]=2\), in the genuine marked embedding. Let \(d\in k^\times/(k^\times)^2\) be its actual vertex reflection reduced-norm squareclass. For any representative \(d_0\in k^\times\), put \(D=N_{k/F}(d_0)\in F^\times\). Then
\[
 \begin{split}
 d\text{ descends from }F^\times/(F^\times)^2
       &\quad\Longleftrightarrow\quad D\in(F^\times)^2,\\
 D&\text{ is totally positive and }(D)
                     \text{ is the square of a fractional ideal of }F .
 \end{split}
\]
In particular if the actual narrow class group \(\mathrm{Cl}^+(F)\) has odd order, \(d\) descends, and **both** actual candidate plane orbits admit closed oriented immersed totally geodesic representatives equivariant for the actual vertex reflection, with exact degree \(m\) on their carried core geodesics. This last conclusion is precisely the genuine [reflection descent criterion](poincare-r03-the-actual-finite-rotation-arithmetic-nonfree-dihedral-core-admits-reflection-equivariant-geodesic-surfaces-exactly-when-its-meridional-norm-descends.md) applied to this sufficient condition. No oddness assumption on the narrow class group of \(k\), no assertion that either class number is odd, and no arithmeticity or embedding assertion is made.

## Proof

Changing \(d_0\) by a square in \(k^\times\) changes \(D\) by a square in \(F^\times\). If \(d_0\) is represented up to squares by \(u\in F^\times\), its norm is square because \(N_{k/F}(u)=u^2\). Conversely suppose \(D=u^2\) for some \(u\in F^\times\). Write \(\overline{\phantom w}\) for the actual nontrivial \(k/F\) automorphism, and set \(w=d_0/u\), so \(w\overline w=1\). Choose \(z\in k^\times\) with \(w=z/\overline z\): if \(w\ne-1\) take \(z=1+w\); if \(w=-1\) take \(z\) to be a nonzero trace-zero element of the genuine quadratic \(k/F\). This is the elementary degree-two Hilbert 90 computation. Then
\[
                      d_0=u\frac{z}{\overline z}
                             =\frac{u N_{k/F}(z)}{\overline z^{\,2}},
\]
so the class is represented by the actual \(F\)-number \(uN_{k/F}(z)\), proving the equivalence.

At every real place of \(k\) the actual \(A\) is Hamilton by the supplied arithmeticity. Its genuine reflection representative has positive reduced norm there, and this remains positive under multiplying by a true square, so \(d_0\) is positive at all real places of \(k\). At the distinguished real place of \(F\), \(k\) is complex and its actual field norm is positive there too; at each other real place it is the product of two positive real values. Thus \(D\) is totally positive. At every finite place of \(k\), actual arithmeticity makes the manifold traces integral. The true perfect manifold group fixes a unique local lattice vertex, and its actual normalizing reflection fixes that vertex, exactly as in [the nonfree vertex quaternion theorem, §2](poincare-r03-a-genuine-nonfree-dihedral-vertex-determines-the-invariant-quaternion-algebra-of-the-actual-hyperbolic-regular-cap.md). A projective representative preserving a lattice homothety has even normalized determinant valuation, twice the scalar homothety valuation; the same is true for every representative \(d_0\) of its squareclass. For a prime ideal \(\mathfrak p\) of \(F\) use the ordinary ideal norm identity
\[
 v_{\mathfrak p}(D)
       =\sum_{\mathfrak P\mid\mathfrak p}
                      f(\mathfrak P/\mathfrak p)v_{\mathfrak P}(d_0).
\]
Every summand is even, including if the valuations of the chosen representative are negative. Therefore the genuine principal fractional ideal \((D)\) is exactly \(\mathfrak b^2\), with \(\mathfrak b\) the unique fractional ideal with the halved integral prime exponents.

Now assume the displayed odd narrow class hypothesis for \(F\). The class of \(\mathfrak b\) in its actual narrow class group has order dividing two because \(\mathfrak b^2=(D)\) and \(D\) is totally positive. Thus \(\mathfrak b=(y)\) for a totally positive \(y\in F^\times\). The number \(D/y^2\) is consequently a totally positive unit. To see it is a square, let \(n=[F:\mathbb Q]\). The usual signature exact sequence identifies the kernel of \(\mathrm{Cl}^+(F)\to\mathrm{Cl}(F)\) with the quotient of the \(n\)-sign group by signatures of units. This is a two-group and an actual subgroup of the odd-order narrow class group, hence trivial. Thus unit signatures are onto. Since \(F\) is totally real, Dirichlet's unit theorem gives a free rank of \(n-1\) and roots of unity \(\{\pm1\}\); the unit group modulo its squares therefore has order \(2^n\). Its induced surjection onto the sign group of that same order is an isomorphism. The kernel consists exactly of totally positive units modulo unit squares, which is consequently trivial. It follows that \(D/y^2\), hence \(D\), is a square in \(F^\times\). Apply the proven equivalence and the actual marked reflection criterion. In particular failure of that criterion would force even narrow class number of this precisely identified \(F\). \(\square\)
