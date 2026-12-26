# A genuine three-contact same-corner inside meridian can occur only in orders eight and sixteen

**R567 — actual supplied size-three same-corner inside handlebody.** In the actual even size-three same-corner chart, let \(j=2m\ge8\), with \(m\) even and \((m,3)=1\), and use the genuine oriented bridge rims \(r_0,r_1\), ordinary tube meridian \(z_0\), and old separating cuff \(c\) on the actual page. A genuine meridian disk whose rim has total minimum geometric contact three with the old paring pair \(r_0,r_1\) necessarily has \(m=4\) or \(m=8\). Thus in every supplied row with \(m\notin\{4,8\}\) the actual disk-contact floor is at least four. In the three contact case, the two hits on \(r_0\) always have the same oriented sign. The actual doubled transverse slopes \(s_0,s_1\) then have orders \(j,j/2\) in the old inside double, respectively. No surviving disk or chart is asserted to occur.

## 1. The true signed disk functional, including both spot choices

The [actual meridian-contact theorem, §2](poincare-r03-the-actual-geodesic-same-corner-banks-forbid-meridian-disks-with-fewer-than-three-pared-rim-contacts.md#2-exact-three-contact-and-genuine-c-disjoint-inside-constraints) gives actual counts \((2,1)\) on the two marked rims and makes this disk nonseparating. The actual signed intersection functional \(\ell\colon H_1(H)\to\mathbb Z\) is primitive. Orient it so \(b=\ell(r_1)=1\), and write \(a=\ell(r_0)\in\{-2,0,2\}\). By the [actual high-wall fibre and spot mark, §1](poincare-r03-the-actual-same-corner-three-track-fibre-pair-is-diskbusting-on-the-drilled-inside.md#1-the-actual-high-wall-fibre-is-the-marked-f), there is an integral basis \(u,z_0\) with
\[
 r_0=j u+\tau(6-m)z_0,\qquad r_1=r_0+\sigma z_0,\qquad
 3\tau\equiv1\pmod j,\quad \sigma\in\{1,-1\}.
\]
Since \(j\) is even, \(\tau\) is odd. Thus \(6\tau\equiv2\pmod j\), \(m\tau\equiv m\pmod j\), and replacing \(u\) by
\[
 u'=u+\frac{\tau(6-m)-(2-m)}{j}\,z_0
\]
gives the exact two marked vectors \(r_0=j u'+(2-m)z_0,\ r_1=r_0+\sigma z_0\), without reorienting the real tube meridian. Set \(n=\ell(z_0)=\sigma(1-a)\), an odd integer, and \(x=\ell(u')\). The exact equation
\[
       a=2m x+(2-m)n
\]
implies \(2n-a=m(n-2x)\), a nonzero odd multiple of \(m\). The whole six-entry check is
\[
\begin{array}{c|rrr|rrr}
 \sigma &\multicolumn{3}{c|}{+1}&\multicolumn{3}{c}{-1}\\
 a&-2&0&2&-2&0&2\\ \hline
 n&3&1&-1&-3&-1&1\\
 2n-a&8&2&-4&-4&-2&0 .
\end{array}
\]
For \(m\ge4\) even, the only nonzero candidates of the requisite form are \(m=8\) in the first column and \(m=4\) in the third and fourth. The corresponding \(x\)'s are \(1,0,-1\), respectively, so primitivity of \(\ell\) does not discard another of these necessary rows. This includes both actual signs rather than choosing a sign that makes a surviving row. In particular \(a\ne0\), so both \(r_0\) contacts have the same sign. As the real cuff has \([c]=\pm z_0\), the \((m,\sigma)=(8,+1)\) row forces actual geometric \(c\)-contact at least three, and the \((4,-1)\) row does as well. The \((4,+1)\) row forces at least one.

## 2. The true doubled transverse torsion

Double this actual disk along the complement of its three spanning paring arcs in the real old four-holed face; as in [the actual three-hit pants construction](poincare-r03-a-genuine-three-contact-same-corner-meridian-disk-forces-a-sharp-doubled-transverse-cusp-length-bound.md#proof), the boundary circles of the resulting oriented pants are precisely the doubles of the three true spanning arcs. Choose the orientation of each actual transverse marking \(s_i\) to agree with the positive \(r_i\) crossing on its original bank. The oriented boundary relation in the actual doubled first homology is \(a s_0+b s_1=0\), with \(b=1\), \(a=\pm2\). Indeed the original-bank segment of each oriented doubled boundary is its corresponding oriented segment from the actual disk; reflection contributes only the opposing copy. Any spanning arc of a given orientation has the same doubled marking because winding in the annulus cancels upon reversing the path on the reflected side.

The [actual doubled marked homology, §1](poincare-r03-the-actual-same-corner-doubled-pared-banks-have-exact-marked-homology-and-transverse-filling.md#1-the-exact-lattice-and-the-genuine-doubled-transverse-classes) says that \(s_0,s_1\) generate the genuine torsion \(C_j\). Since \(s_1=-a s_0\), \(s_0\) generates that torsion and \(s_1\) has precisely order \(j/2\). This uses only the actual markings and oriented doubled disk, not a choice of generator of an abstract lens-space group or a numerical cusp estimate. ∎