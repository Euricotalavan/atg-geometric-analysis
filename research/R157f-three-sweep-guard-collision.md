# R157f: three sweeps force a collision before needing most of the gap

Use the same inherited first-inward specular serial model and the forcing lemma of the [longer propagation proof](R157f-forced-physical-feed-propagation.md). The old R151f physical \(X_4\) main paths for \(0\le t\le .1\) and the one actual R156e \(t=.175\to X_1\) supporting halfplane are still held fixed. But to force a contradiction it suffices to require exact intrinsic \(X_1\) wires only through \(t=.142\) and \(X_2\) wires only through \(t=.111\). **No new \(X_3\) or \(X_4\) gap wires are required.**

1. The protected original \(K_2\) owner arc reaches beyond \(.1328437\), so \(X_1\) through .112 forces cubic \(K_1\) up to \(x=.1088889556\ldots\).
2. The protected original \(K_3\) owner arc reaches beyond .1233058, and the old \(X_2\) first hit at .111 has \(x=.1085578837\ldots\), strictly inside the first lock. Thus \(X_2\) through .111 forces \(K_2\)'s owner graph through \(.1428672408\ldots\).
3. Now \(X_1\) through .142 has its final contact in this newly locked \(K_2\) arc and therefore forces \(K_1\) through \(x=.1389823386\ldots\).

In particular the hypothesized \(K_1\) contains the forced cubic point \((.138,.016291480216)\). The actual new R156e first-contact tangent at \(t=.175\to X_1\) puts it strictly exterior, by signed vertical difference more than \(5.55\cdot10^{-6}\). The five exact old-to-new phase and abscissa inequalities used in the chain each exceed .00033. The [exact runner](../code/atg-r157-three-sweep-guard-collision-q36-q54.mjs) (`node code/atg-r157-three-sweep-guard-collision-q36-q54.mjs`) checks those inequalities, the actual outer guard, and the margin, using the same closed reference dependencies as the longer variant. The six-sweep proof gives a larger separation at a later point but is not logically needed for a contradiction.

This only constrains extensions retaining both specified physical ends in the given specular geometry. Changing the central main routes, changing even the named outer halfplane, or taking another folded branch remains outside the theorem.

Proof and exact interval replay passed independent review. This does not obstruct independent retuning or a general hyperbolic spectral realization.
