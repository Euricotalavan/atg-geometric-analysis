# Every fixed permitted winding has infinitely many signed nonunit numerical controls

These are **purely numerical controls** for the necessary conditions in the [signed Walker roster](poincare-r03-native-N2-nonunit-reference-walker-roster-is-explicit.md), §4, and [signed divisor test](poincare-r03-native-N2-signed-divisors-finite-both-onto-and-total-zero-recognition.md), §§1–2. They strengthen the [earlier Pell and fixed-winding controls](poincare-r03-native-N2-nonunit-marked-arithmetic-has-infinite-pell-controls.md), §§1–3: for **each prescribed** integer winding magnitude \(q\ge2\), including \(q=2\), there are infinitely many formal nonunit references and unequal positive pairs passing the exact displayed signed determinant, discrete Casson integrality, and two-turn equation. This does not assert the existence of any corresponding actual chart, marked cusp, filling, or trivial group.

## 1. A Pell unit at each fixed winding

Normalize the numerical orientation sign to \(\eta=1\). Fix an arbitrary integer \(q\ge2\). Choose
\[
 m\in\{2q-1,2q+1\}
 \quad\text{such that }D=48(m-1)\text{ is not a square},\qquad
 r=m-2q,\qquad w=-q,\qquad u=2w-r=-m.
\]
Such a choice always exists: \(48(m-1)\) is a square exactly when \(m-1=3k^2\) for an integer \(k\); since \(m\) is odd, this requires even \(k\), so \(m-1\) is a multiple of \(12\). The two choices of \(m-1\) differ by two. Also \(m\ge3\) and \(r=\pm1\), so the exact sign and winding constraints hold.

Put \(c=12m-2\) and \(L=2m(m-1)\). The classical Pell equation has a solution \(\alpha,\beta>0\) of \(\alpha^2-D\beta^2=1\), since \(D>0\) is nonsquare. Raise the unit \(\alpha+\beta\sqrt D\) to a positive power for which it is \(1\) modulo \(L\) in \(\mathbb Z[\sqrt D]\). This exists because its reduction is a unit (its conjugate is an inverse) in the finite ring \((\mathbb Z/L)[X]/(X^2-D)\). The new unit \(U\) still has positive coefficients and norm one. For each \(j\ge1\), define
\[
 X_j+Y_j\sqrt D=(m-1)c\,U^j,\qquad
 s=\frac{X_j}{m-1},\qquad v=\frac{Y_j}{m},\qquad
 N=\frac{m v^2}{m-1}.
\]
The coefficients obey \(X_j\equiv(m-1)c\pmod L\), \(Y_j\equiv0\pmod L\), so \(s\) is an even integer and \(v\) is a positive multiple of \(2(m-1)\). Thus \(N\) is a positive multiple of four. The constant norm gives
\[
                         s^2=c^2+48mN.
\]
The \(Y_j\) increase strictly and are unbounded (multiply by the fixed positive-coefficient unit); so do \(v\) and \(N\). Moreover \(N>v>0\), since \(N/v=m v/(m-1)>1\).

## 2. Exact original-equation controls and a winding-two row

In these numerical coordinates take
\[
 p=\frac{-c+s}{2},\qquad t=\frac{-c-s}{2},\qquad
 x=\frac{N+v}{2},\qquad y=\frac{N-v}{2}.
\]
The integers \(p,t\) give primitive formal slopes \((p,1),(1,t)\); \(x,y\) are unequal positive integers with total \(S=N\). The norm calculation gives \(pt=-12mN\). Consequently
\[
          A_0=p+t-2=-12m,\qquad
          D_0=pt-1=-12mN-1,\qquad
          D_*=D_0-A_0N=-1.
\]
This has odd nonunit determinant \(D_0\) coprime to \(A_0\). In particular the fixed \(q\) construction even keeps the coefficient \(A_0\) fixed while \(N\) and \(|D_0|\) grow. The true necessary one-sign formula at \(D_*=-1\) is
\[
 M_N=\frac{N[12-A_0(N-2)]}{12}=N[1+m(N-2)].
\]
This is an even integer for the rows here, so the required numerical singleton value \(C_N=(M_N+rN)/2\) is integral. Since \(v^2=(m-1)N/m\),
\[
 u(N-4xy)=-m(N-N^2+v^2)
             = N[1+m(N-2)]=M_N,\qquad N^2-4xy=v^2 .
\]
Thus both the signed equation and its exact integer-square and parity tests pass. The [exact companion check](poincare-r03-native-N2-every-fixed-winding-has-infinite-numerical-controls-check.js) replays the construction for eleven consecutive winding magnitudes, three rows each; the norm-and-congruence proof gives all rows at every prescribed \(q\).

For illustration, at \(q=2\) take \(m=3,r=-1,w=-2\). A shorter explicit row can be obtained directly from
\[
 16490+6\cdot1122\sqrt6=34(485+198\sqrt6).
\]
It yields \(v=1122,\ N=1888326,\ (p,t)=(8228,-8262)\) and \((x,y)=(944724,943602)\). These coordinates have the same determinant and signed-equation identities just proved; this example only uses the needed even \(s,v,N\), without requiring the stronger modulus chosen for the general construction. Hence reducing the signed winding in the necessary arithmetic to the smallest permitted magnitude does not force the turns to be matched, make one vanish, or yield even a finite numerical list. No actual topological realization is asserted.
