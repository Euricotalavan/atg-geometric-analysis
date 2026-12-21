# R155d. The global mirror obstruction is sharp at 24 of 28 wires

In the [R152e paired mirror architecture](R152e-two-mirror-tower-26-criterion.md), require the four stationary collinear labels to keep their six mutual distances, and the four mirror-orbit labels to keep their six mutual distances. Among the remaining station-to-mirror wires, the maximum attainable is **twelve**, so the sharp total is **24 of 28** for this specified architecture and mandatory-wire choice. This does not cap a different eight-point configuration.

A station's two wires to one mirror orbit have the same prescribed hyperbolic value and the same book value. Thus they either both match or both fail. By the [global R155b obstruction](R155b-global-negative-mirror-cap.md) at most two of the four stations match both orbits. Hence at most \(4+4+2+2=12\) station-to-mirror wires match.

For equality take \(r_1=1,r_2=2\), and use the exact two-negative-station construction from the [two-station positive control](R154a-mirror-distant-station-cutoff-and-two-station-ivt.md). For each candidate pair \(s_1=s,\ s_2=2s\), let \(a_i,B_i,Z_i\) be the half-slope, intercept, and squared comparison altitude there. Put \(w=a_2-a_1,\ c=\sqrt{1-w^2}\). The root equation is \(\sqrt{Z_1}+\sqrt{Z_2}=c\). Directed Q54 checks its difference is \(>10^{-6}\) at \(s=2.74340\) and \(<-10^{-6}\) at \(s=2.74342\). Hence at some interior \(s\) two distinct negative stations match both orbits, with positive book heights, common hyperbolic foot \(b\), and common book spine coordinate \(x\) determined by the exact two-station identity. The same checker proves
\[
 .888<w<.890,\qquad a_1<.433,\quad a_2<1.321 .
\]

For either \(r_i\), its single-orbit comparison profile for a positive station \(t\) is
\[
 R_i(t)=G_{r_i}(t-b)+b^2-2bt-x^2+2cxt-2wr_it .
\]
Its continuation as the actual negative-branch profile uses \(-2wr_i|t|\) instead of the last term. The two common negative stations are its two roots there. Strict convexity of \(G_{r_i}\) implies that \(R_i(0)>0\), by extending that negative-branch secant to zero. On the positive branch the asymptotic slope as \(t\to+\infty\) is
\[
 2(\log\cosh r_i-b+cx-wr_i)=2(\log\cosh r_i+a_i-2wr_i).
\]
Here the second identity is the negative-station squared-wire slope equation. The directed bounds \(\log\cosh1<.44,\ \log\cosh2<1.33\) and the displayed \(w,a_i\) bounds make both slopes strictly negative. Thus each orbit's positive-branch profile tends to minus infinity and has a positive root by IVT. The two positive roots must be distinct: equality would give a third common station, forbidden by the global obstruction. Nor can either root match its other orbit. Add them to the tower: both positive stations occupy the positive station page and both negatives occupy the negative station page, while the two mirror pages stay unchanged.

There are now exactly six tower wires, six mutual mirror wires, eight wires from the two common negative stations to the mirrors, and four from the two positives to their respective single orbits. All four pages are active and all eight labels are distinct. The [interval runner](../code/atg-r155-mirror-24-sharp-q54.mjs) (`node code/atg-r155-mirror-24-sharp-q54.mjs`) verifies only the numerical gate above; the exact existence and wire ledger are the stated IVT argument.
