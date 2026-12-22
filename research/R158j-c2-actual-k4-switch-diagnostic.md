# Exact real K4 owner switch on the R158 atlas

Keep the same R158 chart data. Before the last relay at \(K_4\) on the \(X_4\) route, the exact endpoint and unit direction after \(K_3\) are \(Q(t)\) and \(E(t)\). Let \(B\) be the true \(K_4\) owner anchor at \(F_3(.175)\), \(\sigma=-1\) the sign of the inward \(K_4\) graph, and write \(J\) for counterclockwise quarter rotation. Define
\[
 R(t)=\sigma(B-Q(t))\cdot J E(t),\qquad
 R'(t)=-\sigma\left(Q'(t)\cdot J E(t)+\omega(t)(B-Q(t))\cdot E(t)\right),
\]
where \(E'=\omega J E\). For this incidence convention, \(R<0\) selects the old interior-owner side and \(R>0\) the exterior side, locally at the genuine switch. This follows from the transverse signed incidence of the incoming line: for the joined graph \(P(x)\), \(R(t,x)=\sigma(P(x)-Q)\cdot JE\) is strictly decreasing in \(x\) near \(B_x\). Since this graph is \(C^2\), the same supported reflection and terminal root match at the actual joining point, and ordinary transversality gives the local path across the switch.

The dedicated Q36 tape certifies eight closed cells across \([.136,.139]\), with \(R'>.0278668\), forward projected lag to the anchor \(>1.18144\), and inward anchor-normal dot \(>.0342964\). Its exact dyadic bracket is
\[
 .13714370632171630859375 < t_\mathrm{sw} < .137143707275390625.
\]
At the lower endpoint \(R\) lies between \(-9.163\cdot10^{-11}\) and \(-1.632\cdot10^{-11}\); at the upper endpoint \(R>4.59\cdot10^{-14}\). There is precisely one zero in the checked local interval, and the positive lag and incidence verify it is an actual ray hitting the actual anchor, not a virtual root. This local gate proves why an exterior-only check cannot cover the full middle-to-center gap. It does not certify all earlier \(K_4\) interior relays or establish a priced connected gap fill by itself.

Replay: `node code/atg-r158-c2-actual-k4-switch-diagnostic-q36.mjs`. See the [detached-band proof](R158j-c2-closed-band-138-175-proof.md) for the separate pricing conclusion.
