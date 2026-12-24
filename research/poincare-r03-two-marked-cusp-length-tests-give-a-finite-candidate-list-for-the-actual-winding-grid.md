# Two marked cusp-length tests give a finite candidate list for the actual winding grid

Work with the one genuine two-parameter genus-three family of [the four-cusp winding-grid realization](poincare-r03-one-actual-four-cusp-hyperbolic-parent-carries-the-whole-fixed-zero-surgery-winding-grid.md) and its [actual row and column parents](poincare-r03-the-actual-fixed-zero-surgery-winding-grid-has-only-finitely-many-nonhyperbolic-originals.md). Choose genuine simultaneous embedded horocusps in the four-cusp parent and then in just the finitely many indicated two-cusp parents below. Those **marked geometric data** give an explicit two-stage finite candidate list for every grid member with finite original fundamental group, in particular for every simply connected original in this family. Outside the list the actual original group is infinite word-hyperbolic. This is a necessary filter, not a recognition statement for entries on the list. No cusp geometry has been numerically measured here; the list is an exact formula in supplied metric data, with a conservative finite version from certified length bounds.

## 1. The exact short integer interval on a marked cusp

On one named Euclidean horotorus let \(\mu,\ell\) be the actual seed meridian and level slope. In an oriented lattice they are a basis up to sign. For the fixed signed twist change put \(g=\epsilon\ell\), where \(\epsilon=\pm1\) is the actual sign at this port. A candidate slope at exponent \(k\) is represented by the lattice vector \(\mu+kg\). Put
\[
 a=\|g\|,\qquad s=-\frac{\langle\mu,g\rangle}{a^2},\qquad
 \rho=\frac{\operatorname{area}(T)}{a}>0 .
\]
The perpendicular component of \(\mu\) relative to \(g\) has norm \(\rho\), because they are a primitive lattice basis. Therefore
\[
 \|\mu+kg\|^2=\rho^2+a^2(k-s)^2 .
\]
Define the genuine short integer set \(I_T\) to be empty if \(\rho>6\) and otherwise
\[
 I_T=\mathbb Z\cap
 \left[s-\frac{\sqrt{36-\rho^2}}{a},\
       s+\frac{\sqrt{36-\rho^2}}{a}\right].
\]
This is exactly the set of exponent values whose actual slope has length at most six on the chosen torus; equality at either end is retained. Its cardinality is at most \(\lceil12/a\rceil\), since \(\rho>0\) makes its real diameter strictly less than \(12/a\). One may also use \(1+\lfloor36/\operatorname{area}(T)\rfloor\): the absolute determinant of \(\mu+kg,\mu+k'g\) is \(|k-k'|\) times the lattice area, and both vectors have norm at most six. These are unnormalized lengths in one actual chosen embedded horocusp system, not the normalized quantities used for shortest-core recognition.

## 2. Apply the short test in the actual parents, then in the true remaining parent

In the fixed four-cusp parent \(D\), take the union of the genuine short sets at its two first-page cusps and call it \(C\) (allowed first exponents \(m\)); let \(R\) be the corresponding second-page union (allowed \(n\)). For each \(n_0\in R\), the entire row with that second exponent has the previously constructed hyperbolic two-cusp parent \(D^{(1)}_{n_0}\). Fix simultaneous embedded horotori there and let \(C(n_0)\) be the union of the short sets of its two actual first-page restoration slopes. For each \(m_0\in C\), define \(R(m_0)\) from the genuinely hyperbolic column parent \(D^{(2)}_{m_0}\) in the same way, using its own simultaneous Euclidean metric data. These are the same literal slope lines, now read on the true partially filled manifolds; lengths are not transported from the four-cusp geometry. Such a row or column parent is hyperbolic even when the frozen slopes were short, by the independently verified old two-cuff drill theorem, not by assuming that a short partial filling preserves hyperbolicity.

The explicit candidate set is
\[
 \mathcal F =
 \bigcup_{n_0\in R}\bigl(C(n_0)\times\{n_0\}\bigr)
 \ \cup\
 \bigcup_{m_0\in C}\bigl(\{m_0\}\times R(m_0)\bigr).
\]
Indeed if all four genuine restoration lengths in the four-cusp parent are \(>6\), a small simultaneous shrink if needed preserves those strict inequalities, and [Lackenby, Theorem 3.1, physical PDF p. 12](https://arxiv.org/pdf/math/9808120#page=12) gives an infinite word-hyperbolic original group. Thus for a finite original at least one actual first-stage slope is short: either its row is in \(R\) or its column is in \(C\). For any such row or column the same theorem on the true two-cusp parent forces at least one remaining genuine slope of length \(\le6\); otherwise the identical closed original has infinite word-hyperbolic group. This proves the necessary set. In fact for any pair outside \(\mathcal F\), either the four-cusp test passes immediately or an indicated two-cusp test passes, proving infinitude there. If a pair belongs to both indicated strips, both corresponding short tests are necessary for finite group; one can optionally delete it from the candidate set when either test fails. No conclusion on group finiteness follows solely from one or more short slopes.

The set is finite with the direct upper bound \(\sum_{n_0\in R}|C(n_0)|+\sum_{m_0\in C}|R(m_0)|\), whose entries have the cusp-specific bounds of §1. To extract a guaranteed finite **outer** list from certified numerical measurements without deciding whether a length equals six, it suffices at each examined cusp to give rationals \(U\ge\|\mu\|\) and \(0<L\le\|\ell\|\) on one genuinely embedded horotorus in its chosen simultaneous system. Every short exponent then satisfies \(|k|\le (6+U)/L\), by the reverse triangle inequality; these intervals may replace \(I_T\) at either stage. The second-stage parents remain the same actual row and column constructions for all extra indices, so retaining uncertified borderline lengths cannot lose a genuine finite-group candidate. This does not assert that any supplied diagram has already been triangulated or that a complete list of its finite original fillings has been numerically computed.