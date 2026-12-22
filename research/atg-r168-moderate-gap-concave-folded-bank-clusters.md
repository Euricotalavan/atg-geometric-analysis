# R168: two shrinking concave folded banks obstruct a retained \(4|4\) block at any finite gap

Consider a fully retained \(4|4\) cross block of a literal book: the four marks in the first bank occupy pages disjoint from all pages in the other bank. Fold the first bank above the spine and the second below it. This chart correctly computes every *cross* distance, even though it need not compute within-bank distances. For a family of such charts, assume the two sets of coordinates have the forms
\[
 P_i=P_0+\epsilon p_i,\qquad Q_j=Q_0+\delta q_j,
 \qquad \epsilon,\delta>0,\quad \epsilon,\delta\longrightarrow0.
\]
The two scales may shrink at unrelated rates. The normalized configurations \(p_i,q_j\) have limiting affine span two, and the displacement \(w=P_0-Q_0\) has an arbitrary finite limit. We may and do use the first mark in each bank as its center so that \(p_1=q_1=0\); changing centers by these small differences does not change the limiting gap. The four labels in each bank may lie on more than one actual page; no comparison of their *internal* distances to these folded points is assumed.

The cross-cosh matrix has a necessary rank bound of three if the block agrees with one labeled hyperbolic configuration. The theorem below computes its first nontrivial transverse circuit term. **If both limiting folded banks consist of a nondegenerate triangle and one strictly interior point, the cross-cosh matrix instead has rank four for all sufficiently small scales.** Thus that entire geometric regime is impossible for those retained wires. In particular it excludes any such 27-wire mask whose obligatory fully retained balanced page cut has two concave folded bank limits. This is not a restriction on all book placements or a claim that every 27-mask has such a concave cut.

## 1. The affine circuit calculation

Take nonzero weights \(l_i,r_j\) with
\[
 \sum_i l_i=0,\quad \sum_i l_i p_i=0,\qquad
 \sum_j r_j=0,\quad \sum_j r_j q_j=0,
\]
and define the symmetric circuit matrices
\[
 M=\sum_i l_i p_i p_i^{\mathsf T},\qquad N=\sum_j r_j q_j q_j^{\mathsf T}.
\]
These are translation invariant within each bank. One can normalize the weights continuously up to the limit by choosing a noncollinear triple in each bank and assigning coefficient 1 to the remaining label. Independent normalizations or sign reversals do not affect the vanishing tests.

Write \(F(z)=\cosh\|z\|\), \(\Lambda(z)=\log F(z)\), evaluated in the ordinary folded plane. Multiplying rows and columns of the cross-cosh matrix by positive factors gives the normalized kernel
\[
 K(p,q)=\frac{F(w+\epsilon p-\delta q)F(w)}
               {F(w+\epsilon p)F(w-\delta q)}
       =\exp\bigl[\Lambda(w+\epsilon p-\delta q)-\Lambda(w+\epsilon p)
                 -\Lambda(w-\delta q)+\Lambda(w)\bigr].
\]
Its first row and column are 1, since \(p_1=q_1=0\). Let \(H=D^2\Lambda(w)\), \(T=D^3\Lambda(w)\), \(D_4=D^4\Lambda(w)\). The Hessian is positive definite at every finite \(w\); at \(r=\|w\|>0\) its radial and transverse eigenvalues are respectively \(\operatorname{sech}^2 r,\ \tanh r/r\), and at zero it is the identity. Write \(T_M=T[M,\cdot]\) and \(T_N=T[N,\cdot]\) as column vectors in an orthonormal frame, and use the analogous double contraction \(D_4[M,N]\).

Use as rows the first coordinate selector, two differences of independent planar anchor positions from it, and the circuit \(l\); analogously use columns with \(r\). These transformations are invertible. The constant mode separates exactly because each other row and column sums to zero and the first row and column of \(K\) are 1. If \(U,V\) are the \(2\times2\) matrices whose rows are the two independent within-bank position differences, the remaining ordinary two-mode block is
\[
 \epsilon\delta\,(-U H V^{\mathsf T}+O(\epsilon+\delta)).
\]
The lower-left circuit-to-ordinary row is
\(\epsilon^2\delta\,(-T_M^{\mathsf T}V^{\mathsf T}/2+O(\epsilon+\delta))\).
The upper-right ordinary-to-circuit column is
\(\epsilon\delta^2\,(U T_N/2+O(\epsilon+\delta))\).
The bottom circuit-to-circuit entry is
\[
 \epsilon^2\delta^2\left[\frac14 D_4[M,N]+\frac12\operatorname{tr}(M H N H)
                          +O(\epsilon+\delta)\right].
\]
For these statements, expand the logarithm of \(K\). It has no terms independent of \(p\) or of \(q\), begins with \(-\epsilon\delta H[p,q]\), and has the cubic terms \(-\epsilon^2\delta T[p,p,q]/2+\epsilon\delta^2 T[p,q,q]/2\). At order \(\epsilon^2\delta^2\) the logarithm contributes \(D_4[p,p,q,q]/4\); exponentiating adds \(H[p,q]^2/2\). The \(l,r\) contractions kill all terms of respective degree zero or one, which gives the indicated powers and error bounds even when \(\epsilon/\delta\) is unbounded. All remainders are uniform on bounded normalized positions and gaps near the given finite limits; \(\log\cosh\|z\|\) is real analytic also at zero by its even series.

Since \(UHV^{\mathsf T}\) is invertible, divide the scalar Schur complement by \(\epsilon^2\delta^2\). Its limit is the bilinear form
\[
 \boxed{\quad
 \mathcal B_w(M,N)
  =\frac14 D_4[M,N]+\frac12\operatorname{tr}(M H N H)
   -\frac14 T_M^{\mathsf T} H^{-1}T_N .
 \quad}                                                        \tag{1}
\]
In particular if (1) is nonzero at the limiting gap and limiting circuits, the cross matrix has nonzero determinant for all sufficiently small positive scales. Conversely attainment of rank at most three through such a clustered limit forces (1) to vanish. This is not merely the original determinant equation: it supplies a limiting invariant of the two affine circuits, and below gives a strict sign on a whole class without computing a candidate table.

## 2. Sign of the circuit form for concave banks at every finite gap

At zero gap \(H=I\), \(T=0\), and the quartic term of \(\Lambda(z)\) is \(-\|z\|^4/12\). Thus
\[
 \mathcal B_0(M,N)=\bigl(\operatorname{tr}(MN)-\operatorname{tr}M\operatorname{tr}N\bigr)/6 .
\]
For \(r=\|w\|>0\), take coordinate 1 radial and coordinate 2 transverse, put \(t=\tanh r\), \(A=\operatorname{sech}^2 r,\ B=t/r\). In this frame (1) equals
\[
 C_{12}(M_{11}N_{22}+M_{22}N_{11})+C_{22}M_{22}N_{22}
      +C_{\rm off}M_{12}N_{12},
\]
where
\[
 C_{12}=\frac{B-1}{2r^2},\qquad
 C_{22}=\frac{2-B-(\sinh r/r)^2}{4r^2},\qquad
 C_{\rm off}=\frac{t^2-r^2 A}{r^3t}.
\]
The \(M_{11}N_{11}\) coefficient is zero. To check the formulas, use
\(T_{111}=A',\,T_{122}=B'\),
\((D_4)_{1111}=A'',\,(D_4)_{1122}=B'',\,(D_4)_{2222}=3B'/r\);
terms with odd transverse multiplicity vanish. Substitution in (1) gives respective coefficients
\[
 (A''-(A')^2/A)/4+A^2/2,\quad
 (B''-A'B'/A)/4,\quad
 (3B'/r-(B')^2/A)/4+B^2/2,\quad
 B''+AB-(B')^2/B.
\]
They reduce to the displayed values by \(A'=-2tA\) and \(B'=(A-B)/r\).

Here \(C_{12}<0,\ C_{22}<0,\ 0<C_{\rm off}<-2C_{12}\). For \(C_{22}\), integrate \(\operatorname{sech}^2r\ge1-r^2\) to get \(B\ge1-r^2/3\), and use \((\sinh r/r)^2>1+r^2/3\). Positivity of \(C_{\rm off}\) is \(\sinh^2 r>r^2\). The upper bound is equivalent to
\[
 r\sinh r\cosh r+r^2-2\sinh^2r>0,
\]
which is the positive series of \(r\sinh(2r)/2+r^2-\cosh(2r)+1\) starting at degree six.

For a concave folded bank write its interior point as a strict convex combination of the three outer points. Choose the circuit with these positive outer weights and coefficient \(-1\) at the interior. Its matrix is the positive definite weighted covariance of the three outer points about the interior. For \(M,N\) both positive definite,
\(M_{11}N_{22}+M_{22}N_{11}\ge2|M_{12}N_{12}|\), and \(M_{22}N_{22}>0\).
The three coefficient inequalities give \(\mathcal B_w<0\) at \(r>0\), even in the potentially adverse off-diagonal sign. At zero gap it is \(-\operatorname{tr}(\operatorname{adj}(M)N)/6<0\), also by positive definiteness. This proves the theorem.

For a concrete literal-book family, assign left folded offsets \((0,1),(2,1),(0,3),(.5,1.5)\) to a triple page and a singleton, right offsets \((0,-1),(2,-1),(0,-3),(.5,-1.5)\) to two double pages, and separate the two bank origins along the spine by any fixed finite amount. In the \(3221\) 27 mask the sole omission must lie in the triple page, so this very cross block is fully retained and the theorem excludes the family for small independent scales. The fixture demonstrates the geometric test, not a starting 26-wire realization. In \(2222\) the test applies whenever a balanced cut confining the omitted edge to one bank has this folded geometry.


## 3. A split-cut sign law for the sole missing wire

Use the same two shrinking concave banks but suppose a single omitted cross wire joins \(P_i\) to \(Q_j\), and all other cross wires on the cut are retained. The banks still use disjoint original pages, so the entire *book* cross matrix is computed by the folded Euclidean chords. This scope is important if the test is used among the 35 balanced label cuts: do not apply the Euclidean-kernel formula to a cut which instead splits a physical page's marks unless its literal cross chords are independently known to have that formula.

Choose the positive-outer/negative-interior circuit weights in both banks. Every limiting \(l_i,r_j\) is nonzero. Let \(\Delta\) be the change from the normalized book entry \(K_{ij}\) to the normalized **actual hyperbolic cosh** of the omitted wire, using the same fixed positive row and column factors from the book matrix. The sign of this change is the sign of actual hyperbolic distance minus its literal book length. Exact rank at most three requires
\[
 0=\det(K+\Delta e_i e_j^{\mathsf T})
   =\det K\,\bigl(1+\Delta e_j^{\mathsf T}K^{-1}e_i\bigr),
\]
where \(K\) is invertible for these sufficiently small scales by §§1–2.

Let \(E_P,E_Q\) be the constant/ordinary/circuit row and column transformations in §1. In the inverse of \(E_P K E_Q^{\mathsf T}\), the last diagonal term is the reciprocal of the scalar Schur complement. Applied between \(E_Qe_j\) and \(E_Pe_i\), the left and right effective circuit components are \(r_j+o(1)\) and \(l_i+o(1)\). Indeed multiplication of the ordinary-to-circuit block by the ordinary inverse is \(O(\delta)\), and the reverse correction is \(O(\epsilon)\). The ordinary inverse contribution alone is \(O((\epsilon\delta)^{-1})\), lower order than the circuit term. Therefore, writing \(\mathcal B_0^*<0\) for (1) at the limiting gap and circuits (the gap need not be zero),
\[
 e_j^{\mathsf T}K^{-1}e_i
 =\frac{l_i r_j+o(1)}{\epsilon^2\delta^2(\mathcal B_0^*+o(1))},
 \qquad
 \Delta=-\epsilon^2\delta^2\frac{\mathcal B_0^*+o(1)}{l_i r_j+o(1)}.
\]
In particular the required change sign is \( \operatorname{sign}(l_i r_j)\): it is **positive** if the omitted endpoints are both outer vertices in their respective folded banks or both interior points, and **negative** if exactly one is interior. This predicts a sign, not the existence of any choice of actual hyperbolic distance realizing the other cuts.

For an actual candidate 27 mask the prediction must agree with the independent signed convex-quartet test: a sole omission on a strict convex quartet in a two-page unfolding is H-long on a hull side and H-short on a diagonal. For example a diagonal omitted between two outer bank vertices is excluded if that convex quartet and the split clustered cut both apply. Two different split cuts predicting opposite signs also exclude the mask. As with the retained-block theorem, these statements concern the indicated clustered regime and do not establish an unrestricted 27 obstruction.
