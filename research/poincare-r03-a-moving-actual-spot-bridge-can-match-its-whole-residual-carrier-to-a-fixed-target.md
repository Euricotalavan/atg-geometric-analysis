# A moving actual spot bridge can match its whole residual carrier to a fixed target

Fix an actual genus-\(g\ge2\) handlebody \(A\), a true nonseparating meridian rim \(a\), and one actual surface pants vertex \(Q\) on the fixed original level (it may be genuine opposite meridional pants). Begin with any actual spot bridge \(e\) for the two \(a\)-spots, its true once-spotted residual carrier \(R\), and any supplied nonseparating genuine disk rim \(s\) in that residual handlebody. There is an actual replacement spot bridge \(e'\), disjoint from \(a\) and \(s\), whose own whole residual carrier \(R'\) contains the same actual \(s\) and satisfies
\[
                     d_{R'}(P,Q)\le C_g
\]
for every genuine \(A\)-meridional pants completion \(P\) containing \(a,e',s\). Neither the opposite target nor either original bank is changed. This controls the whole new carrier only; it does not preserve a previous system's bounds on other missed domains or bound all proper domains inside \(R'\).

## 1. Move the chart and keep the target

Use the actual one-old-spot band of [the fixed-chart remarking proof, §1](poincare-r03-a-fixed-actual-spot-bridge-can-force-large-residual-cost-even-under-sphere-remarking.md), now running the strip to the supplied genuine residual \(s\), rather than to a far probe. The resulting actual cuff \(c\) is disjoint from \(s\), with \(i(c,e)=2\) and nonempty \(R\)-projection uniformly close to \(s\). The map \(u=T_cT_s^{-1}\) is the actual \(A\)-extension constructed there, equal to the identity near the physical \(a\)-spots and fixing the class of \(s\). The supporting annuli can be chosen with their core action the identity so that the actual named rims \(a,s\) are fixed as subsets. Set \(w=\operatorname{id}\) if \(Q\) does not meet \(c\): then \(c\) is one of its pants cuffs, and \(d_R(Q,s)\) is uniformly bounded by ordinary projection diameter and the actual \(c,s\) disjointness.

Otherwise take \(w=u^N\) for a sufficiently large positive integer \(N\). The proof of [the same remarking estimate, §2](poincare-r03-a-fixed-actual-spot-bridge-can-force-large-residual-cost-even-under-sphere-remarking.md) works for negative as well as positive powers: the annular distance of \(T_c^{-N}Q\) from \(e\) tends to infinity with \(|N|\), the actual annulus still overlaps \(R\), and the compensating \(T_s^N\) preserves \(R\) and \(s\). Thus \(d_R(w^{-1}Q,s)\le C_g\). Define
\[
                               e'=w(e), \qquad R'=w(R).
\]
These are actual objects in the original level: \(w\) fixes \(a\), has an extension across the original cut handlebody with the two spots, and transports the actual separating disk for \(e\), its genuine spot bridge and its residual handlebody. The actual \(s\) belongs to the transported \(R'\) because it was fixed. By equivariance of nonannular projection \(d_{R'}(Q,s)=d_R(w^{-1}Q,s)\le C_g\). This last equality uses \(w^{-1}Q\) only as a coordinate for the same fixed target \(Q\); no actual opposite regluing takes place.

The three actual disjoint \(A\)-meridians \(a,e',s\) extend to a genuine meridional pants system by cutting their actual disks and completing inside the cut handlebodies. For any such full system its \(R'\)-projection contains \(s\) and is uniformly close to \(s\), since all its cuffs are disjoint from \(s\). The displayed estimate follows. In particular the lower-genus capped obstruction of a fixed bridge is removable if one asks only to control the **whole** moved residual carrier. The proof makes no comparison of the previously controlled proper domains with the newly placed \(e'\) or \(R'\).
