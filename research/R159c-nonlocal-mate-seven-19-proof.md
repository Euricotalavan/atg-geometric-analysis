# R159c: two nonlocal seven-site fixtures with exactly 19 matches

There are seven distinct sites, with one site on the common spine of a Euclidean book and the six others in open-page counts \(1+1+2+2\), for which precisely nineteen of the labeled distances agree with those of a hyperbolic seven. The fixture comes from one nonlocal mate of the ideal five-feed seed. Both unmatched wires are strictly too long in the book. The proof controls this branch only; it is not a new exact seven, 26-wire, or eight-site realization.

## Ideal square equations and proof that the new branch is nonlocal

Use five ideal feeds from the R158 six-site construction, in pages \(1,2,3,4,3\) in order. Write coordinates \((x_i,h_i,v_i,\ell_i)\) with physical book point \((x_i,h_i)\), \(h_i>0\), and hyperbolic upper-half-plane point \((v_i,e^{\ell_i})\). For the five feeds put \(\ell_i=x_i\). The extra site \(M\) is in page 4 with feed 4, with four independent variables \((x_M,h_M,v_M,\ell_M)\). Feed 4 and \(M\) do not coincide.

For any pair \(i,j\) put \(s=x_i-x_j\), \(g=h_i-h_j\) if they are in the same page and \(g=h_i+h_j\) otherwise, \(u=v_i-v_j\), and \(q=e^{-\ell_i-\ell_j}\). Use the actual book cosh residual
\[
 C_{ij}=\cosh\sqrt{s^2+g^2}-\cosh(\ell_i-\ell_j)-\tfrac12 q u^2.
\]
The active equations are all ten feed-pair wires and the four mate wires \(M1,M2,M3,M4\). Pair \(M4\) uses a difference of book heights; pair \(M5\) is **not** imposed. The fourteen active variables are the ten old ideal variables listed in R158 plus the four mate coordinates. Keep \((x_1,h_1,v_1)=(-1,1.7,0)\), \((x_3,h_3)=(1,.25)\).

The checker \(\texttt{atg-r159-nonlocal-mate-seven-19-q54.mjs}\) encloses one zero in a radius \(10^{-20}\) box. It uses exact directed-integer bounds
\[
 \sup\|I-M_0DC\|_\infty<4.606\cdot10^{-11},\qquad
 \|M_0C(X_0)\|_\infty<2.206\cdot10^{-33}.
\]
Here \(M_0\) is a rational preconditioner. The contraction and invertible derivative follow as in R158. The first ten rows do not depend on the four mate coordinates, so the exact derivative is block triangular and also certifies the invertibility of the \(4\times4\) mate block. Its strict physical and sign findings are:
- all six heights exceed .24 and the distinct horizontal hyperbolic labels have ordered gaps \(>.024\);
- \(x_M-x_4>2.40\), so this is not an infinitesimal duplication or a limit of a separation constraint at coincidence;
- the omitted \(M5\) cosh residual exceeds \(503.8\) at the required same common ideal calibration;
- \(\ell_M-x_M>.35252\).

The mate coordinate enclosure rounds to \((-2.730501083888397,.835575474610221,.769705733243614,-2.377976008921657)\). The old variables are re-solved simultaneously, not frozen to these displayed decimals.

## Finite normalization, two strict losses, and scope

Let \(\lambda=1/t\), \(t>0\), and put the spine site at \(\lambda\), with diagonal hyperbolic counterpart \((0,e^\lambda)\). For feeds \(1,\dots,5\) replace \(e^{x_i}\) by the smooth positive \(Y_i(t)\) of the R158 common finite calibration, constructed from \(L_i=\sqrt{(\lambda-x_i)^2+h_i^2}\) and solving its exact single spine equation. This imposes all five spine-to-feed wires simultaneously. For the nonfeed \(M\) retain \(e^{\ell_M}\) as independent; no spine-to-\(M\) equality is imposed.

At \(t=0\) the fourteen old active wire rows are exactly the same functions of the active variables as in the previous section. Their derivative is invertible. Smooth IFT therefore continues all fourteen together for every sufficiently small positive \(t\). The inequality on old pair \(M5\) persists by continuity. The integer interval proof never uses an ideal point as an actual marked vertex.

Finally, for the independent mate coordinates along this continuing branch,
\[
 d_{\mathrm{book}}(M,\lambda)=\lambda-x_M+o(1),\qquad
 d_H((v_M,e^{\ell_M}),(0,e^\lambda))=\lambda-\ell_M+o(1).
\]
The first follows from the square-root identity used in the finite calibration; the second follows from the exact upper-half-plane cosh formula and \(\operatorname{arcosh}(z)=\log(2z)+o(1)\) as \(z\to\infty\). All bounded coordinates stay in a compact neighborhood. Thus the book-minus-hyperbolic defect in \(M\)'s spine wire tends to the certified positive \(\ell_M-x_M>.35252\). For all sufficiently large finite \(\lambda\), exactly 14 old nonspine wires plus 5 spine-to-feed wires agree, and the other two are unequal in the stated direction. By continuity this same pair of strict losses holds on a neighborhood of the ideal root and its sufficiently large finite continuations, even when the three old shape parameters vary locally while re-solving the fourteen retained equations. It is not a global no-go for nonlocal mates.

## Reduced gate for the genuinely different full 26 target

The two nonfeeds in the intended 26 slate live in different singleton pages of the five-feed base, causing final old seven occupancy \(2+2+2+1\). For each mate, select four of its five feed wires for local calibration. Whenever its four-by-four block in \((x,h,v,\ell)\) is invertible, the shape parameters of the exact old five determine that mate locally. Two such calibrations would reduce the final target to precisely three scalar functions in the three old shape parameters: the two fifth-feed residuals and the mutual mate residual. A transverse common zero gives a full eleven-row system by the block Schur complement and hence an actual finite 26 continuation (without requiring either mate's spine wire). Our fixture certifies one nonlocal four-wire block and its strict fifth-wire failure, not the other mate, the three-scalar zero, or a global classification of nonlocal branches.


## Second nonlocal fixture with the opposite pair of missing-wire signs

A separate certified fixture keeps the same pages and the same fourteen active equations, but prescribes the signed mate longitude offset \(x_M=x_4-1\) exactly. The old \(x_3\) is now variable (along with its forced \(\ell_3=x_3\)), and the additional independent mate variables are \(h_M,v_M,\ell_M\). Keep \(h_1=1.7\) and \(h_3=.25\). The first ten equations plus four mate rows are again a square fourteen-dimensional system. In differentiating them, both \(x_4\) and \(x_M=x_4-1\) contribute in the actual \(x_4\) column, including on their common within-page wire.

The directed checker \(\texttt{atg-r159-nonlocal-mate-opposite-sign-q54.mjs}\) certifies a simultaneous root in radius \(10^{-24}\), derivative norm \(<.00002195\), center correction \(<3.820\cdot10^{-46}\), and the same strictly positive height floor .24. The actual nonlocality is the fixed longitudinal gap 1; the distinct horizontal hyperbolic coordinates are also certified. The exact solution has \(x_3\approx-.658946385605764\), \(x_4\approx-7.805549150661960\), \(x_5\approx-14.104590149765013\), \(x_M\approx-8.805549150661960\), and \(\ell_M\approx-8.920528356298008\). At the ideal zero the omitted \(M5\) cosh residual is less than \(-9496\), and the limiting spine-distance defect \(\ell_M-x_M\) is less than \(-.11497\). Thus the same smooth finite replacement of the five original feed heights continues all nineteen retained wires, but here both missing wires are strictly **too short** in the book, not too long.

These two sign-opposite fixtures do **not** provide an IVT net with 20 exact wires. The systems fix different shape/offset sections, and the numerical transfer along the searched signed-offset route crossed the collision \(M=4\). No connected continuation preserving seven distinct sites and the required rank has been verified between the endpoints. The positive fact is that both sign combinations occur in strictly nonlocal exact partial fixtures; no global connectedness or no-go follows.

Replay both `node code/atg-r159-nonlocal-mate-seven-19-q54.mjs` and `node code/atg-r159-nonlocal-mate-opposite-sign-q54.mjs`. Both interval certificates and the finite continuation were independently checked.
