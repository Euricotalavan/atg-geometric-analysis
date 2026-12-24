# Actual nonunit genus-two root clusters allow at most one extra mouth under integral homology

Use the fixed genuine genus-two cluster parent of the [actual multi-mouth theorem](poincare-r03-actual-multi-mouth-nonunit-solid-torus-clusters-over-a-simple-center-have-finite-genus-two-filling-types.md), with \(r\) old cuffs, \(s\) actual solid-torus clusters and true absolute windings \(m_\ell\ge2\). Only the actual \(P=R\cup_{E_i}\bigcup_\ell U_\ell\) assembly, the two genuine connected genus-two surfaces \(F,F_E\), and the nonparallel old cuff hypothesis are needed here; the simple-center hypothesis can be dropped. If an actual handlebody cap is an integral homology sphere, \(H_1(R;\mathbb Z)\) is free of rank two and for every prime \(p\)
\[
                  (r-s)+\#\{\ell:p\mid m_\ell\}\le 2 .
\]
In particular there is **at most one extra mouth**, counting every attaching annulus beyond one on its actual cluster. If a repeated cluster exists, it has exactly two mouths, all other clusters are singletons, and the cluster windings are pairwise coprime. This last coprimality is not asserted when every cluster is a singleton.

## 1. True annular graph homology over an arbitrary complementary block

Let \(a_i\in H_1(R;\mathbb Z)\) be the actual oriented \(E_i\)-core on the rejoined \(F_E\). If it is incident to \(U_{\ell(i)}\), give its true gluing sign \(\epsilon_i=\pm1\) relative to an oriented solid-torus generator \(t_{\ell(i)}\) chosen with winding magnitude \(m_{\ell(i)}\). Use the actual triangular or annular product collars for Mayer–Vietoris in this supplied graph of spaces. There is one graph vertex for \(R\), one for each real \(U_\ell\), and one edge for each actual \(E_i\). The number of \(E\)'s and \(J\)'s in each true cluster is the same, by their alternating annular sectors. Thus there is an exact sequence
\[
0\longrightarrow
 \frac{H_1(R;\mathbb Z)\oplus\bigoplus_\ell \mathbb Zt_\ell}
      {\langle a_i-\epsilon_i m_{\ell(i)}t_{\ell(i)}\rangle_i}
 \longrightarrow H_1(P;\mathbb Z)
 \longrightarrow\mathbb Z^{\,r-s}\longrightarrow0 .
\]
The last term is the kernel of the actual connected incidence matrix, not a choice of arbitrary core phases. This is the same actual graph calculation as the [handlebody binding-lattice theorem](poincare-r03-an-actual-solid-torus-binding-graph-has-an-exact-integral-homology-sphere-cap-test.md), without assuming \(R\) a handlebody.

If an actual cap gives an integral homology sphere, its boundary Mayer–Vietoris isomorphism forces \(H_1(P)=\mathbb Z^2\). The connected oriented \(R\) with sole genus-two boundary has \(\chi(R)=-1\) by doubling, so \(b_1(R)=2+b_2(R)\ge2\). With the last displayed exact sequence, the rank of \(H_1(P)\) is \(b_1(R)+r-\operatorname{rank}\mathcal R\), where \(\mathcal R\) is the true \(r\)-row relation map. Necessarily \(b_1(R)=2\) and the row map has full rational rank \(r\). Its projection to the free part of the target is therefore injective on the entire free row domain. In particular no nonzero integral combination of these rows lies purely in the old torsion of \(H_1(R)\); that torsion injects into the displayed quotient and hence \(H_1(P)\). It must vanish. The full relation lattice is now primitive in the free target because the quotient is torsion-free.

Therefore its \(r\) rows remain independent modulo every prime. Modulo \(p\), the \(R\)-coordinates provide at most two dimensions, and a torus coordinate is usable only if \(p\nmid m_\ell\). This gives the claimed inequality. Choosing any prime divisor of a nonunit winding yields \(r-s\le1\) (with no cluster the assertion is empty); if \(r-s=1\), a common prime of two windings would violate the same inequality.

## 2. The exact necessary three-rim sign restriction

Suppose there are three old collars and one pair of them belongs to the same cluster. Then there is one true two-mouth cluster of winding \(m\) and one singleton of winding \(m'\), coprime as above. Label the corresponding genuine frontier-annulus cores in \(R\) as \(a_1,a_2\) for the pair and \(a_3\) for the singleton, also writing \(e_i\subset F_E\) for their actual rims. The two repeated rows at a prime \(p\mid m\) force \(a_1,a_2\) independent modulo \(p\), because both of their torus pivots vanish. The singleton at a prime \(p'\mid m'\) forces \(a_3\ne0\bmod p'\). In particular none of the three \(e_i\) is separating in the actual \(F_E\), since a separating old cuff is null in \(H_1(F_E)\) and hence in \(H_1(R)\). The \(e_i\) are pairwise nonparallel: cutting them on \(F_E\) gives the old negative-Euler-characteristic \(S\)-pages with collars, with no annulus between distinct curves. Cutting \(F_E\) on \(e_1,e_2\) now gives a real four-holed sphere; the remaining essential \(e_3\) is nonseparating in \(F_E\), so its partition has one rim of each other cuff on each side. Its true pants relation gives
\[
                         a_3=\sigma_1a_1+\sigma_2a_2,\qquad \sigma_i=\pm1 .
\]
The signs here come from that actual oriented genus-two level, independently of the signs \(\epsilon_1,\epsilon_2\) of the two finite-index binding rows.

At \(p'\mid m'\) the repeated binding has its available torus pivot, and cancelling it gives the real difference row \(d=\epsilon_2a_1-\epsilon_1a_2\). Independence of all three reduced rows requires \(d,a_3\) independent in \(H_1(R;\mathbb F_{p'})\). The actual determinant is
\[
                \det(d,a_3)=(\epsilon_2\sigma_2+\epsilon_1\sigma_1)\det(a_1,a_2).
\]
Consequently \(m'\) is odd, the multiplier is \(\pm2\) rather than zero (equivalently \(\epsilon_1\sigma_1=\epsilon_2\sigma_2\)), and \(\det(a_1,a_2)\) is prime to \(mm'\). These are necessary actual homology checks only. None says that primitive lattice rows suffice for a simply connected cap, or forces a cluster or a particular gluing in an arbitrary genus-two boundary block.
