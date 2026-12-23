# Repairing an actual fixed spot carrier requires exponentially many old meridian contacts

Use an actual genus-\(g\ge2\) handlebody, a genuine nonseparating meridian rim \(a\), and one fixed genuine spot bridge \(e\) for its two actual spots. Write \(R\) for the actual once-spotted carrier on the other side of \(e\), \(H\) for its genuine residual handlebody, and \(\bar R=\partial H\) for its actual cap. Fix a genuine surface pants target \(Q\), one \(q\in\pi_R(Q)\), and
\[
                      \delta=d_{\mathcal C(\bar R)}(\bar q,\mathcal D(H)).
\]
Suppose another genuine actual spot bridge \(E\) at the **same** \(a\) is used in a genuine \(A\)-meridional pants \(P\) containing \(a,E\), and \(d_R(P,Q)\le B\) on the **old, fixed** \(R\), in the diameter-of-union convention. If \(\delta-B>2\), then every genuine old residual meridian rim \(s\subset R\) satisfies
\[
                          i_\Sigma(E,s)\ \ge\ 2^{(\delta-B-4)/2}.
\]
This is a necessary condition on a supplied repair, not a claim of existence, a bound on a movable new carrier, or an optimized invariant across a whole splitting.

## 1. Recover real bridge contacts from the old cap distance

If \(E\) is isotopic to \(e\), the [actual fixed cap criterion, §1](poincare-r03-the-actual-once-spotted-residual-completion-cost-is-its-capped-disk-distance.md) gives \(d_R(P,Q)\ge\delta\), contrary to the assumptions. Every other bridge \(E\) for the same physical \(a\)-spots hits \(R\): otherwise it can be represented disjoint from \(a\) and off the interior of \(R\) simultaneously, hence on the actual pair-of-pants side of \(e\) in the cut level. Its only essential boundary class there that can enclose the two genuine spots is \(e\). Thus choose any point \(p\in\pi_R(E)\). It belongs to the actual \(\pi_R(P)\); in particular \(d_R(p,q)\le B\). By the old nonexpanding cap map,
\[
                   d_{\mathcal C(\bar R)}(\bar p,\bar s)
                         \ \ge\ \delta-B
\]
for every true residual disk rim \(s\), since \(\bar s\) is in the genuine \(\mathcal D(H)\).

Put \(E,s,\partial R\) in simultaneous minimal position, with \(s\) interior to \(R\). The chosen \(p\) arises from a true component of \(E\cap R\). When this is an arc, a closed surgery frontier runs along at most two parallel copies of that arc and parts of the actual boundary collar, which is disjoint from \(s\). When it is an interior closed curve no doubling is required. Consequently
\[
           i_{\bar R}(\bar p,\bar s)\ \le\ i_R(p,s)\ \le\ 2\,i_\Sigma(E,s).
\]
The first inequality uses these same representatives on the actual filled disk; new isotopies after capping can only lower the intersection. The contributing surgery point is essential after capping, as the actual spot is single.

For capped genus at least two, use [Hempel, Lemma 2.1, physical p. 8](https://arxiv.org/pdf/math/9712220#page=8): \(d(x,y)\le2+2\log_2 i(x,y)\) for positive intersection. For capped genus one the same conservative bound follows directly in the actual Farey convention. Send \(\bar s\) to \(1/0\) by an integral slope basis. Let the other slope be \(p_0/q_0\) with \(q_0>0\); then \(q_0=i(\bar p,\bar s)\). In a simple continued fraction \([a_0;a_1,\ldots,a_k]\), its convergents are Farey neighbours and the first integer is adjacent to \(1/0\), giving a path of length \(k+1\). The denominator recurrence \(q_j=a_jq_{j-1}+q_{j-2}\) with \(a_j\ge1\) for \(j\ge1\) and \(q_{0,\mathrm{conv}}=1\) gives \(q_j\ge2^{(j-1)/2}\) for \(j\ge1\), by \(q_j\ge2q_{j-2}\) for \(j\ge3\) and the two initial bounds. Thus \(k+1\le2+2\log_2 q_0\), also when \(k=0\). Here zero intersection is excluded by the strict cap distance (a coincident Farey slope has distance zero, and disjoint or equal curves in higher genus have distance at most one). Combining with the actual surgery count gives \(\delta-B\le4+2\log_2 i_\Sigma(E,s)\), as required.

In particular the [bounded-common-core bridge moves](poincare-r03-a-moving-actual-spot-bridge-preserves-coverage-outside-two-true-residual-carriers.md) that keep a given old \(s\) disjoint from the transported bridge cannot reduce a growing old \(R\) coefficient, even if their new whole \(R'\) coefficient is small. The condition concerns genuine contacts with old meridians, not with arbitrary curves on an abstract torus.
