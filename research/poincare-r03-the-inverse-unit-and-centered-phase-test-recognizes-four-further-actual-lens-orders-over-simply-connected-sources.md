# The inverse-unit and centered-phase test recognizes four further actual lens orders over simply connected sources

**R616 — actual arbitrary-source lens fillings at four additional explicit orders.** Let \(Q\) be an actual closed oriented simply connected three-manifold and \(K\subset Q\) an actual knot. If a genuine preferred surgery on \(K\) yields a lens space of order \(102,138,228\), or \(348\), then \(Q\) is the independently known \(S^3\). We give a general exact acceleration of the earlier cyclic torsion test and report its complete replay on \(17\le p\le500\). Positive tests are only necessary arithmetic rows; they make no occurrence claim.

## 1. Exact inversion with one inverse-unit mate and at most two phases

Assume a nonstandard actual source. The [marked actual lens residual, §§1–2](poincare-r03-an-actual-lens-surgery-of-order-at-most-eighteen-or-knot-genus-at-most-five-recognizes-its-simply-connected-source.md), in the arguments before its finite-order specialization, gives an actual positive integral coefficient \(p\) after reversing the whole pair if necessary, an actual hyperbolic fibre knot of genus \(g\), and \(2g\le p\le4g-2\). Its proper-fibre genus hypothesis \(p>2g-1\) holds in this whole range. The symmetric normalized Alexander polynomial has descending positive support \((g,g-1,e_2,\ldots,e_{k-1})\) with alternating signs starting positive, and constant \((-1)^k\). Nonstandard source excludes \(g\le5\) by the prior note, but the replay keeps \(g=5\) as a conservative lower cutoff and control.

Write \(A=\mathbf Z[T,T^{-1}]/(T^p-1)\), \(D_i=T^i-1\), \(c=(T-1)^2\), and \(B\) for the cyclic image of the polynomial, of augmentation one. The actual uniform torsion identity at the true meridional generator is
\[
D_iD_j B=\epsilon T^u c,
\]
where \(i,j\) are the two actual Heegaard core exponents, units modulo \(p\). The equality includes all characters, not just primitive ones. As in the [earlier exact double-prefix inversion](poincare-r03-exact-double-prefix-inversion-recognizes-six-further-actual-lens-orders-over-simply-connected-sources.md), reversing a directed core just changes the common signed phase, so take \(1\le i\le j<p/2\).

For any cyclic vector \(f\) of augmentation zero and unit \(i\), set \(v_0=0\) and \(v_{ki}=v_{(k-1)i}-f_{ki}\) for \(1\le k<p\), subscripts modulo \(p\). This gives \(D_iv=f\), including the omitted equation at zero, and \(\sum_xv_x=\sum_{k=0}^{p-1}k f_{ki}+p f_0\) by reversal of the finite sums and augmentation zero. For \(f=c\) this sum is \(p-2a+(2a\bmod p)\), with \(a\) the least positive inverse of \(i\). It is divisible by \(p\). Hence there is an **integral** augmentation-zero \(y\) with \(D_i y=c\), obtained by subtracting the average from \(v\).

Represent \(y\) by its degree \(<p\) polynomial. In the exact polynomial relation
\[
(T^i-1)y-(T-1)^2=(T^p-1)H
\]
we have \(H(1)=0\) by differentiating at \(1\) and using \(y(1)=0\). The coefficient of \((T-1)^2\) then gives \(iy'(1)-1=pH'(1)\), without dividing by two modulo an even modulus. Apply the second prefix construction to \(y\) with unit \(j\), giving integral \(w\) with \(D_jw=y\), and \(S=\sum_xw_x\equiv\sum_k k y_{kj}\equiv j^{-1}y'(1)\equiv (ij)^{-1}\pmod p\). The unique rational augmentation-one solution of the unshifted equation is
\[
B_0=\epsilon w+(1-\epsilon S)\mathbf1/p,
\]
where \(\mathbf1=\sum_{a=0}^{p-1}T^a\). Indeed each \(D_i,D_j\) is invertible over \(\mathbf Q\) on the zero-augmentation subspace, since a shift by a unit has only constant invariant vectors. Thus \(B_u=T^uB_0\) is integral **exactly when** \(ij\equiv\epsilon\pmod p\), independently of \(u\). For each chosen \(i\) this leaves just its inverse's sign representative \(j\), with \(\epsilon\) forced. The replay computes the same vector by two scaled integral prefixes, clearing \(p^2\) explicitly.

Reciprocity sends \(D_iD_j\) to \(T^{-i-j}D_iD_j\) and \(c\) to \(T^{-2}c\). By uniqueness at augmentation one, \(B_0(T^{-1})=T^{i+j-2} B_0(T)\). An integral augmentation-one vector has no nonzero cyclic period: an invariant shift of order \(d>1\) would make its augmentation divisible by \(d\). Therefore \(B_u\) is symmetric *exactly* at the one or two centers
\[
2u\equiv i+j-2\pmod p.
\]
For even \(p\) the replay keeps both centers (both units are odd) and tests the single residue \(g=p/2\) using twice its signed Laurent coefficient. Coherent symmetric reconstruction is unique on the original genus range. Literal cyclic convolution is checked again on every retained hit.

## 2. Four additional exact order exclusions

The [standalone BigInt replay](poincare-r03-actual-lens-inverse-unit-and-centered-phase-replay-through-five-hundred.js) tests all \(484\) orders \(17\le p\le500\): \(19{,}602\) unordered inverse-unit pairs, \(26{,}292\) supported phase tests, \(2{,}012\) coherent torsion rows, and \(1{,}941\) rows surviving the orientation-independent Casson test below. The full torsion rows of the accelerated scan agree literally with the older exhaustive all-unit/all-phase implementation, run on every \(p=17,\ldots,106\). No coherent torsion row survives at
\[
p\in\{17,24,26,28,33,42,48,60,348\}.
\]

For the actual lens its unoriented Heegaard parameter is \(q\equiv\pm i j^{-1}\) up to inverse. In the first true Heegaard torus basis the other meridian is \(q m+p l\). A true second longitude has \(l\)-coefficient \(b\) with \(qb\equiv\pm1\), and the two actual cores have classes \(l,b l\) in the genuine cyclic group. This proves the assertion for the actual lens, not just an isometry type of its linking form. The actual source has Casson invariant zero because its fundamental group is trivial. The Boyer–Lines surgery formula and the genuine oriented lens formula, as fixed in the [earlier two-order note, §2](poincare-r03-an-actual-lens-surgery-of-order-twenty-two-or-twenty-four-recognizes-its-simply-connected-source.md#2-the-two-different-order-twenty-two-obstructions), give \(\lambda(Q_p(K))=-s(1,p)/2+\Delta''(1)/(2p)\), and the true lens value is \(-s(q,p)/2\), up to sign for the unoriented type. With the exact integer
\[
S_q=\sum_{h=1}^{p-1}(2h-p)(2(qh\bmod p)-p)
\]
the necessary comparison is
\[
\left|-S_1+4p\Delta''(1)\right|=|S_q|.
\]
This follows by multiplying by \(8p^2\); it allows either orientation and uses \(s(q^{-1},p)=s(q,p)\).

The following are the **only** coherent torsion rows at the remaining newly excluded orders. The raw emits the full supports and derivative data.

| \(p\) | genus | actual core exponents | \(u,\epsilon\) | \(\Delta''(1)\) | left and right absolute integer numerators |
|---:|---:|:---|:---|---:|---:|
| 102 | 51 | \(11,37\) | \(23,-1\) | 1032 | \(77656,5576\) |
| 138 | 68 | \(13,53\) | \(101,-1\) | 1776 | \(123280,29072\) |
| 228 | 113 | \(17,67\) | \(155,-1\) | 4656 | \(347320,68552\) |
| 348 | none | — | — | — | — |

Thus these actual orders recognize the original source. The same Casson pass eliminates the extra high-genus order-\(22\) row but not its other row; the earlier dynamical proof handles that row independently. Within the tested range the combined arithmetic has zero rows at \(17,24,26,28,33,42,48,60,102,138,228,348\), and at no other tested order. In particular there is no extra assertion about orders \(19,20,21,23\), or any conjectural chart occurrence. \(\square\)
