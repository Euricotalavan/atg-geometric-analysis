# The actual order-five finite three-hit opposite is excluded in both Seifert orientations

## 1. Actual surgery and a forced low correction term on the opposite cap

In the genuine connected-planar least-genus-three chart with original simply connected \(M=Z(m)\), selected lens cap \(N_A\) of unoriented type \(L(5,2)\), and actual original cap filling \(N=Z(c)=N_A\#N_B\), suppose that the opposite group is finite noncyclic and a genuine \((2,3)\) disk is supplied in its original cut handlebody. Then this chart is impossible. No bound on the odd order of its first homology is imposed or inferred as an intermediate hypothesis.

The [marked order-five three-hit theorem](poincare-r03-order-five-planar-opposite-two-three-rootfree-hyperbolic-and-even-orbifold-obstruction.md), §§1–2, gives the actual \(N_B\) a Seifert fibration over \(S^2(2,3,p)\), with \(p=3\) or \(5\) in the remaining finite cases, and proves hyperbolicity of the actual original exterior \(Z\). The true \(c\)-filling is integral surgery on the actual core of the original meridional fill. Choose orientation so its coefficient \(n=5|H_1(N_B)|\) is positive. It is reducible by its genuine cap sphere and is both an instanton and a Heegaard Floer L-space by the finite Seifert and connected-sum inputs in [the portable Elkies theorem](poincare-r03-elkies-obstruction-to-definitely-fillable-reducing-l-spaces.md), §2. The original simply connected \(M\) meets the rank-one instanton and zero Casson hypotheses, as there. In the notation of that theorem, its signed Euler comparison and reducing slope equality give \(n=2g-1\) and
\[
                 d(N,i)=d(L_n,i)-2T_i,\qquad T_i\ge1
                 \quad (-(g-1)\le i\le g-1).
\]
Here \(L_n\) is the real positive unknot reference and \(i\) has the genuine spin-centred meridional labelling from the Turaev and trace comparisons. In particular \(n\) is odd and \(n\ge5\).

The two labels \(i=g-1=(n-1)/2\) and \(i'=g-2=(n-3)/2\) give residue classes \(2,1\), respectively, modulo \(5\). These are distinct nonzero conjugate *pairs* on the actual \(A\)-cap. Indeed the restriction of the \(H^2(N)\) action to the punctured \(A\)-summand and thence to its original cap is projection to its direct summand \(H^2(N_A)\); the actual meridian generates \(H_1(N)\) and projects to a generator of \(H_1(N_A)\) since \(H_1(N)=H_1(N_A)\oplus H_1(N_B)\) is cyclic. The unique spin structure of the odd-order sum restricts to the unique spin structure of each genuine cap. Thus no choice of actual generator, nor conjugating the label signs, can turn \(\{\pm1\}\) and \(\{\pm2\}\) into the same pair.

The correction terms of \(L(5,2)\), in either orientation, are \(0\) at the spin structure and \(+2/5\) and \(-2/5\) at its two respective nonzero conjugate pairs. For an explicit calculation, [Ozsváth–Szabó, *Absolutely graded Floer homologies*, Proposition 4.8](https://arxiv.org/pdf/math/0110170#page=25) gives, in the displayed indexing of their \(L(5,2)\), the list \(2/5,2/5,-2/5,0,-2/5\); the zero is the only singleton, so must be the conjugation-fixed spin label. Orientation reversal negates the values and only interchanges the positive and negative pair. Hence one of the above two actual labels, say \(i_0\), has \(d(N_A,i_{0,A})=+2/5\).

For these two labels the reference correction term is
\[
                   d(L_n,i_0)=\frac{(2i_0-n)^2-n}{4n}
                         \le -\frac14+\frac9{4n},
\]
by the same actual unknot formula; \(2i_0-n\) is \(-1\) or \(-3\). The marked sum is genuine, so the correction invariant is additive at the two restricted spin-c structures ([Ozsváth–Szabó, connected-sum formula, Theorem 4.3](https://arxiv.org/pdf/math/0110170#page=22)). Therefore
\[
 \begin{aligned}
             d(N_B,i_{0,B})
                &=d(N,i_0)-d(N_A,i_{0,A})\\
                &\le-\frac14+\frac9{4n}-2-\frac25
                  =-\frac{53}{20}+\frac9{4n}<-2 ,
 \end{aligned}
\]
since \(n\ge5\). This uses only two marked labels, not any assumption that the opposite cap has small first homology or that it is a lens.

## 2. Both genuine orientations of the actual opposite are impossible

For the actual Seifert presentation with base \(S^2(2,3,p)\), \(p=3,5\), the rational Euler number is nonzero because \(N_B\) is an actual rational homology sphere. One of the two orientations therefore has its usual negative-definite star plumbing; call that oriented manifold \(B_-\). Here the central weight and rational leg fractions are the actual normalized invariants of this cap in the chosen orientation. In detail the standard positive-star convention of [Issa–McCoy, Fig. 1 and the ensuing definition](https://arxiv.org/pdf/1807.10310#page=2) starts with fractions \(\alpha/\beta>1\), \(0<\beta<\alpha\), and its determinant sign is governed by the central Schur complement. Reversing the normalized Seifert data replaces each \(\beta\) by \(\alpha-\beta\) and reverses the rational Euler sign. Choosing the indicated sign and taking the negative star supplies the asserted genuine plumbing \(P_-\); this is exactly the orientation whose relation to the positive-surgery \(N_B\) is not presumed.

If \(N_B=B_-\) in the genuine positive-surgery orientation, boundary connect sum its supplied negative plumbing and the negative lens plumbing for the genuine \(N_A\). This gives the prohibited negative-definite \(N\)-filling of the [portable Elkies obstruction](poincare-r03-elkies-obstruction-to-definitely-fillable-reducing-l-spaces.md), §1.

If \(N_B=-B_-\), bound the correction terms of \(B_-\) instead. The legs of the standard negative star have weights the negatives of the entries of the Hirzebruch–Jung expansions of \(\alpha/\beta\). The order-two leg has length one; an order-three leg has length at most two. For an order-five leg the possibilities are \([5]\), \([3,2]^-\), \([2,3]^-\), \([2,2,2,2]^-\), of length at most four. Thus the genuine star has \(b_2(P_-)\le1+1+2+4=8\). Every leg vertex has weight at most \(-2\) and valence at most two, so only the central vertex can be bad in the Ozsváth–Szabó sense. The exact negative plumbing correction term formula [Ozsváth–Szabó, *On the Floer homology of plumbed three-manifolds*, Corollary 1.5](https://arxiv.org/pdf/math/0203265#page=6) applies to this orientation, \(\partial P_-=B_-\). For each label \(j\) it gives
\[
                 d(B_-,j)=\max_{u\in\operatorname{Char}_{j}}
                              \frac{u^2+b_2(P_-)}4
                       \le\frac{b_2(P_-)}4\le 2 .
\]
Every square is nonpositive because the form is negative definite. Hence \(d(N_B,j)\ge -2\) in every label when \(N_B=-B_-\), by correction-term orientation duality. This contradicts the strictly smaller label forced in §1.

Both oriented possibilities are therefore excluded for the **supplied** actual finite three-hit disk, including all remaining cone orders and homology orders in that chart. Nothing here forces the disk, excludes a different finite two-hit chart by itself, or identifies the original \(M\) as a sphere.
