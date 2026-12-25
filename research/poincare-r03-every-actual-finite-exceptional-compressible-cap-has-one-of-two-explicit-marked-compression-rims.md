# Every actual finite exceptional compressible cap has one of two explicit marked compression rims

Fix the supplied actual exceptional opposite-lid parent \(P(p,p-1)\), \(p\ge3\) odd, and a genuine genus-two cap giving a finite-group integral homology sphere with the actual old \(S\) compressible into that cap. Keep the actual triod and \(c_0=ac_*\) from the [exceptional Alexander/rim theorem](poincare-r03-the-alexander-polynomial-of-an-actual-exceptional-cut-companion-determines-its-marked-simple-rim.md). Write \(\tau_j\) for the true old binding-seam twist in the direction that conjugates \(a,b\) by \(ab\) and fixes the third lollipop \(c_*\). Every actual compression rim has the unoriented isotopy class of \(c_0\), **except** in the order-three two-unit Poincaré row, in which it is exactly \(\tau_j^{-1}(c_0)\). This identifies the actual rim in the fixed old \(S\), not an abstract surgery diagram. It does not supply a cap or assert that a marked case occurs on a strong closed level.

## 1. The two physical reference rims and their cut-companion polynomials

For every \(n\in\mathbb Z\), the actual simple \(c_n=\tau_j^n(c_0)\) retains the true paired partition. Its word on the actual triod is \((ab)^n a(ab)^{-n}c_*\), with the same direction convention as the [actual Artin triod](poincare-r03-the-actual-compressible-order-five-poincare-residual-also-has-no-six-hit-compression-rim.md#1-the-actual-triod-and-the-complete-six-hit-list), whose \(j\)-twist is a local \(S\) operation for any \(p\). Inserting the real \(R\)-images \(a=h,\ b=h^{-1}z^p,\ c_*=zb^{-1}z^{-1}\) and conjugating the whole word by \(z^{-pn}\) makes its actual relator
\[
        h z^{1-pn} b^{-1}z^{pn-1}
          = h z^{1-p(n+1)} h z^{pn-1}.
\]
Let \(v=h z^{1-p(n+1)}\). The real \(X_{c_n}=R[c_n]\) therefore has presentation
\[
                 \langle v,z\mid v^2=z^{\,2-p(2n+1)}\rangle.
\]
For \(m=|2-p(2n+1)|\), this gives the Alexander polynomial \((T^m+1)/(T+1)\) up to Laurent unit. Indeed after inverting \(z\) if necessary, one has the group \(\langle v,z\mid v^2=z^m\rangle\) with meridional weights \(m,2\). Its Fox \(v\)-derivative is \(1+T^m\) and the \(v\)-entry of the cycle generator of the abelian cover is \(T+1\), since \(m\) is odd. Their quotient is the Alexander order; this also gives \(1\) when \(m=1\). The inversion of the common meridional sign has only a Laurent-unit effect on this reciprocal polynomial. We assert only this marked companion calculation here, not a topological recognition from the presentation alone.

In particular \(c_0\) gives \(m=p-2\), and \(c_{-1}=\tau_j^{-1}(c_0)\) gives \(m=p+2\). Both choices are actual curves on the same \(S\), independent of whether a cap with that finite type is supplied.

## 2. Compare to the actual \(R[c]\), not to its outer cable

Use the [necessary signed finite table](poincare-r03-the-actual-compressible-finite-exceptional-cap-has-a-signed-restoring-knot-table.md), delete the order-five two-unit Poincaré row by the [actual rim obstruction](poincare-r03-the-actual-compressible-two-unit-order-five-poincare-cap-is-impossible.md), and delete the order-five two-arm row by the [actual two-nonunit order restriction](poincare-r03-every-actual-two-nonunit-finite-opposite-lid-cap-has-order-three.md). Let \(c\) be the supplied compression rim, \(X=R[c]\), and \(N\) the absolute product of the true arm windings. The actual companion data in the remaining rows are
\[
\begin{array}{c|c|l|c}
Y & (p,N) & \text{real }X & \text{rim class}\\\hline
S^3 &(3,1)&\text{solid torus}&c_0\\
S^3 &(5,1)&\text{right trefoil exterior}&c_0\\
S^3 &(3,h),\ h>1&\text{solid torus, the true unknot companion}&c_0\\
\text{Poincaré}&(3,1)&\text{exterior of its real order-three fibre}&c_{-1}\\
\text{Poincaré}&(7,2)&\text{exterior of its real order-three fibre}&c_0\\
\text{Poincaré}&(5,4)&\text{exterior of its real order-five fibre}&c_0\\
\text{Poincaré}&(3,10)&\text{solid torus, by the actual two-arm cut}&c_0
\end{array}
\]
In the two-unit case the true companion is the original restoring exterior. In the one-nonunit case \(X\) is the old exterior of the **companion**, not of the cable. For an actual exceptional fibre in the known Poincaré fibration, its true complement has disk base with the other two actual cone orders. In the two uses here these are \((2,m)\) with respectively \(m=5,3\). Its true Seifert presentation has central \(f\) and lifts \(x,y\) of the two cone generators with \(x^2=f^u,\ y^m=f^v\), where \(\gcd(u,2)=\gcd(v,m)=1\). This follows either from the real fibre-annulus cut or the standard fibre/section presentation. For each lift, a Bézout replacement \(x'=x^r f^s\) with \(ur+2s=1\) gives \((x')^2=f\), and \(x=(x')^u\). The same calculation at the other cone gives \((y')^m=f\) and recovers \(y\). Eliminating \(f\) shows that the actual companion Alexander order is the polynomial computed in §1 with that \(m\). The actual unknot or solid torus gives \(m=1\), and the trefoil gives \(m=3\) by its real torus-knot presentation.

Thus each companion polynomial in the table agrees with the stated physical reference of §1 in its own fixed exceptional bank. The [actual simple-rim injectivity theorem](poincare-r03-the-alexander-polynomial-of-an-actual-exceptional-cut-companion-determines-its-marked-simple-rim.md) gives the final column. In particular even a different actual compressing disk of the supplied finite cap cannot have a different paired-rim class. No claim about a different parent, a different slope on a different \(S\), or occurrence of a general strong-level chart is used.
