# The even Hilbert correction for two full symmetric equidistant leaves

Together with the independently derived [positive odd kernel](R189-symmetric-double-leaf-positive-odd-kernel.md), this proves that the entire pair of leaves at opposite signed offsets \(+a,-a\) from a complete plane in curvature \(-1\ \mathbb H^3\), with **all ambient mixed distances**, has one compatible price. The construction fixes the base projection and corrects it in a real Hilbert factor. There is no bound on \(a\) or on base distances. Distinct offsets with different absolute values are separately obstructed for this fixed-base Hilbert architecture; no slab or full \(\mathbb H^3\) is asserted.

## 1. The even kernel and its exact radial derivative

For base distance \(r\), let \(u=\sinh^2(r/2)\), \(B=\cosh^2 a\), and
\[
 F(v)=\operatorname{arsinh}(\sqrt v)^2,\quad A(v)=F'(v),\quad
 P(v)=vA(v),\quad R(v)=(1+v)A(v).
\]
The geometric same- and cross-leaf squared distances are
\(D_s(r)^2=4F(Bu)\) and \(D_c(r)^2=4F(B(1+u)-1)\).
Set
\[
 \Psi_e(r)=\frac{D_s(r)^2+D_c(r)^2}{2}-r^2-2a^2 .
\]
We show \(\Psi_e\) is CND on H². It vanishes at \(B=1\); its half has logarithmic b-derivative, along \(1\le b\le B\),
\[
 W_b(u)=P(w)+R(z)-R(b-1),\qquad w=b u,\quad z=b(1+u)-1 .
\]
In particular \(W_b(0)=0\). The radial H² Laplacian in u is \(u(1+u)\partial_u^2+(1+2u)\partial_u\). Use the derivative identities of the single-leaf proof, and \(R'=(1-A)/(2v)\), to obtain
\[
 \Delta W_b(u)=K_P(w)+K_R(z),\qquad
 K_P(v)=K_{P0}(v)+(b-1)L_1(v),\quad
 K_R(v)=K_{R0}(v)-(b-1)L_2(v),
\]
where
\[
 \begin{split}
  K_{P0}(v)&=\tfrac12+\frac{1+A}{4(1+v)},&
  L_1(v)&=(vP')'=\frac{3+(1-2v)A}{4(1+v)^2},\\
  K_{R0}(v)&=\tfrac12+\frac{A-1}{4v},&
  L_2(v)&=((1+v)R')'=\frac{(3+2v)A-3}{4v^2}.
 \end{split}
\]
The terms extend continuously at zero. For the K_R formula, \(v=b(1+u)-1\) changes the ordinary radial operator in v by \(-(b-1)[(1+v)\partial_v^2+\partial_v]\). This sign is essential.

## 2. Both radial kernels \(K_P+K_R\) and \(K_P-K_R\) are PD on real H³

For this proof regard \(v=\sinh^2(x/2)\) as the squared half-distance variable of H³, writing x for that distance. The elementary spherical PD kernel is
\(\sin(\lambda x)/(\lambda\sinh x)\), normalized to 1 at x=0; its direct null-cone boundary Gram proof is given in the all-offset single-leaf note. Therefore if a smooth radial \(M(x)\) has
\[
 M(x)\sinh x = \frac2\pi\int_0^\infty S(\lambda)\sin(\lambda x)\,d\lambda,
 \quad S\ge0,\quad \int_0^\infty \lambda S(\lambda)\,d\lambda<\infty,
\tag{1}
\]
it is PD. An Abel sine transform is also sufficient when inversion is justified via the integrable derivative as below.

### Baseline sum and difference

Direct substitution of \(A=x/\sinh x\) gives
\[
 K_{P0}+K_{R0}=1+J(x),\quad
 J(x)\sinh x=-\big(x/\sinh x\big)',\quad
 (K_{P0}-K_{R0})\sinh x=(x\coth x)'.
\]
For J the sine transform is \(\lambda(\pi^2/4)\operatorname{sech}^2(\pi\lambda/2)>0\): integrate by parts and differentiate the classical sine transform
\(\int_0^\infty\sin(\lambda x)/\sinh x\,dx=(\pi/2)\tanh(\pi\lambda/2)\).
The latter also follows immediately by expanding \(1/\sinh x\) into odd exponentials and applying the [DLMF hyperbolic coth partial fraction](https://dlmf.nist.gov/4.36); absolute integration with the sine uses \(|\sin(\lambda x)|\le\lambda x\). Ordinary sine inversion applies as the odd derivative is Schwartz. Thus \(1+J\) is PD.

For the difference let \(g_0=(x\coth x)'\). For \(x>0\),
\(g_0=1+\sum_{n\ge1}(2-4nx)e^{-2nx}\).
The sine integrals of the summands are absolutely summable by the \(O(n^{-2})\) bound from \(|\sin|\le\lambda x\). The Abel sine transform of the constant is \(1/\lambda\), and the series gives
\[
 S_0(\lambda)
 =\frac1\lambda+2\lambda\sum_{n\ge1}
         \frac{\lambda^2-4n^2}{(\lambda^2+4n^2)^2}
 =\frac{\pi^2}{4}\lambda\,\operatorname{csch}^2(\pi\lambda/2)>0 .
\]
For the last equality, \(\sum_{n\ge1}(4n^2+\lambda^2)^{-1}
 =\pi\coth(\pi\lambda/2)/(4\lambda)-1/(2\lambda^2)\) by the same coth fraction; differentiate its product with \(\lambda\). Since \(g_0(0)=0\) and \(g_0'\) is even Schwartz, integration by parts with Abel damping shows \(C_{g_0'}(\lambda)=\lambda S_0(\lambda)\), where C denotes the half-line cosine transform. The damping term tends to zero for every \(\lambda>0\), using that \(g_0-1\) is integrable on the half-line. Invert \(g_0'\) by ordinary cosine inversion and integrate from 0 to x to get (1), with convergence near zero supplied by \(\sin(\lambda x)/\lambda\). The weights \(\lambda S_0\) are bounded at zero and decay exponentially. This proves the baseline difference PD as well.

### The added terms \(L_1\pm L_2\)

In the same radial x variable,
\[
 L_1\sinh x=-\big(x\tanh(x/2)\big)''',\qquad
 L_2\sinh x=-\big(x\coth(x/2)\big)'''.
\]
For the first identity use the derivative and second derivative of \(\operatorname{sech}^2(x/2)\) as in the all-offset single-leaf proof. For the second put \(h=1/v=\operatorname{csch}^2(x/2)\); then \(h'=-h\coth(x/2)\), \(h''=h+\tfrac32h^2\), and the left side is \((x/2)h''+(3/2)h'\), which is the stated derivative. Each right side is an odd Schwartz function; the apparent pole of \(\coth(x/2)\) cancels in its product with x.

To compute their sine transforms, write \(U=x+h_U(x)\) for \(U=x\tanh(x/2)\) or \(x\coth(x/2)\) on \(x\ge0\). The remainder is exponentially decaying and \(h_U'(0)=-1\) since U is even and smooth. Two integrations by parts give \(C_{h_U''}=1-\lambda^2 C_{h_U}\), so the sine transform of \(-U'''\) is \(-\lambda^3[C_{h_U}-1/\lambda^2]\). Expand \(h_U\) respectively as \(2x\sum_{n\ge1}(-1)^ne^{-nx}\) and \(2x\sum_{n\ge1}e^{-nx}\). Absolute cosine summability follows from \(\int_0^\infty x e^{-nx}dx=n^{-2}\). The basic and alternating partial fractions are
\[
 \sum_{n\ge1}\frac{1}{n^2+\lambda^2}
 =\frac{\pi\coth(\pi\lambda)}{2\lambda}-\frac1{2\lambda^2},\quad
 \sum_{n\ge1}\frac{(-1)^n}{n^2+\lambda^2}
 =\frac{\pi\operatorname{csch}(\pi\lambda)}{2\lambda}-\frac1{2\lambda^2},
\]
where the second follows by grouping even terms in the first. Differentiating their products with \(\lambda\) evaluates the required cosine transforms. The resulting two sine weights are
\[
 S_1=\pi^2\lambda^3\coth(\pi\lambda)\operatorname{csch}(\pi\lambda),
 \qquad S_2=\pi^2\lambda^3\operatorname{csch}^2(\pi\lambda).
\]
Therefore \(S_1\pm S_2\ge0\), since \(\coth x\ge\operatorname{csch}x>0\). They are \(O(\lambda)\) at zero and exponentially decreasing at infinity. Ordinary sine inversion and (1) yield PD for \(L_1\pm L_2\). Together with the two baseline tests this proves both \(K_P+K_R\) and \(K_P-K_R\) are PD on H³ for every \(b\ge1\).

## 3. Transfer to the base plane and recover the exact joint metric

Work first with the actual geometric two leaves at opposite signed offsets satisfying \(\cosh^2 a'=b\), without making any spectral claim. Their same-leaf pair at base distance r realizes v=w and their opposite-leaf pair realizes v=z. For any real radial PD kernel H on H³, the Gram features of its two restricted leaves show that both \(H(w)+H(z)\) and \(H(w)-H(z)\) are PD kernels on the base plane: take respectively the sum and the difference of the two same-foot feature vectors divided by \(\sqrt2\). The same and opposite pair rows are symmetric under exchanging the leaves, so both Gram calculations are exact. Thus
\[
 K_P(w)+K_R(z)=
 \tfrac12[(K_P+K_R)(w)+(K_P+K_R)(z)]
 +\tfrac12[(K_P-K_R)(w)-(K_P-K_R)(z)]
\]
is PD on the actual H² base. By the bounded radial inverse Bochner–Godement argument of the single-leaf theorem, \(W_b\) is CND; this uses its vanishing at r=0 and the boundedness of the continuous PD Laplacian. Integrating \(2W_b\,db/b\) from 1 to B proves \(\Psi_e\) CND. In particular it supplies actual squared distances for a real Hilbert feature E.

The companion odd result proves
\(q(r)=(D_c(r)^2-D_s(r)^2)/4\) is PD on the base for the same \(B\). Its feature \(\chi\) has \(\langle\chi(x),\chi(y)\rangle=q(r)\), with squared norm \(q(0)=a^2\). Put
\[
 (x,+a)\mapsto (x,E(x)\oplus\chi(x)),\qquad
 (x,-a)\mapsto (x,E(x)\oplus(-\chi(x))).
\]
For same signs the Hilbert squared contribution is \(\Psi_e+2a^2-2q=D_s^2-r^2\); for opposite signs it is \(\Psi_e+2a^2+2q=D_c^2-r^2\). This is one isometric embedding of both entire leaves into the already admitted \(\mathbb H^2\times\mathcal H\), so one compatible price restricts to the whole two-leaf metric. The a=0 case degenerates to the original single base plane, as it should. The statement uses actual complete leaves including their common-foot comparisons; it does not use separately chosen Hilbert corrections for each pair of marks.
