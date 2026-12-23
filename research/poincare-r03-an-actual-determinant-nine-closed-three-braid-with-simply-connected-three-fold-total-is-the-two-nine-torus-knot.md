# An actual determinant-nine closed three-braid with simply connected three-fold total is the \((2,9)\) torus knot

Let a real knot \(J\) be presented by a closed three-braid and let \(M\) be a genuine simply connected simple irregular three-fold total with this branch. If its actual double \(X=\Sigma_2(J)\) has \(|H_1(X;\mathbb Z)|=9\), then \(J\) is \(T(2,9)\) or its mirror. In particular that actual double is \(L(9,1)\) up to orientation. The proof uses the two possible exact modular traces and genuine lifted annular twist, not an assertion that an arbitrary determinant-nine knot has finite double.

## 1. The positive trace has one block

Use the actual \(\Phi\) and exact positive block normal forms of the [finite marked three-braid catalogue](poincare-r03-a-fixed-determinant-gives-an-exact-finite-marked-closed-three-braid-sphere-cover-list.md), with the contained basis conventions. The trace of the literal double-page matrix is \(11\) or \(-7\), and the marked irregular annular exponent is \(\Phi=\pm1\). The matrix \(Q(1,1)=\bigl(\begin{smallmatrix}2&1\\1&1\end{smallmatrix}\bigr)\) has cube of trace eighteen, and its square of trace seven. For two positive blocks the trace is
\[
 2+ab+cd+abcd+ad+bc.
\]
Writing \(a,b,c,d\) as one plus nonnegative integers, this is seven plus three times the sum of their increments plus terms of degree at least two with nonnegative coefficients. If the sum is zero or one the trace is seven or ten, and if at least two it is at least thirteen. Therefore trace eleven has a single positive block with \(ab=9\). Its corresponding actual form is \(z^{2k}x^{-a}y^b\).

For \((a,b)=(3,3)\) both cubes preserve all actual colors and their annular twists are multiples of three: zero on distinct colors, and signed three on the adjacent equal colors. Such a row cannot have unit \(\Phi\), even after its exact central \(3k\) correction. For \((a,b)=(9,1)\) or \((1,9)\), the ninth power preserves the tuple and the lone half twist requires equal adjacent colors. The transitive tuple then has distinct colors on the other pair, so its ninth power contributes zero twist while the lone crossing contributes \(+1\) or \(-1\) as appropriate. The actual unit condition forces \(k=0\). The two remaining braids are genuine once-stabilized \(T(2,\pm9)\) braids, as seen by cyclically reordering and exchanging generators in the second case.

## 2. The negative trace has two curves of marked color transport and no new knot

Trace \(-7\) has positive-block trace seven and odd central exponent. It gives either one block with \(ab=5\) or two blocks with every exponent one. Thus the possible actual base words, before \(z^{2k}\), are
\[
 P=z x^{-5}y,\qquad Q=z x^{-1}y^5,\qquad R=z(x^{-1}y)^2.
\]
For \(R\), use the actual braid identity for \(\kappa=x^3y^3\) from the [hyperbolic-double controls](poincare-r03-explicit-standard-sphere-three-fold-totals-have-actual-hyperbolic-branch-doubles.md), §2. It gives \(R\) conjugate to \(z^2\kappa^{-1}\), by cyclically reordering \(x^{-1}y\) and \(yx^{-1}\) and dropping the outer conjugator of \(\kappa^{-1}\). Since the annular twists of the true two cubes of \(\kappa\) are multiples of three for every tuple, (1) of the [determinant-three theorem](poincare-r03-an-actual-determinant-three-closed-three-braid-with-simply-connected-three-fold-total-is-a-trefoil.md) excludes a unit exponent for all conjugates and central corrections of \(R\).

For the other two, use \(z=(xy)^3=(yx)^3\) to write the actual lists as \(P=x^{-6}(xy)^4\) and \(Q=(yx)^2y^6\). The sixth powers fix every actual tuple. To record the color transport explicitly, name the three colors \(0,1,2\), and take the four representative transitive tuples up to global color renaming. The ordinary right Hurwitz switch sends an unequal pair \(ij\) to \(j(3-i-j)\), and fixes an equal pair. The following table keeps the actual final names:
\[
 \begin{array}{c|cc}
 \text{input} & (xy)^4 & (yx)^2\\ \hline
 001&210&202\\
 010&010&211\\
 011&220&110\\
 012&100&012
 \end{array}
\]
Thus the tuples actually fixed by \(P\) have the first and third colors equal and by \(Q\) have all different colors. For both the sixth power acts on unlike colors, hence has true lift twist zero. When a periodic word \(v^q=(xy)^q\) or its conjugate \((yx)^q\) fixes a tuple, its sixth power is \(z^{2q}\) and its genuine annular exponent is \(q/2\) by the exact central calculation. Consequently \(\Phi(P)=2\) and \(\Phi(Q)=1\) in these actual tuples. The only central corrections giving \(\Phi=\pm1\) are \(k=-1\) for \(P\) and \(k=0\) for \(Q\).

Finally \(z^{-1}x^{-5}y\) is the mirror of \(Q\) after swapping the generators and cycling the noncentral factors. The braid \(Q=z x^{-1}y^5\) itself is conjugate to the positive stabilization \(x^9 y\). In the actual \(SL_2(\mathbb Z)\) matrix conventions, \(x^9 y\) has matrix \(\bigl(\begin{smallmatrix}-8&9\\-1&1\end{smallmatrix}\bigr)\), and \(Q\) has matrix \(\bigl(\begin{smallmatrix}-6&1\\5&-1\end{smallmatrix}\bigr)\). The conjugator \(XY^{-1}=\bigl(\begin{smallmatrix}2&1\\1&1\end{smallmatrix}\bigr)\) satisfies \(T(x^9y)\,XY^{-1}=XY^{-1}\,T(Q)\). The actual conjugator braid \(xy^{-1}\) then gives equality up to the kernel \(\langle z^2\rangle\); both words have exponent sum ten, so the equality is exact. The physical destabilization of \(x^9y\) gives \(T(2,9)\), proving the claim in this trace as well. No constraint on arbitrary prescribed branch braid index follows.
