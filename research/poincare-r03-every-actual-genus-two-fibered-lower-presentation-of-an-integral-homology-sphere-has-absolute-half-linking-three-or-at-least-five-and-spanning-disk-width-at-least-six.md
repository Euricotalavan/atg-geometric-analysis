# Every actual genus-two fibered lower presentation of an integral homology sphere has absolute half-linking three or at least five and spanning-disk width at least six

**R659 — concrete physical width consequence of the actual hyperelliptic fiber obstruction plus the classical marked linking theorem.** Let \(p:Q\to S^3\) be an actual connected simple transitive threefold presentation of an oriented integral homology sphere \(Q\), with literal ramified and singleton elevations \(R,J\) oriented longitudinal degree one over the actual lower knot \(K\). Assume this lower knot is fibered of actual genus two. There is no assumption on simple connectivity of \(Q\), or the existence of a genuine ramified spanning disk, in the following first conclusion:
\[
 \boxed{\quad
     |\operatorname{lk}_Q(R,J)| \in
             \{6\}\ \cup\ \{\,2(s^2-4): s\ge3\text{ odd}\,\}.
       \quad}
\tag{1}
\]
In particular its actual magnitude is six or at least ten. If \(R\) does bound an actual embedded disk, every genuine transverse spanning disk of \(R\) has at least six singleton contacts. If such a disk has at most eight contacts, the signed linking magnitude is exactly six, and the actual induced genus-four R-fiber-removed exterior of @00:02:37.100017Z has precise Alexander factor
\[
                  \Delta_{\mathrm{fib}}(t)
                             =\Delta_K(t)(t^4+t^2+1).
\tag{2}
\]
In particular a genuine width-four or width-two ramified spanning disk cannot coexist with a genuine genus-two fibered lower knot under these exact supplied conditions.

These are necessary absolute linking and physical disk-width constraints of the actual given covering; they do not assert occurrence of every value in (1), existence of an actual fibered genus-two lower normalization preserving the ramified unknot, or arbitrary-source recognition.

## Proof

The classical marked linking theorem of S. E. Cappell and J. L. Shaneson, [*Linking numbers in branched covers*, Theorem I, printed p.167, in *Four-Manifold Theory*, Contemporary Mathematics **35**](https://www.maths.gla.ac.uk/~mpowell/1982_Gordon%20C.%20Kirby%20R.%20%28eds%29%20-%20Four-Manifold%20Theory%20-%200821850334.pdf#page=170), applies to the actual irregular \(p\)-fold dihedral covering of \(S^3\) along an actual knot with \(\mathbb F_2\)-homology sphere source. The theorem says that the actual linking \(v_{i,0}\) of each ramified elevation with the actual singleton elevation satisfies \(v_{i,0}\equiv2\bmod4\). The text and its definitions on printed pp.166–168 have been checked directly; they orient the elevations consistently over the lower oriented knot. At \(p=3\) the actual transitive simple monodromy here is \(S_3=D_3\), the actual two elevation components are precisely their \(\alpha_1,\alpha_0\), and the supplied integral homology sphere is a mod-two homology sphere. Therefore on these literal elevation marks
\[
                     \ell:=\operatorname{lk}_Q(R,J)\equiv2\pmod4,
               \qquad m=\ell/2\equiv1\pmod2.
\tag{3}
\]
No condition that \(R\) is a particular unknot is needed for this primary theorem. This also excludes \(m=0\), which was intentionally left open in the more general purely fibered all-slope analysis rather than assumed away.

By the genuine hyperelliptic closed-return theorem @00:08:55.108866Z, the actual lower genus-two fiber return automatically meets the supplied closed hyperelliptic symmetry condition. Its actual upper filled fiber has a primitive invariant rank-two lattice, with actual integral determinant-one monodromy of trace \(s\in\mathbb Z\), which satisfies
\[
                  P(x)=x^2+(2-s^2)x+1,\quad
                       |m|=|P(1)|=|4-s^2|.
\tag{4}
\]
The derivation is from the actual degree-three closed fiber cover, its genuine corrected lift of the lower involution, and the actual integral homology return on the resulting eigensublattice; in particular the integer \(s\) is not chosen arbitrarily after \(m\). By (3), the right magnitude \(|4-s^2|\) is odd, forcing \(s\) odd. Its only odd possibilities with \(|s|<3\) are \(s=\pm1\), yielding \(|m|=3\). For odd \(|s|\ge3\), the magnitude is \(s^2-4\ge5\). Multiplying by two yields exactly the necessary roster (1). In this latter case \(|m|\equiv5\bmod8\), since every odd integer square is \(1\bmod8\). The first case is exactly three.

For any actual embedded oriented spanning disk \(\Delta\) of \(R\), orient its boundary by the given \(R\) orientation. After genuine transverse preparation with the literal \(J\), its finite intersection points have signs \(\pm1\), with actual sum \(\ell\) by the linking number definition in the original oriented integral homology sphere. Thus \(|\Delta\cap J|\ge|\ell|\ge6\). If \(|\Delta\cap J|\le8\), the alternative magnitude at least ten is impossible; hence \(|s|=1\), and (4) gives \(P(x)=x^2+x+1\). The genuine all-slope R-fiber-filling result @00:02:37.100017Z gives its integral monic Alexander order \(\Delta_K(t)P(t^2)\), establishing (2). No assertion of same-source surgery is appropriate here: in this small-width row \(|m|=3\), and that actual intermediate R-filling source has first homology of order three, not the original integral homology sphere, by the exact homology calculation at @00:02:37.100017Z.

**Dependencies.** Primary Cappell–Shaneson Theorem I, printed167 (above); actual hyperelliptic closed-fiber and square-shift half-linking theorem @00:08:55.108866Z, `poincare-r03-an-actual-hyperelliptic-closed-fiber-return-splits-the-threefold-anti-deck-alexander-factor-and-forces-a-genus-two-square-shift-half-linking-obstruction.md`; genuine all-slope fiber filling and exact integral Alexander/H1 calculation @00:02:37.100017Z. The resulting absolute linking roster, physical disk-width veto and low-width characteristic factor are above. \(\square\)
