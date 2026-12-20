# R17b — The signed-matrix negative control inside one splitting of \(S^3\)

This strengthens [R17](R17-heegaard-matrix-negative-control.md) without identifying its particular family of manifolds. We use a different twisting curve. The following is an existence proof from classical results, not a computed power, a labeled diagram, a Lean certificate, or an alternative proof of Poincaré.

**Claim.** In the standard genus-two splitting \(S^3=A\cup_\Sigma B\), there are pairs of complete disk systems with the original signed intersection matrix \(I_2\) and with all four displayed geometric intersection numbers arbitrarily large. The handlebodies and their gluing need not change. One may even keep the \(A\)-system fixed.

## Proof

1. Use the standard diagram as the connected sum of two genus-one diagrams, with meridian boundaries \(a_1,a_2\) for \(A\) and \(b_1,b_2\) for \(B\). Orient the curves so the original signed matrix is \(I_2\). The connected-sum circle \(s\) bounds a separating properly embedded disk \(D\) in \(B\): it is the co-core of the boundary connected sum of the two solid tori making up \(B\). Each of the four curves is disjoint from \(s\), hence at distance at most one from \(s\) in the curve graph.

2. There is an orientation-preserving homeomorphism \(F:B\to B\) whose boundary restriction \(f\) is pseudo-Anosov. Use [Carvalho, Example 2.1 and the proof of Proposition 2.2](https://arxiv.org/pdf/math/0403051#page=7), transporting the handlebody by a homeomorphism. If needed, replace \(F\) by its square to ensure orientation preservation. By [Masur–Minsky, Proposition 3.6](https://arxiv.org/pdf/math/9804098#page=14), there is an \(N>0\) with \(d_{\mathcal C}(s,f^N(s))>2\). Set \(c=f^N(s)\), still the boundary of the separating disk \(F^N(D)\). For each original curve \(x\),
   \[
   d_{\mathcal C}(c,x)\ge d_{\mathcal C}(c,s)-d_{\mathcal C}(x,s)>1.
   \]
   Thus \(i(c,x)>0\), since equal or disjoint curves would give distance at most one. Because \(c\) separates, that number is even and at least two.

3. A boundary Dehn twist about a disk boundary extends to the handlebody (rotate transverse disks in a bicollar of the disk from angle \(0\) to \(2\pi\), and use the identity elsewhere; compare [Hamenstädt–Hensel, §2.1](https://www.math.uni-bonn.de/people/ursula/han-dehn.pdf#page=3)). For each integer \(n\), replace the \(B\)-meridians by the images of the original disks under the extending map for \(T_c^n\). They are a complete disk system in the **same** \(B\), so we leave the splitting and gluing unchanged. As \([c]=0\) in \(H_1(\Sigma;\mathbb Z)\), the twist acts trivially on this group and the signed matrix remains \(I_2\).

4. [Farb–Margalit, Proposition 3.4](https://euclid.nmu.edu/~joshthom/teaching/ma589/farbmarg.pdf#page=88) yields, for \(i,j\in\{1,2\}\),
   \[
   i(a_i,T_c^n(b_j))\ge |n|\,i(c,a_i)i(c,b_j)-i(a_i,b_j)
           \ge 4|n|-\delta_{ij}.
   \]
   Hence all four intersection numbers tend to infinity with \(|n|\). In contrast, at \(n=0\) the displayed diagonal pairs each intersect once.

The same argument forces positive intersection of \(c\) with **any prescribed finite family** of essential curves on \(\Sigma\): replace \(2\) by \(1+\max_x d_{\mathcal C}(s,x)\) when choosing the power. This makes it possible to test additional fixed algebraic pairings without changing homology under the twist. It does not say that no other disk systems give a destabilization: the original disk systems are still there, and the two handlebody disk sets themselves are unchanged. The failure is specifically one of predicting displayed geometric intersections or displayed cancellation from signed data.
