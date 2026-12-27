# Every genuine integral homology sphere Heegaard splitting has a hyperbolic folded time-three bundle with both layer Wang units and two homology sphere underliers

**R623 — exact arbitrary-genus time-three homology normalization on the lower-source side.** Retain any genuine oriented closed integral homology sphere \(Q_0\) with its supplied genus-\(g\ge2\) Heegaard splitting. The [actual arbitrary-source fold](poincare-r03-every-actual-integral-homology-sphere-heegaard-splitting-is-a-two-oval-surface-bundle-reflection-quotient-with-prescribable-integral-monodromy-blocks.md) and [its true hyperbolic realization](poincare-r03-every-genuine-integral-homology-sphere-heegaard-splitting-has-hyperbolic-two-oval-reflection-bundle-covers-with-any-of-its-prescribed-monodromy-blocks.md) admit actual integral blocks for which the closed lower surface bundle \(W_1\) and its actual degree-three time cover \(W_3\) are both hyperbolic and both have \(H_1=\mathbb Z\). The selected actual lower reflection quotient is the supplied oriented \(Q_0\). The corresponding actual upper reflection quotient \(Q_1\) is also an integral homology sphere of Heegaard genus at most \(g\). The actual time-three deck rotation and the upper reflection generate a faithful positive \(D_3\) action on \(W_3\), with ordinary full quotient \(Q_0\), yielding a genuine simple-threefold branched map \(Q_1\to Q_0\) along the original two-component folded branch link. In particular, \(Q_1\) is not asserted simply connected even if \(Q_0\) is, and the arbitrary supplied source is the **lower** quotient.

For the actual block prescription use \(X=I_g\). Define two symmetric integral matrices
\[
 Y_2=\begin{pmatrix}1&1\\1&4\end{pmatrix},\qquad
 Y_3=\begin{pmatrix}1&0&1\\0&2&1\\1&1&3\end{pmatrix}.
\]
For even \(g\) take \(Y\) block-diagonal with \(g/2\) copies of \(Y_2\); for odd \(g\ge3\) take one \(Y_3\) and \((g-3)/2\) copies of \(Y_2\). These are actual allowable block choices, since their determinants are \(3\) for each block, so \(Y\) is nonsingular modulo two, and each block has some odd diagonal entry, so the total reduction is nonalternating. \(X=I_g\) has the same two required properties. Direct determinant calculation gives
\[
\begin{array}{c|ccc}
Y_j&\det Y_j&\det(4I-Y_j)&\det(Y_j-I)\\\hline
Y_2&3&-1&-1\\
Y_3&3&1&-1.
\end{array}
\]
Thus both \(4I-Y\) and \(Y-I\) are unimodular. No factorization field or existence of a prescribed word in the surface group is being substituted for the actual block-realization theorem.

Use the true hyperbolic realization for these precise blocks, with smooth return \(\beta=j_0j_1\). For its actual integral homological return \(A\) the block determinant gives \(\det(I-A)=\det(4I-Y)=\pm1\). Also direct multiplication gives
\[
 A+A^{-1}=\operatorname{diag}(Y-2I,Y-2I),
 \qquad I+A+A^2=A(I+A+A^{-1})
             =A\,\operatorname{diag}(Y-I,Y-I).
\]
Since \(A\) is itself integral unimodular, \(I+A+A^2\) is unimodular. Factoring \(I-A^3=(I-A)(I+A+A^2)\) proves that \(I-A^3\) is unimodular. The genuine Wang sequences of the actual lower and true cyclic time-three cover separately give \(H_1(W_1)=H_1(W_3)=\mathbb Z\). The actual time-three bundle is hyperbolic as a genuine finite cover of the actual chosen hyperbolic \(W_1\) (also its return class is the cube of the pseudo-Anosov class).

To verify the entire actual deck diagram, use
\[
 W_3=(F\times\mathbb R)/([x,t+3]=[\beta^3x,t]),\quad
 r[x,t]=[\beta^{-1}x,t+1],\quad
 S[x,t]=[j_0 x,-t].
\]
Here \(r\) is the genuine generator of the ordinary degree-three pullback (in the quotient \(W_1\), \([\beta^{-1}x,t+1]=[x,t]\)), so it is free of exact order three. The actual pointwise relation \(j_0\beta j_0=\beta^{-1}\) gives \(SrS^{-1}=r^{-1}\), making the faithful actual positive dihedral action. \(S\) has base-fixed levels at times \(0,3/2\) and its actual endpoint fibre maps are \(j_0,\beta^{-3}j_0=\beta^{-1}j_1\beta\), each with one fixed oval. Its actual upper ordinary quotient \(Q_1\) has the same two genuine folded handlebody banks as before and a single actual boundary gluing \(\beta\) from first to second bank, by transporting the second fold through \(\beta\). The genuine lower quotient \(W_1/\langle [j_0x,-t]\rangle=Q_0\) is the original supplied source by construction, and \(W_3/\langle r,S\rangle=Q_0\) with that same marking. The upper \(Q_1\) is a genuine oriented manifold along its usual half-turn quotient charts.

In the original meridian lattice coordinates \(L_0\oplus L_1\), the actual gluing from the first bank to the second induces \(A\). Actual Heegaard Mayer–Vietoris therefore gives
\[
 H_1(Q_1;\mathbb Z)=H/(A L_0+ L_1)
        \cong\operatorname{coker}(Y-I)=0,
\]
since the upper-left block of \(A\) is \(XY-I=Y-I\). The genuine \(Q_1\) is a closed oriented integral homology sphere by ordinary Poincaré duality. It carries that actual genus-\(g\) splitting independently of its fundamental group.

Finally every nontrivial point stabilizer of the actual \(D_3\) action is an order-two reflection, since the actual order-three subgroup is free. All three reflections are conjugate by \(r\), and the proper quotient map from the \(S\)-underlier to the full \(D_3\)-underlier has the genuine three-letter dihedral coset action: every order-two inertia acts as one transposition with one fixed letter. In the local actual half-turn charts this is the ordinary simple branching of transverse index two on the two actual interchanged sheets and an ordinary sheet on the remaining one. Thus the map \(Q_1\to Q_0\) is genuinely a simple-threefold branched cover along the two actual folded branch knots of the given \(Q_0\). This global existence statement concerns the lower arbitrary homology sphere and the upper integral homology sphere; it does not replace the separate forcing problem for a specified simply connected **upper** source. \(\square\)
