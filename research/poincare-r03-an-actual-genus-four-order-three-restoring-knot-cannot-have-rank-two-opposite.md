# An actual genus-four order-three restoring knot cannot have rank-two opposite

Keep the genuine exceptional \(P(3,2)\) genus-two cap of opposite charge one, with an integral homology-sphere original and the actual four-holed interface \(S\) injected into the cap. No native odd cap action is assumed. Suppose the actual original has finite fundamental group, and let \(K\) be the genuine restoring knot and \(X_H\) the actual opposite auxiliary. If \(K\) has Seifert genus four, then
\[
                     \dim_{\mathbb Q} HF^+_{\mathrm{red}}(X_H;\mathbb Q)\ne2 .
\]
Consequently any such finite original with rational reduced opposite rank two and nontrivial actual common quotient has true restoring genus at least five. This excludes neither arbitrary rank-two caps nor higher-rank genus-four caps.

## 1. The two exact centred surgery budgets

The [actual action-free recognition and true fillings](poincare-r03-an-actual-injected-order-three-unit-finite-cap-needs-a-non-l-space-without-an-action.md) give the known Poincaré sphere \(Y\) as original and the genuine distance-one surgery \(Y_{+3}(K)=L(3,1)_+\#X_H\), after orienting all three manifolds to make its true coefficient \(+3\). The orientation of the order-three lens agrees with \(+3\) unknot surgery by its actual signed linking form, as explicitly checked in the [actual projective saddle, §1](poincare-r03-the-actual-order-three-projective-saddle-excludes-every-torus-opposite-when-its-common-quotient-is-nontrivial.md#1-the-same-physical-surgery-yields-both-the-projective-saddle-and-the-signed-trace). In this orientation the actual source has \(HF^+(Y;\mathbb Q)=\mathcal T^+_{d(Y)}\), \(d(Y)=\pm2\).

Use the centred shifts of [Ozsváth–Szabó, Theorem 4.1, physical pp. 22–23](https://arxiv.org/pdf/math/0410300#page=22) and the tower-only calculation of [Gainullin, Lemmas 12–13 and Corollary 14, physical pp. 9–11](https://arxiv.org/pdf/1411.1275#page=9), as in the [actual rank-one register, §1](poincare-r03-an-actual-order-three-rank-one-opposite-has-only-two-cyclotomic-fibre-registers.md#1-the-genuine-cone-and-exceptional-two-line-laurent-transfer). Let \(V_s\) be the genuine tower exponents, let \(R_s=H(A_s^+)/\mathcal T^+\) be the genuine finite quotient, and put \(r_s=\dim R_s,\ e_s=\chi(R_s)\) in its absolute integral parity. Define \(h_s=V_s+r_s\) and \(t_s=V_s+e_s\) for \(s\ge0\). The relative grading shift of the summand \(i+3j\) to the common lens correction \(d_i\) is \(2ji+3j(j-1)\), which is always even. Conjugate summands have their intrinsic parity preserved. The centred tower bottom is \(d_i+d(Y)-2V_{|s_0|}\), \(s_0=0,1,-1\) respectively. Thus \(V_0=V_1=v\), where \(v=(d(Y)-d(X_H))/2\).

For the genuine kernel \(D_s=C\{i<0,j\ge s\}\) of \(v_s\) on chains, surjectivity of \(v_s\) on the tower gives \(\dim H(D_s)=h_s\) and Euler characteristic \(t_s\). At \(s=g(K)-1\) it is the top hat knot Floer position shifted by one \(U\) in the reduced complex, and at \(s\ge g(K)\) it is zero. As in the rank-one proof this is the reduced-complex form of genus detection and the torsion coefficient formula, not an assumption that \(\Delta_K\) attains genus. Here \(g=4\), so \(h_3>0\) and \(h_s=0\) for \(s\ge4\).

Assume now that the rational reduced rank of \(X_H\) is two. The positive surgery mapping cone has two reduced classes in every spin-c residue. The tower-only map is onto, so the reduced rank in the residue is exactly the sum of the noncentral finite tower tails and all \(R_s\) in it. In residue zero the centre contributes \(r_0\); the tails at \(+3\) and \(-3\) each contribute \(h_3\). In either nonzero residue the central \(R\)-summand has rank \(r_1\), and the sole remaining possible tail has rank \(h_2\) (it is \(-2\) in residue \(1\), and \(2\) in residue \(2\), with the first one's tower length \(H_{-2}=V_2\)). Therefore
\[
                         r_0+2h_3=2,\qquad r_1+h_2=2.
\]
In particular \(r_0=0\) and \(h_3=1\). The two spin-zero reduced classes have the same parity relative to \(d_0\): if they come from their real towers, their parity is even, since \(d(Y)=\pm2\) and all tower and summand shifts are even; if from \(R_{\pm3}\), their intrinsic parities agree by the conjugation shift and the above even grading shifts. Denote the resulting parity signs by \(e\in\{1,-1\}\). Thus \(t_3=e\), \(t_0=v\), and both reduced classes of \(X_H\) have that same parity. In each nonzero residue every reduced tower tail or \(R\)-class also has parity sign \(e\), by the connected sum with the lens and those same shifts. These parity statements can equivalently be read from the exact sequence of the quotient of the tower-only cone, so they do not depend on a choice of splitting of finite \(U\)-modules.

## 2. The genuine Laurent phase contradicts the second budget

The [actual marked exceptional transfer, §1 only](poincare-r03-the-actual-exceptional-odd-unit-charge-l-space-cap-has-a-four-choice-laurent-register.md#1-the-actual-exceptional-foot-has-the-same-based-fox-register-with-a-new-lowest-degree) gives
\[
                     \Delta_K(t)\doteq(1-t)d(t^3)-t^2c(t^3).
\]
This part of that proof uses neither L-space condition in its later coefficient classification. The single overall Laurent unit accounts for some phase \(r\bmod3\) in the symmetric normalization of \(\Delta_K\), for which \([t^j]\Delta_K+[t^{j+1}]\Delta_K=0\) whenever \(j\equiv r\). Symmetry of the normalized polynomial then gives the same cancellation at the reflected residue \(-r-1\). With \(t_{-s}=t_s\) the actual coefficient formula is
\[
        [t^j]\Delta_K=\mathbf 1_{j=0}+t_{j-1}-2t_j+t_{j+1}.
\]
Its highest coefficient in this case is \([t^4]\Delta_K=t_3=e\ne0\). The phase cannot be \(1\), since that would pair the nonzero fourth coefficient with the zero fifth coefficient. The two present cancellation phases are therefore \(0\) and \(2\). The coefficients of degrees \(2,3,4\) must be \(e,-e,e\); their second differences give \(t_2=e,\ t_1=2e\). In degrees \(0,1\) the coefficient sum is \(1+e-v\), hence \(v=1+e\).

If \(e=-1\), there are no noncentral tower tails in the nonzero residue (they have even parity), so \(v=0,\ r_1=-t_1=2,\ r_2=-t_2=1\). This gives \(r_1+h_2=3\), not two. If \(e=1\), all the contributing reduced classes have even parity, so \(r_1=t_1-v=0\) and \(h_2=t_2=1\). This gives \(r_1+h_2=1\), again not two. The assumed rational rank two is impossible.

Finally, under a nontrivial actual common quotient \(Q\), the [true projective inverse-conjugacy test, §§1–2](poincare-r03-an-actual-order-three-rank-one-opposite-forces-trivial-common-quotient.md) rules out inverse-conjugacy of the actual \(b,d\): that test, after the paragraph bringing in the inverse-conjugacy hypothesis, only uses the marked action-free quotient and \(Q\ne1\). The [actual four-sector genus bound, §§1–2](poincare-r03-the-actual-four-sector-genus-bound-excludes-the-entire-order-three-torus-opposite-finite-branch.md) then gives \(g(K)\ge4\); the exclusion just proved makes it at least five when the rational opposite rank is two.