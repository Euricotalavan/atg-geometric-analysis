# The two genuine mixed non-left-orderable order-five affine rays violate adjacent pure surgery signatures

Use the connected four-cuff planar rank-three chart in the original simply connected least-genus-three \(M\), with selected actual lens \(N_A=L(5,2)\) up to orientation and genuine infinite noncyclic mixed three-hit opposite \(N_B\) with \(\pi_1N_B\) not left-orderable. The two affine cases in the [actual mixed Casson restriction](poincare-r03-mixed-nonorderable-order-five-opposite-casson-affine-restriction.md), §§1–2, are both impossible:
\[
 \begin{array}{c|c|c}
 s\bmod90&p&N_B\text{ in the positive old surgery orientation}\\\hline
 13&(61s+2)/15&+S^3_{s/q}(T_{2,3}),\quad q=(38s+1)/45\\
 17&(59s+2)/15&+S^3_{s/q}(T_{2,3}),\quad q=(37s+1)/45 .
 \end{array}
\]
Here \(s=|H_1(N_B)|\); the trefoil model is the genuine auxiliary surgery in standard \(S^3\) with its indicated orientation, not a model of original \(M\). The separately listed non-affine exception is not part of this argument.

## 1. The true Alexander polynomial on an arc between consecutive pure characters

Use \(n=5s=2g-1,\ L=(5s-1)/2\) and the actual \(D_j,F(j)\) in [the marked mixed large-sector fold](poincare-r03-mixed-nonorderable-opposite-large-sector-homology-residues.md), §§1–2. Thus \(F\) is binary on \([-L,L+1]\), \(D_j=F(j+1)-F(j)\), \(F(-L)=0,F(L+1)=1\), and the true 15-step increments have support \(3(j+7)\equiv-2,0,2\bmod s\). Put
\[
   a_k\in\{-2,0,2\},\quad a_k+ks\equiv0\bmod3,\qquad
   j_k=(a_k+ks)/3-7\quad(-7\le k\le7).
\]
There is exactly one \(j_k\) per residue modulo 15. On its progression within the real interval, \(F(j)=1\) exactly when \(j>j_k\). For \(s\ge49\) this is the actual 15-jump window proved in the Casson restriction. The only smaller eligible cases here are \(13,17\). They satisfy this same threshold identity, even if an extreme \(j_k\) itself lies outside the interior increment interval. For a direct finite check the actual binary words \(A\) (in the old variable) and \(B_*\) (in \(T=t^{1/3}\)) have supports
\[
 \begin{array}{c|c|c}
 s&A&B_*\\\hline
 13&1,4&1,3,5,6,7,8,10,12\\
 17&0,2,3&0,2,4,6,11,13,15 .
 \end{array}
\]
They follow from the actual phase-19 difference \((1-T^{45})B_*=T^{19}(1-T^3)(1+T^2+T^4)\), binary nonconstancy, and the true total weight. To verify the threshold in these two finite rows, set \(F=0\), loop \(j=-L,\ldots,L+1\), test \(F=\mathbf 1_{j>j_k}\) for the unique \(k\) with \(j\equiv j_k\bmod15\), then (for \(j\le L\)) increase \(F\) by \(\mathbf 1_{j\bmod5\in A}+\mathbf 1_{3j\bmod s\in B_*}-1\). This also checks the endpoints.

Write \(E(t)=\sum_{j=-L+1}^{L}F(j)t^j\). The cumulative relation gives \(\sum D_jt^j=(t^{-1}-1)E(t)+t^L\). Restoring the four actual cancelled top and bottom monomials, and summing the 15 progressions of \(E\), gives
\[
\begin{aligned}
 (1-t^{15})E(t)
     &=\sum_{k=-7}^7 t^{j_k+15}-t^{L+1}(1+t+\cdots+t^{14}),\\
 (1+t+\cdots+t^{14})\Delta_K(t)
     &=\sum_{k=-7}^7 t^{j_k+14}+(1-t^{15})(t^{-L-1}-t^L).
\end{aligned}
\]
In the first line the last representatives of all residue progressions fill \([L-14,L]\). A progression with no ones contributes zero; in the small cases the displayed endpoint table above also directly checks its first candidate \(j_k+15\) equals one step after its last representative in that situation.

Put \(\theta_0=4\pi/5\), \(e=-1\) in the first ray and \(e=1\) in the second. The interval of interest joins \(\theta_0\) to \(\theta_0+2\pi e/(5s)\). Let \(h=(s+a_1)/3\). On the first ray \(a_1=2\), on the second \(a_1=-2\), and \(h\) is a multiple of five on both. The sum of the centered monomials \(t^{(a_k+ks)/3}\) at \(t=e^{i\theta}\) is
\[
 (1+2\cos(h\theta))\,\frac{\sin(5s\theta/2)}{\sin(s\theta/2)}:
\]
the three classes \(k\bmod3\) each have five terms and are centered at \(k=-1,0,1\). Centering the second displayed progression identity and using \(\sin(15\theta/2)=\sin(5\theta/2)(1+2\cos(5\theta))\) now gives, in the open interval,
\[
 \Delta_K(e^{i\theta})=
 \frac{\sin(5s\theta/2)\sin(\theta/2)}
      {\sin(5\theta/2)\sin(s\theta/2)}
 \left(\frac{1+2\cos(h\theta)}{1+2\cos(5\theta)}
                    -4\sin(5\theta/2)\sin(s\theta/2)\right).
\]
The prefactor has no zeros in this arc: the endpoints are consecutive order-\(5s\) positions \(j_A=2s\), \(j_B=2s+e\); in the open interval none of the sine factors vanish. At each endpoint exactly one denominator sine and the numerator \(\sin(5s\theta/2)\) have simple zeros, the ratio extending nonzero. Indeed one endpoint has order five and the other order \(s\), since \(j_B\) is a multiple of five and \(j_B\equiv e\bmod s\).

The parenthesis is strictly positive even at the endpoints. With \(x=\theta-\theta_0\), \(|hx|\le2\pi(s+2)/(15s)<\pi/3\) for \(s\ge13\), and \(h\theta_0\) is a multiple of \(2\pi\). Also \(1+2\cos(5\theta)\) is positive and at most three. Thus the first term exceeds \(2/3\). With \(y=s|x|/2\in[0,\pi/5]\), the chosen side and \(s\bmod5\) give \(|\sin(s\theta/2)|=\sin(\pi/5-y)\); also \(|\sin(5\theta/2)|\le5y/s\). The magnitude of the second term is at most \(20y(\pi/5-y)/s\le\pi^2/(5s)<2/3\). Hence the genuine Alexander polynomial is nonzero throughout the arc, and its ordinary Levine–Tristram signature is constant there by the continuous nonsingular Hermitian Seifert form.

## 2. The actual two pure signatures differ by four

Use the actual positive surgery APS formula in [Ruberman–Saveliev, Proposition 7.1](https://arxiv.org/pdf/1303.2273#page=14), including arbitrary original integral homology sphere, and [Toffoli, Proposition 2.10, Corollary 2.11 and Proposition 4.30](https://doi.org/10.1017/S0013091522000153) for the genuine meridian and lens convention. As detailed in the [coherent spectral-signature argument](poincare-r03-coherent-order-five-nonorderable-cone-twenty-nine-excluded-by-spectral-signatures.md), §2, the positive \(5s\)-unknot reference at \(j\) is \(1-2j(5s-j)/(5s)\); for auxiliary \(+s/q\) trefoil surgery the corresponding formula is minus Toffoli's lens value minus the trefoil signature at the true meridian character. The genuine connected sum gives additivity with the character restrictions.

At \(j_A=2s\) only the true order-five factor sees a nontrivial character and its \(\rho\) is \(\pm1/5\). Integrality of the signature therefore forces
\[
 \sigma_A=\begin{cases}
          (6-12s)/5,&s\equiv13\bmod90,\\
          (4-12s)/5,&s\equiv17\bmod90 .
          \end{cases}
\]
For \(j_B=2s+e\) only the true opposite factor sees the character. Its actual auxiliary trefoil meridian is denoted \(\mu_T\). The regular fibre has homology \(6\mu_T\) up to sign by its genuine trefoil chart; it is also \(\pm2[m]_B\) by the real mixed \(|e_B|=3\) marking. Since \(s\) is odd, \([m]_B=\pm3\mu_T\) exactly in \(C_s\). Both affine denominators have \(45q\equiv1\bmod s\). Thus the character of the actual trefoil meridian is \(\zeta_s^{\pm3q}\): its exponent is \(\pm(j_B/5)/3\equiv\pm e/15\equiv\pm3q\bmod s\). Inversion does not affect either signature or lens \(\rho\).

For \(x=q/s\) on either ray, \(2/3<x<1\) and the floors of \(x,2x,3x\) are \(0,1,2\). At Toffoli's lens index \(k=3\), the explicit sawtooth sum gives \(-4(x-\frac12)-4(2x-\frac32)-2(3x-\frac52)=13-18x\). The true right-trefoil signature at \(3q/s\bmod1=3x-2\) is \(-2\) because this lies strictly between \(1/6\) and \(5/6\) for both rays (use the displayed \(q\)'s). Consequently the genuine \(N_B\) contribution is \(18q/s-11\). The old meridian formula then gives
\[
 \sigma_B=
 1-\frac{2(2s+e)(3s-e)}{5s}-(18q/s-11)
 =9-\frac{12s+2e}{5}+\frac{2-15p}{5s}.
\]
For \(p=(61s+2)/15,e=-1\) it is \((-12s-14)/5\); for \(p=(59s+2)/15,e=1\) it is \((-12s-16)/5\). In each case \(\sigma_B-\sigma_A=-4\), in contradiction to the actual root-free arc. This rules out both necessary affine cases without using any Alexander-root character, Frøyshov or correction term comparison at this last step, or any recognition of original \(M\).
