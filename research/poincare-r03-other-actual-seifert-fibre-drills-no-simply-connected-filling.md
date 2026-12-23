# The other two actual Seifert fibre drills admit no simply connected filling

Keep the actual original simply connected least-genus-three connected four-cuff planar rank-three chart with selected true \(N_A=L(5,2)\) and genuine infinite opposite over \(S^2(2,3,p)\). Use the [all-parity normalized true window](poincare-r03-order-five-infinite-planar-opposite-is-left-orderable-and-normalized-window.md), so up to orientation its Seifert data are
\[
        (-1;\ 1/2,\ 1/3,\ \beta/p),\quad
        0<5\beta<p,\quad \gcd(p,\beta)=1,\quad
        s=|6\beta-p|\equiv\pm2\bmod5,
\]
with \(p\ge8\) and \(3\nmid p\). Drilling the actual order-two or order-three exceptional fibre leaves an actual compact Seifert piece over \(D^2(k,p)\), where \(k=3\) or \(2\), respectively. Neither of these two pieces has any simply connected filling on its genuine drilled boundary torus. This is distinct from drilling the actual order-\(p\) fibre, which gives the genuine trefoil transport.

## 1. The exact marked integral homology sphere slope test

Use an oriented section on the genuine boundary torus of the drilled piece and the actual regular fibre \(f\). More precisely, on the physical pair-of-pants times circle obtained by taking out the two remaining cone solid tori, choose lifts \(x,y\) of the two hole loops with normalized meridian relations \(x^k f=1\) and \(y^p f^\beta=1\). The section \(\zeta\) on the genuine outer torus can then be chosen with base boundary product \(xy\zeta=1\) in this product: normalize the two inner sections by integral fibre twists and use the opposite compensating twist on the outer section. Thus in the actual abelianization \([\zeta]=-[x]-[y]\). This is the ordinary marked Seifert section presentation, as in [Hatcher, *Notes on Basic 3-Manifold Topology*, §2.1](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=33); changing the outer section by a fibre power only changes the following coefficient by the corresponding multiple of \(d\).

Orient a primitive genuine filling slope as \(d\zeta+b f\), \(d\ge0\), so its distance from the genuine fibre is \(d\). The actual integral filled \(H_1\) presentation has rows
\[
                 (k,0,1),\quad(0,p,\beta),\quad(-d,-d,b)
\]
in \([x],[y],[f]\). Its determinant is
\[
                      d(p+k\beta)+kp\,b . 
\]
Consequently a genuine filling with this distance is an integral homology sphere exactly when
\[
        d(p+k\beta)\equiv \pm1\pmod {kp},\qquad
        b=\frac{\pm1-d(p+k\beta)}{kp}                   \tag{1}
\]
with matching signs. This determines genuine slopes, not just an abstract claimed homology order; each listed slope is automatically primitive since a common divisor of \(d,b\) divides the determinant. If \(\gcd(k,p)>1\), (1) has no solution because that common factor divides each determinant term. If \(\gcd(k,p)=1\), \(\gcd(p+k\beta,kp)=1\) by \(\gcd(p,\beta)=1\); hence (1) gives exactly two residue classes of positive distances \(d\bmod kp\), with the indicated actual companion coefficient for each sign. In particular the \(k=2\) piece at even \(p\) admits no integral homology sphere filling at all.

## 2. Every listed integral homology sphere filling still has infinite group

The test modulo \(p\) requires \(dk\beta\equiv\pm1\bmod p\). For \(k=2\), distances 1 and 2 are impossible: \(2\le dk\beta\le4\beta<4p/5<p-1\) for \(p\ge8\). Distance 3 is also impossible, since \(6\le6\beta<6p/5\) and \(6\beta\equiv\pm1\bmod p\) would force \(6\beta=p\pm1\), giving \(s=1\) in the original cap. For \(k=3\), distance 1 similarly has \(3\le3\beta<3p/5<p-1\), and distance 2 is the same forbidden \(6\beta=p\pm1\) case. Distance zero never satisfies (1). Thus an actual integral homology sphere filling has \(d\ge4\) when \(k=2\), and \(d\ge3\) when \(k=3\).

At these distances the actual fibred filling extends the Seifert fibration by its genuine cone of multiplicity \(d\), so quotienting by the regular fibre gives the ordinary orientation-preserving triangle group \(\Delta(k,p,d)\). It is hyperbolic and infinite here: for \(k=2,d\ge4\), \(1/k+1/p+1/d\le1/2+1/8+1/4<1\); for \(k=3,d\ge3\), the bound is \(1/3+1/8+1/3<1\). These are the usual geometric triangle groups, acting on the hyperbolic plane by products of the actual triangle reflections (see [Knapp, Proposition 2.2](https://www.math.stonybrook.edu/~aknapp/pdf-files/mich-jour-1968.pdf#page=7)). Their nontriviality does not require a general three-manifold recognition theorem. Hence each possible actual homology-sphere filling has infinite fundamental group. Since any simply connected filling would be an integral homology sphere, it follows that neither genuine drilled piece admits one. This does not exclude any surgery on the other, order-\(p\)-drilled piece, or assert original recognition.
