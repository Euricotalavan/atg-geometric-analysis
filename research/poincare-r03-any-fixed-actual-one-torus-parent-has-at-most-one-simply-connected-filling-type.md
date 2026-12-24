# Any fixed actual one-torus parent has at most one simply connected filling type

R494, seat 1. The conclusion for arbitrary one-port parents is about the filled topology; only the explicitly described solid-torus prime can admit multiple simply connected slopes.

## 1. The Seifert port and its exact slope restriction

Let \(X\) have one torus boundary and be compact, connected, orientable, irreducible, boundary-incompressible and Seifert fibred. Fix an actual Seifert fibration and denote its regular fibre slope by \(f\). The base of an orientable Seifert manifold of this type is a surface with cone points, with no reflector edges. A slope \(f\) is realized by killing the regular fibre, so by [Scott, Lemma 3.2, printed p. 432](https://courses.mai.liu.se/GU/TA1022/Scott.pdf#page=32) the filled group in this case is the orbifold group of the original base with its boundary left in the orbifold presentation. For a connected base surface with one boundary circle, that orbifold group is
\[
                F_b * C_{m_1} *\cdots * C_{m_s};
\]
here \(F_b\) is the usual free group of the underlying compact surface with boundary, and the \(m_i\geq2\) are the actual exceptional multiplicities. This presentation comes from puncturing out the cone disks, taking the \(m_i\)-power relation on each additional peripheral generator, and solving the single boundary-product relation for the old boundary generator. It works for orientable and nonorientable base. The group is trivial only for a disk without cones, which would make \(X\) a solid torus, excluded by incompressibility. Thus the fibre slope itself never has simply connected filling here.

Any other slope \(\alpha\) extends the fixed fibration across a genuine model solid torus, whose core multiplicity is \(\Delta(\alpha,f)\). If the filling is simply connected, the elementary closed Seifert recognition in [Scott, Lemmas 3.1–3.2, printed pp. 431–432](https://courses.mai.liu.se/GU/TA1022/Scott.pdf#page=31) says its base is \(S^2\) with at most two cone points, and its total space is the standard \(S^3\): the inverse images of two disks carrying at most one cone point each are solid tori. The old base is therefore a disk. It has at least two cones, since a disk with zero or one cone is an actual model solid torus. It follows that it has exactly two old cone multiplicities \(m_1,m_2\geq2\), and that \(\Delta(\alpha,f)=1\) so the last filling creates no new cone point.

Existence of one simply connected filling identifies \(H_1(X;\mathbb Z)\cong\mathbb Z\), since \(X\) is the genuine exterior of that solid torus's core in an integral homology sphere. By the same orbifold quotient, 
\[
        H_1(X;\mathbb Z)/\langle[f]\rangle
                   \cong C_{m_1}\oplus C_{m_2}.
\]
Since this group is a quotient of an infinite cyclic group, \(m_1,m_2\) are coprime, in accord with the closed-orbifold condition \(S^2(m_1,m_2)\). Thus \([f]\) has absolute coefficient \(m_1m_2\geq4\) in this infinite cyclic group. Fix an oriented peripheral class \(s\) with algebraic intersection \(s\cdot f=1\). Every candidate slope of distance one has a unique orientation in this form \(s+kf\). Its filling can be an integral homology sphere only when the coefficient of \([s]+k[f]\) is \(+1\) or \(-1\). That arithmetic progression has step of absolute size at least four, so at most one such integer \(k\) exists. This proves uniqueness of the actual slope in the Seifert case, as well as standard recognition whenever it exists.

## 2. Arbitrary actual one-port parents

Let \(X\) now be any compact connected orientable 3-manifold with one torus boundary. Take its oriented prime decomposition relative to the true boundary collar, using [Hatcher, Theorem 1.5 and Proposition 1.4](https://pi.math.cornell.edu/~hatcher/3M/3Mfds.pdf#page=8). Precisely one factor \(P\) carries the boundary and all others \(Q_i\) are closed. Since any orientable reducible prime is the **closed** \(S^1\times S^2\), \(P\) is irreducible. Actual filling gives the same marked slope on this port of \(P\) and the genuine connected sum
\[
                  X(\alpha)=P(\alpha)\ \#\ \mathop{\#}_i Q_i.
\]
Simple connectivity requires every factor to have trivial fundamental group, by free product normal form. If the boundary torus of \(P\) compresses, the torus-plus-disk neighborhood and its complementary ball make \(P\) a solid torus. In that case all its simply connected fillings are the standard two-solid-torus \(S^3\), so all simply connected fillings of \(X\) have the same oriented topology \(\#_i Q_i\). The actual slopes on the solid-torus port can be multiple. If that boundary torus is incompressible, either §1 applies or the [cyclic-surgery plus adjacent instanton obstruction](poincare-r03-two-actual-adjacent-homology-sphere-fills-cannot-both-be-su2-cyclic.md) gives at most one simply connected slope on the non-Seifert \(P\).

This gives the one-port uniqueness of topological type for arbitrary \(X\), and the stronger uniqueness of slope unless its boundary-bearing prime is a solid torus. It makes no arbitrary identification of the closed \(Q_i\), nor of the sole possible simply connected closed fill in the non-Seifert case.
