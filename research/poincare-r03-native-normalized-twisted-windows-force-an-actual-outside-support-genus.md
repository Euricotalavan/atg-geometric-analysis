# Normalized twisted windows force actual outside free-factor support genus

Take an actual strongly irreducible genus-\(g\ge2\) Heegaard splitting with a true twisted interval-bundle window on the \(B\) side, over \(N_{n,k+f}\) with \(f\ge1\). The actual \(k\) bound sides are full collars of distinct disks of one actual complete \(A\)-system. Suppose its \(f\) remaining genuine vertical frontier annuli in \(B\) are incompressible and non-boundary-parallel in the whole \(B\). In particular this applies to the normalized windows of [R429, §3](R429-characteristic-power-windows-of-a-fixed-scar-carrier.md), or to any actual window with the same normalized frontier property, without assuming the original spotted side is a solid torus.

Cap precisely those \(k\) bound sides, obtaining the actual \(U\) of genus \(n-1\) with \(2f\) frontier rims on the boundary of the connected \(A\)-handlebody cut on those \(k\) genuine disks. Let \(s\) be the least rank of a free factor in that handlebody's group carrying the actual image of \(\pi_1(U)\), up to conjugation. Then
\[
                                 s\ge n+f-1 .
\]
If \(s=n+f-1\), after a genuine support disk cut, all components complementary to \(U\) in the actual capped genus-\(s\) boundary are annuli. They pair its actual frontier rims in that capped surface. The pairing is not identified with the \(B\)-frontier pairing, and any further real scar spots in those annuli are not declared absent.

## 1. No frontier rim dies in the actual outside group

Take an actual incompressible non-boundary-parallel frontier annulus \(D_B\) of the given window. Each rim is nontrivial in \(B\), hence essential in the original \(\Sigma\). If its original \(A\)-image were trivial, Dehn's lemma would make that very rim the rim of an actual \(A\)-meridian. By [Valdez–Sánchez, Lemma 3.2, printed p. 2159](https://msp.org/agt/2019/19-5/agt-v19-n5-p01-s.pdf#page=9), a genus-\(g\ge2\) handlebody with such an actual incompressible non-boundary-parallel annulus has a genuine meridian disjoint from the entire annulus. The resulting actual \(B\)-meridian is disjoint from the specified \(A\)-rim, contradicting strong irreducibility. The same proof applies independently to both rims of every frontier side. This is the nontriviality guard used in R429 before taking its spotted-solid-torus specialization; the argument itself uses no residual genus or winding.

Cut \(A\) on the \(k\) actual bound disks, filling the \(2k\) genuine rim spots in the horizontal lid by their actual disk faces. Any other formerly selected scars may be restored before this step, outside the prescribed lid. This leaves the actual connected handlebody of genus \(g-k\) with the actual capped \(U\) in its boundary. Its inclusion as a subgroup of the original \(A\)-group is a free-factor inclusion by reattaching those very handles. The capped surface has no new frontier rims; the original nontrivial \(A\)-images of all \(2f\) old rims persist under every reading below.

## 2. The genuine support cut and complementary Euler count

Apply the [actual free-factor support theorem R403, §§1–2](R403-actual-support-free-factor-rank-and-primitive-power-annular-face.md) to the prescribed embedded \(U\). It gives \(g-k-s\) genuine meridians disjoint from the full \(U\), with connected cut complement, not merely a basis change on its image. After cutting on those actual disks, their new disk faces cap the old cut rims and the resulting handlebody has genus \(s\). The actual \(U\) survives unchanged as an embedded subsurface of this capped boundary \(\Sigma_s\), since every disk rim misses it. Every one of its boundary circles remains essential in \(\Sigma_s\): if it were null there, it would die in the cut handlebody and hence in the original \(A\), contrary to §1.

Every component \(V_j\) of the closure of \(\Sigma_s\setminus U\) therefore has at least one rim and is not a disk. It is orientable; write \(b_j\ge1\) for its number of rims and \(h_j\ge0\) for its genus, with \(\sum b_j=2f\). Add Euler characteristics along the actual rim circles to obtain
\[
 s-(n-1)=\sum_j(h_j+b_j-1).
\]
For each non-disk component \(h_j+b_j-1\ge b_j/2\). Indeed it holds for \(b_j\ge2\) and when \(b_j=1\) the genus is at least one. Equality in an individual inequality occurs only for an annulus. Therefore the sum is at least \(f\), with equality precisely when the true complementary components are all annuli. This establishes the asserted lower bound and the exact geometric equality case. In particular, a normalized negative-Euler-characteristic window with \(k=0\) already has \(s\ge2\), since \(n+f>2\); this last statement uses no simple-connectivity premise. No geometric primitivity or genus change follows from this rank bound alone.
