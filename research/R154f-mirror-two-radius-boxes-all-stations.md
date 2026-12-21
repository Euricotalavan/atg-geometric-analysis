# R154f. Two mirror radius boxes exclude all shared-station placements

The two closed radius boxes below are independently certified for the stated mirror-tower schedule. They do not address arbitrary eight-site placements.

## Common coordinates for the two-mirror 26-wire test

In the R152 mirror-tower slate the three shared stations, if present, consist of two negative stations and one positive station between the spine and the common perpendicular foot \(b\). Let their positive distances from that foot be \(s_1<s_2\) on the negative branch and \(s_0\) on the small positive branch. Use \(K,V,G_r\) from [R152e](R152e-two-mirror-tower-26-criterion.md), put \(l_i=\log\cosh r_i\), and use \(\mathcal D f(x,y)\) for the secant slope, continuously extended to \(x=y\) by the derivative. Define
\[
 m=\mathcal D K(s_1,s_2),\qquad \ell=\mathcal D V(s_1,s_2),\qquad
 m_\infty=\frac{2(l_2-l_1)}{r_2-r_1},\qquad
 C_\infty=\frac{l_2^2-r_2^2-l_1^2+r_1^2}{r_2-r_1}.
\]
Then \(0<m<m_\infty<2\), \(b=s_1-K(s_1)/m\), and the positive station is determined by the single monotone equation
\[
 K(s_0)+K(s_1)=m(s_1-s_0),\qquad 0<s_0<b<s_1 .
\]
The first scalar closure, without a vanishing chord-length factor, is
\[
 \mathcal D V(s_0,s_1)-\ell=0.
\]
The exact second scalar closure is \(x^2-b^2-V(s_1)-\ell(b-s_1)=0\), where \(x=(b+\ell/2)/\sqrt{1-m^2/4}\). A fourth station for one orbit still needs the independent IVT gates of R152.

### A universal bound on the small common distance

By strict convexity \(K(s)-m_\infty s\) strictly decreases to \(C_\infty\), so
\[
 K(s_0)+m_\infty s_0< -C_\infty,\qquad
 b<s_1-K(s_1)/m_\infty<-C_\infty/m_\infty<1.
\]
The first bound follows by adding \((m_\infty-m)s_0\le(m_\infty-m)s_1\) in the monotone equation. The last uses strict increase in \(r\) of \((1+\log\cosh r)^2-r^2\). Indeed \((1+\log\cosh r)-r\coth r\) vanishes at zero and has derivative \((r-\tanh r)/\sinh^2r>0\). Thus the derivative of the stated square difference is positive, proving \(-C_\infty/m_\infty<1\). Both bounds are entirely independent of the station distances.


## No 26-wire two-mirror tower in a verified radius rectangle near (1,2)

This result concerns the R152 mirror arrangement: four collinear stations, two mirror orbits with all mutual wires exact, all four station-to-mirror wires at each of three shared stations, plus both wires from a fourth station to one orbit. This would supply 26 of 28 distances. There is no such arrangement when
\[
 0.99999\le r_1\le1.00001,\qquad 1.99999\le r_2\le2.00001.
\]
The exclusion applies to all station positions and all choices of the real book slope, not just the literal R153 six. Only this mirror architecture and wire schedule are covered.

Use \(G_r,K,V,l_r,m_\infty,C_\infty\) as defined above. Strict mutual mirror comparisons force a common perpendicular foot and spine coordinate. Any three shared stations force the order \(0<s_0<b<s_1<s_2\) in foot distances, with two stations on the negative book branch; this was proved in R152. The first necessary scalar equation is
\[
 \mathcal D V(s_0,s_1)=\mathcal D V(s_1,s_2).
\]
The directed test instead proves the left side is always strictly larger. The [distant-station cutoff](R154a-mirror-distant-station-cutoff-and-two-station-ivt.md) already gives \(s_1<10\), since \(r_2<3\) and \(r_2-r_1>.1\).

### Directed one-dimensional facts

The checker certifies all the following simultaneously on the full radius rectangle.
- \(K(0.64)+0.64\,m_\infty+C_\infty>0\). The bound \(K(s_0)+m_\infty s_0<-C_\infty\) thus forces \(s_0<0.64\).
- \(V''<0\) on \([0,2.25]\).
- \(-0.894<V'(2)<-0.888\), \(V'(s)<-0.895\) on \([2.25,3]\), and \(V'(s)<-0.91\) on \([3,5]\).
- \(\mathcal D V(0.64,s)>-0.85\) for \(s\in[2,3]\), and \(>-0.90\) for \(s\in[3,10]\).
- The derivative at all \(s\ge5\) is below \(-0.91\). This uses the analytic tail
\[
 V'(s)\le\ell_\infty+\frac{r_1}{r_2-r_1}\,12(s+r_2+1)e^{-2s},
 \qquad
 \ell_\infty=\frac{2(r_2l_{r_1}-r_1l_{r_2})}{r_2-r_1},
\]
whose error term decreases for \(s\ge5\), and verifies the bound at 5. The estimate follows from the proved \(-\delta'_r(s)\le12(s+r+1)e^{-2s}\) and \(\delta'_r<0\), with \(\delta_r=G_r-2l_rs-l_r^2+r^2\).

Here are the exact formulae for the derivative checks: if \(d=\operatorname{acosh}(\cosh r\cosh s)\), then
\[
 G_r'(s)=2(d\tanh s\coth d-s),\qquad
 G_r''(s)=2\sinh^2r\,(d\cosh d-\sinh d)/\sinh^3d .
\]
Each interval is certified by direct enclosures or the mean-value theorem on the full input cell. For \(\mathcal D V(0.64,s)\), the numerator endpoints are enclosed using the already proved strict decrease of \(V\) in positive \(s\). Positive \(\log\) and \(\operatorname{acosh}\) brackets are proposed numerically for efficiency, then verified by directed \(\exp\) and \(\cosh\) comparisons. No pass is decided by an approximate evaluation.

### The contradiction

If \(s_1\le2\), strict concavity on \([0,2.25]\) gives \(\mathcal D V(s_0,s_1)>V'(s_1)\) and \(V'(s)\le V'(s_1)\) for \(s_1\le s\le2.25\). Beyond \(2.25\), the tail upper bounds are below \(V'(2)\), hence below \(V'(s_1)\). Thus the right secant is at most \(V'(s_1)\), a contradiction.

If \(s_1\ge2\), \(V'\ge V'(0.64)\) on \([s_0,0.64]\) and \(V'\le V'(0.64)\) on \([0.64,\infty)\), by the same strict concavity and derivative tail. Therefore \(\mathcal D V(s_0,s_1)\ge\mathcal D V(0.64,s_1)\). For \(2\le s_1\le3\) the left secant exceeds \(-0.85\), while the right secant is below \(-0.888\). For \(3\le s_1<10\) the left exceeds \(-0.90\), while the right is below \(-0.91\). In all cases the necessary equality fails, without any cutoff on \(s_2\) or any minimum gap between the two stations.

The exact replay visits 99 cells for strict concavity, 9 and 17 for the two finite derivative tails, and 31 and 165 for the two secant bounds. The radius interval and every acceptance are arithmetic assertions in the standalone Q54 runner.


Replay: `node code/atg-r154-mirror-radius-box-all-stations-q54.mjs`.

## Transfer of the all-stations mirror exclusion to radii (2,3)

The same R152 mirror 26-wire slate is also impossible throughout
\[
 1.99999\le r_1\le2.00001,\qquad 2.99999\le r_2\le3.00001
\]
with no additional assumption on any station positions or widths. This is a genuinely different, larger radius box from the first directed replay. It uses the same exact secant substitution and derivative formulas.

First, the [distant-station theorem](R154a-mirror-distant-station-cutoff-and-two-station-ivt.md) with \(R=4,\ g=9/10,\ S=9\) requires \(s_1<9\). Here is the elementary exact check of its sufficient inequalities. From \(7<e^2<8\),
\(\tanh4<1-2/4097\) and \(280/(3\cdot7^9)<1/4097\); hence the theorem's slope bound satisfies \(W<4096/4097\). Also
\[
 4A(9,4)e^{-18}
 <8844/7^9
 <\frac{81}{100}\left(1-(4096/4097)^2\right).
\]
This proves the cutoff throughout the stated radius box.

The standalone replay verifies:
- \(K(.575)+m_\infty(.575)+C_\infty>0\), so \(s_0<.575\).
- \(V''<0\) throughout \([0,1.5]\).
- \(-1.27<V'(1.3)<-1.24\), and \(V'(s)<-1.28\) for all \(s\ge1.5\).
- \(\mathcal D V(.575,s)>-1.15\) for \(s\in[1.3,1.5]\), and \(>-1.28\) for \(s\in[1.5,9]\).

The derivative bound on \([1.5,7]\) is directed on cells; beyond \(7\) it uses the analytic decreasing error term of the earlier all-stations proof at \(7\). Arithmetic replay counts are 115 for concavity, 61 for the finite derivative upper bound, and 21 and 385 for the two secant bounds.

If \(s_1\le1.3\), concavity through \(1.5\) and the derivative upper bound beyond it give \(\mathcal D V(s_0,s_1)>V'(s_1)\ge\mathcal D V(s_1,s_2)\). If \(s_1\ge1.3\), the same argument as in the first radius box compares \(\mathcal D V(s_0,s_1)\ge\mathcal D V(.575,s_1)\), using \(V'\ge V'(.575)\) before .575 and \(V'\le V'(.575)\) afterwards. For \(1.3\le s_1\le1.5\) the left side exceeds \(-1.15\), and the right is below \(-1.24\), by concavity and the tail bound. For \(1.5\le s_1<9\) the sides are strictly above and below \(-1.28\), respectively. None of the three cases allows the shared-station equality.


Replay: `node code/atg-r154-mirror-radius-box-2-and-3-q54.mjs`.
