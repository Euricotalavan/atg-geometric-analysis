# The actual unwrapped five-track Far marks make two cyclic coefficients too large for rank one

**R555/R556 — exact marked arithmetic.** In an oriented integral homology sphere supply an actual preferred integer surgery \(Y_{\pm2mQ}(w)=L_{2m}\#N\), where \(m>4\) is even, \(m\equiv\pm1\bmod5\), and \(Q>0\) is coprime to \(2m\). The actual rational homology sphere \(N\) is supplied with homological order \(Q\) and framed instanton rank \(Q\); in particular it may be the actual sum of at most two lenses. Require the genuine Far unknot reference denominator \(\pm(5-m)\) modulo \(2m\) and actual projected dual class \(\pm(m+1)\) times its true meridional generator. These are the [genuine unwrapped five-track Far marks](poincare-r03-every-actual-unshared-five-track-fibre-disk-gives-a-marked-lens-sum-with-the-same-far-core-rule.md) if its real disk is supplied. Then \(\dim I^\#(Y)>1\), and hence \(Y\) has a nontrivial \(SU(2)\) representation. This does not assert either chart occurrence or recognition from an unmarked lens sum.

## 1. The actual character comparison and its integral cyclic unit

Put \(j=2m,\ e=5-m,\ \gamma=m+1,\ \delta=5^{-1}\bmod j\). All are units, with \(\gamma^2=1\) and \(e\gamma=5\bmod j\). The genuine surgery linking gives \(Q\equiv\pm e^{-1}\bmod j\). Suppose the original has framed rank one. The [actual rank-minimal rational complement theorem](poincare-r03-the-actual-marked-lens-sum-torsion-bound-only-needs-a-rank-minimal-rational-homology-sphere-on-the-other-side.md) gives the symmetric centered Alexander quotient \(B\) with augmentation one and at the true pure \(j\)-characters
\[
           |B(\zeta)|=
        \left|\frac{(1-\zeta)(1-\zeta^{e^{-1}})}
                     {(1-\zeta^\gamma)(1-\zeta^\delta)}\right|.
\]
Indeed signs in the two genuine marking exponents leave the absolute values unchanged, and the inverse core and denominator give inverse exponent pair \(\gamma,\gamma e^{-1}=\delta\). The actual degree bound and alternating coefficients give all cyclic quotient coefficients of magnitude at most one if \(Q>1\), by the literal telescoping in the comparison. If \(Q=1\), this quotient is the actual symmetric Alexander polynomial of degree at most \(m\), whose only possible collision of different exponent positions modulo \(2m\) is \(m,-m\). Thus for any \(Q\) **at most one** cyclic position can have magnitude greater than one.

In the [exact cyclic phase unit theorem](poincare-r03-an-exact-cyclic-group-ring-unit-makes-marked-torsion-magnitudes-rigid-up-to-rotation.md), use \((\alpha,\beta,\gamma,\delta)=(1,e^{-1},\gamma,\delta)\) since \(e^{-1}=\gamma\delta\). The two genuine geometric-sum lengths are \(u=v=m+1\). After a harmless cyclic centering, writing \(h=m/2\), the theorem identifies the cyclic coefficient register of \(B\) with a cyclic shift of
\[
 \mathcal Q(t)=
   \left(\sum_{i=-h}^{h}t^{\gamma i}\right)
   \left(\sum_{\ell=-h}^{h}t^{\delta\ell}\right)
                  -(h+1)\sum_{j_0=0}^{2m-1}t^{j_0}
                  \qquad\bmod t^{2m}-1.
\]
The subtraction is \(((m+1)^2-1)/(2m)=h+1\), and centering leaves it fixed. In particular \(\mathcal Q\) is symmetric. The following count gives two distinct positions of magnitude two.

## 2. A uniform clipped interval count at residues \(1,-1\)

To count the product coefficient at residue \(1\), require
\[
                   \gamma i+\delta\ell\equiv1\bmod 2m,
                         \qquad -h\le i,\ell\le h .
\]
Multiplication by \(5\) and \(5\gamma\equiv5-m\) show that with \(s=i-1\), this is equivalent to
\[
        -h-1\le s\le h-1,\qquad |5s-bm|\le h,\qquad b\equiv s+1\bmod2 .
\]
The integer \(b\) is unique for a given \(s\) if a solution exists, because with fixed parity possible \(bm\)'s are separated by \(2m>2h\). These are literal coefficient multiplicities, not approximations.

Only \(b=-3,-2,-1,0,1,2\) can occur since \(m\ge6\). At \(b=-3\) the clipped interval consists of \(-h-1,-h\), and exactly one has the required even parity. Put \(A=\lfloor m/10\rfloor,\ C=\lfloor3m/10\rfloor\), and let \(o(a)=\lceil a/2\rceil\) for nonnegative integers \(a\) (number of positive odd integers at most \(a\)). For \(b=\pm2\) the requested parity is odd and the two symmetric intervals from \(3m/10\) to \(h\) lose the right endpoint \(h\) only at \(b=2\); they contribute \(2(o(h)-o(C))-\mathbf1_{\{h\text{ odd}\}}\). For \(b=\pm1\) the requested parity is even in the intervals between \(m/10\) and \(3m/10\); they contribute \(2(\lfloor C/2\rfloor-\lfloor A/2\rfloor)\). Neither noncentral interval threshold is integral because \(5\nmid m\). At \(b=0\), the interval through zero requires odd parity and contributes \(2o(A)\). Summing and subtracting \(h+1\) gives
\[
                       [t^1]\mathcal Q
                   =2\bigl(\mathbf1_{\{A\text{ odd}\}}
                                -\mathbf1_{\{C\text{ odd}\}}\bigr).
\]
If \(m\equiv\pm1\bmod5\) and \(m\) is even, its residues modulo \(20\) are \(4,6,14,16\). The displayed difference of indicators is respectively \(-1,-1,+1,+1\). Symmetry gives the same coefficient at residue \(-1\); these are two different positions since \(2m\ge12\). Any cyclic shift therefore has at least two positions of magnitude two, contrary to §1. This eliminates framed rank one, and the genuine integral-homology-sphere framed-rank implication in the cited theorem gives the stated nontrivial \(SU(2)\) image. No appeal to a particular sign at a root or to a geometric alternating knot was used.
