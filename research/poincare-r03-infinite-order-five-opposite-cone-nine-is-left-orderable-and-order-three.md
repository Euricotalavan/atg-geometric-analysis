# At cone order nine the actual infinite opposite is left-orderable and has homology order three

Use the genuine order-five connected planar least-genus-three chart with true selected \(N_A=L(5,2)\) and infinite noncyclic opposite \(N_B\). Suppose the actual [three-hit Seifert base](poincare-r03-infinite-opposite-order-five-planar-cap-has-marked-two-three-seifert-filling.md) has cone orders \(2,3,9\). Then \(\pi_1(N_B)\) is left-orderable. Its actual Seifert invariants have, up to orientation of their description, the normalized form
\[
                       b=-1;\qquad 1/2,\ 1/3,\ 1/9,
                \qquad |H_1(N_B)|=3 .
\]
This does **not** exclude \(p=9\) or assert that the marked chart is realized.

## 1. Actual reverse-plumbing labels and the long leg

Suppose the opposite is not left-orderable. The [portable genuine reducing argument](poincare-r03-infinite-order-five-opposite-cone-seven-excluded.md), §1, applies to this oriented Seifert rational homology sphere together with the actual lens. It has both Floer L-space ranks in the genuine sum, the original exterior is hyperbolic, and orienting its actual surgery coefficient to be \(n=5s>0\) gives \(n=2g-1\), where \(s=|H_1(N_B)|\). The total reducing filling cannot bound a negative-definite manifold by the portable Elkies theorem. Since the genuine oriented lens bounds its matching negative plumbing, the actual \(N_B\) must be the reverse of its genuine negative-star orientation \(B_-\). The [actual spin label comparison](poincare-r03-order-five-finite-three-hit-opposite-excluded-in-both-orientations.md), §1, gives some true correction term \(d(N_B)<-2\), using only these rank and genuine-surgery hypotheses, not finiteness of \(\pi_1(N_B)\).

Use the real negative star of \(B_-\) with central weight \(-e\) and normalized leg fractions \(2/1,\ 3/\beta_3,\ 9/\beta_9\). Its negative form has at most one bad vertex. The possible negative continued fractions of \(9/\beta_9\), as \(\beta_9\) runs through \(1,2,4,5,7,8\), are respectively
\[
 [9], [5,2]^-, [3,2,2,2]^-, [2,5]^-, [2,2,2,3]^-, [2,2,2,2,2,2,2,2]^-.
\]
If \(\beta_9\ne8\), the negative plumbing thus has rank at most \(1+1+2+4=8\). [Ozsváth–Szabó, plumbing Corollary 1.5](https://arxiv.org/pdf/math/0203265#page=6) gives \(d(B_-,j)\le2\) in every label, contradicting \(d(N_B)<-2\). Therefore its actual \(\beta_9=8\). The Schur complement of the positive form obtained by negating the negative star now is
\[
                 e-\tfrac12-\tfrac{\beta_3}3-\tfrac89=s/54>0 .
\]
For \(\beta_3=1\) it gives \(s=54e-93\); \(e=2\) would give \(s=15\), excluded by the [actual core linking](poincare-r03-order-five-infinite-even-cone-opposite-euler-and-instanton-bound.md), §2, \(s\equiv\pm2\bmod5\). Hence \(s\ge69\) in this case. For \(\beta_3=2\) one has \(s=54e-111\), so \(e\ge3\) and \(s\ge51\). In both cases \(3\mid s\) and \(n>82\).

Use now the two actual spin-centred surgery labels
\[
               i=(n-1)/2-k,\qquad k=0 \text{ or }3 .
\]
They project to residues \(2,-1\bmod5\) (times the actual generator of the lens factor), so they are its two distinct nonzero conjugate pairs. Thus one gives \(d(N_A)=+2/5\), as in the same marked correction comparison. Put \(q=1+2k\in\{1,7\}\) for this chosen label. Since \(3\mid n\), its actual \(B\) label is nonzero modulo three: \(2i=n-q\not\equiv0\bmod3\), and the old meridian projects to an actual generator of \(C_s\). Restriction preserves the spin origin and orientation reversal can only change the sign of the centre-marked label for this calculation. The marked Euler comparison and orientation reversal now give in the corresponding \(B_-\) label
\[
              d(B_-,i_B)=\frac{53}{20}+2(T_i-1)-\frac{q^2}{20s}>\frac52 ,
              \qquad T_i\ge1 .
\]
Indeed this is the lens-reference formula with \(2i-n=-q\), the actual \(+2/5\) lens term, and \(n>82\). This label is retained through the actual plumbing comparison.

## 2. The two real negative stars cannot realize the required label

Let \(\|u\|^2\) be the square of a covector for the **positive** lattice obtained by negating the negative star. In the fixed actual \(B_-\) label choose a maximizing characteristic covector from the plumbing formula, so \(d=(b_2-\|u\|^2)/4\). Its evaluations on any even-weight leg vertices are even. The restriction to an individual leg contributes at least its own positive dual-lattice norm to \(\|u\|^2\): this is orthogonal projection to the corresponding leg subspace (and the separate leg subspaces are mutually orthogonal). For a chain \(A_\ell\) of \(\ell\) twos a nonzero even covector has norm at least \(4\ell/(\ell+1)\). For clarity, realize \(A_\ell\) as the zero-sum integral sublattice of \(\mathbb Z^{\ell+1}\); dual coordinates differ by integers. For any nonzero dual vector one can minimize variance with fixed integral coordinate sum by replacing entries differing by at least two by entries one closer; for a nonintegral common fractional part the balanced minimum is \(k(\ell+1-k)/(\ell+1)\) with \(1\le k\le\ell\), and in the integral zero-sum case the nonzero minimum is two. This gives the claimed bound after multiplying by four.

If \(\beta_3=2\), the star has rank twelve and the three real legs are \(A_1,A_2,A_8\). The strict lower bound on \(d\) forces \(\|u\|^2<2\), so every leg evaluation is zero. The central covector represents zero in the mod-three boundary lattice: for any null vector of the plumbing matrix modulo three, use the actual \(A_2\) leg. Multiplying its two leg equations by a nonzero null vector of the isolated \(A_2\) block (with first coordinate nonzero) forces the central coordinate of the full null vector to be zero. Thus the central coordinate covector pairs trivially with every such null vector and lies in the image of the plumbing matrix modulo three. By the exact boundary cohomology sequence of the true plumbing, the restriction of \(c_1\) has zero mod-three class. But the genuinely selected label has \(c_1=\pm 2i_B\) times its actual homology generator relative to the unique spin structure, so it is nonzero modulo three. This contradiction excludes this star in the proposed non-left-orderable case.

If \(\beta_3=1\), the star has rank eleven and the three real legs are \(A_1\), a single vertex of positive weight 3, and \(A_8\). Now \(\|u\|^2<1\), so both even-leg evaluations vanish and the lone odd evaluation \(u_3\) must be \(\pm1\), by its own leg norm \(u_3^2/3\). Write \(u_0\) for the actual central evaluation. Using the star edges \(-1\) for the positive form, its exact inverse Schur formula gives
\[
 \|u\|^2=\frac13+\frac{(u_0+u_3/3)^2}{s/54}
          =\frac13+\frac{6D^2}{s},\qquad D=3u_0+u_3 .
\]
Thus \(d(B_-,i_B)=8/3-3D^2/(2s)\). The bound \(d(B_-,i_B)\le11/4\) in the plumbing formula forces \(T_i=1\) above (any larger integer is impossible). Comparing the two exact \(d\)-expressions yields
\[
                      s=90D^2-3q^2 .
\]
Since \(D^2\equiv1\bmod3\), this says \(s\equiv33\) or \(51\bmod54\), according as \(q=1\) or \(7\). The true other formula \(s=54e-93\) gives \(15\bmod54\), a contradiction. This also excludes the actual odd-weight star.

Thus the actual \(p=9\) opposite is left-orderable. The [exact normalized horizontal window](poincare-r03-order-five-infinite-even-cone-opposite-euler-and-instanton-bound.md), §3, uses evenness only to deduce left-orderability, not in the subsequent Boyer–Rolfsen–Wiest condition itself. Here it gives \(b=-1,\ \beta_3=1,\ 0<\beta_9<9/5\) after describing the true fibration in one of its two orientations. Hence \(\beta_9=1\), and the genuine determinant gives \(s=|6-9|=3\). It is only the indicated necessary label of a surviving infinite case.
