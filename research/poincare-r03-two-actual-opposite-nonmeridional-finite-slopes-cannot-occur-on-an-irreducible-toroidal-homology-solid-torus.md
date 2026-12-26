# Two actual opposite nonmeridional finite slopes cannot occur on an irreducible toroidal homology solid torus

**R572 — genuine finite-group, not merely finite-cyclic, toroidal slope veto.** Let \(X\) be an actual compact connected orientable irreducible \(3\)-manifold with one torus boundary, \(H_1(X;\mathbb Z)=\mathbb Z\), with a genuine primitive boundary basis \(\mu,\lambda\) whose absolute homological degrees are one and zero respectively. Suppose that \(X\) contains an actual incompressible non-boundary-parallel embedded torus. Then, for any primitive pair \((p,q)\) with \(pq\ne0\), the two genuine fillings
\[
                   X(p\mu+q\lambda),\qquad X(-p\mu+q\lambda)
\]
cannot both have finite fundamental group. In particular for any actual amphicheiral knot in an oriented integral homology sphere with irreducible toroidal exterior, every nonmeridional filling has infinite group. The actual orientation-reversing pair acts on the two true peripheral axes with opposite signs, as in [the actual amphicheiral cyclic veto, §1](poincare-r03-an-actual-irreducible-amphicheiral-homology-sphere-knot-exterior-has-no-finite-cyclic-nonmeridional-cap-unless-it-is-the-standard-unknot.md); \(p=0\) already gives infinite first homology. No \(\mathrm{SU}(2)\) or Floer hypothesis and no actual symmetry of a selected interior torus or of a cable piece is required for this two-slope theorem.

## 1. Both finite caps compress the very same actual torus

The Euler characteristic of \(X\) is half that of its boundary by the double and closed orientable Poincaré duality, hence is zero. Since it is connected, has nonempty boundary and first Betti number one, its second Betti number is zero. Every closed orientable embedded two-sided torus therefore separates \(X\): if it did not, a genuine transverse loop with signed intersection one would contradict its vanishing rational \(H_2\) class. Choose the supplied essential torus \(T\) and cut it into the actual two pieces \(C,E\), with \(\partial C=\partial X\sqcup T\), \(\partial E=T\). Each side is irreducible and its copy of \(T\) injects: a genuine sphere in either side bounds a ball in \(X\), which cannot contain the genuine incompressible \(T\) (its group would then map trivially into \(X\)) and therefore lies in that side. Boundary injectivity follows from the actual injection in \(X\).

Set \(s_\pm=\pm p\mu+q\lambda\). If one actual filled \(X(s_\pm)=C(s_\pm)\cup_T E\) has finite group, the infinite group \(\pi_1T=\mathbb Z^2\) cannot inject into it. If both boundary maps into the two pieces were injective, amalgam normal form would give that injection. The side \(E\) is unchanged and its boundary map is injective, so the true boundary \(T\) of \(C(s_\pm)\) has a noninjective fundamental-group map. By the Loop Theorem it compresses in this actual \(C(s_\pm)\). This is true for each finite recipient, without requiring that either recipient be irreducible.

Assume now both finite. Their actual boundary distance is \(2|pq|\ge2\). Apply [Culler–Gordon–Luecke–Shalen, Theorem 2.4.4, printed p. 276 / physical p. 41](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=41) to the actual compact irreducible \(C\), with its true two boundary tori. It says that a torus boundary compressing after two fillings of the other torus forces distance at most one, a cable space, or the product \(T^2\times I\). The product alternative would make the supplied torus boundary-parallel in the real \(X\), contrary to the hypothesis; the distance alternative is impossible. Thus \(C\) is an actual cable space, Seifert fibred over an annulus with exactly one cone point of order \(w\ge2\). This conclusion uses the same torus for the two caps, not an isotopy matching chosen compressing tori.

## 2. A true cable-fibre axis contradicts the original homology marking

Let \(h=a\mu+b\lambda\) be the primitive slope of the genuine regular fibre of the just obtained cable space on the original boundary torus. There is a genuine properly embedded annulus consisting of fibres over a spanning base arc, joining that regular fibre to the other torus \(T\). The [actual annulus-distance theorem, CGLS Theorem 2.4.3(b), printed pp. 275–276 / physical pp. 40–41](https://marc-culler.info/static/home/papers/CyclicSurgery.pdf#page=40) states that the opposite boundary stays incompressible if the filling distance from this annulus rim exceeds one, except for the product. The true \(C\) is not a product. Accordingly
\[
                  \Delta(s_+,h)\le1,\qquad \Delta(s_-,h)\le1 .
\]
Neither distance can be zero, because then the other equals \(\Delta(s_+,s_-)=2|pq|\ge2\). Both must equal one. In genuine marked coordinates this is
\[
                       |pb-qa|=|-pb-qa|=1 .
\]
Subtracting their squares gives \(4(p b)(q a)=0\). Since \(pq\ne0\), \(ab=0\); the actual primitive \(h\) is therefore either \(\pm\mu\) or \(\pm\lambda\).

This is impossible by the genuine fibre-fill computation, which we detail without any closed manifold recognition. Remove the exceptional fibre tube of \(C\); its actual remaining bundle over a pair of pants is the product with a section. Let \(x\) be the based section loop of the exceptional boundary and \(y\) the based section loop of the true remaining torus \(T\). Let the same actual regular fibre also be denoted \(h\) as a central group element. The true section and exceptional solid-torus attachment give the presentation
\[
          \pi_1 C=\langle x,y,h\mid [x,h]=[y,h]=1,\ x^w h^\beta=1\rangle ,
\]
where \(\gcd(w,\beta)=1\), and the actual other peripheral pair is \((y,h)\) in these section coordinates. This is the ordinary genuine Seifert tube calculation (compare [Seifert, original translated fundamental-group §10, physical pp. 42–44](https://www.math.csi.cuny.edu/abhijit/k3m/Seifert-FiberedSpaces-english.pdf#page=42)). There is no relation from the unused original boundary, whose section loop is determined by the two other loops and the chosen product section.

Filling that original boundary along the true fibre kills exactly \(h\), so \(\pi_1 C(h)=C_w*\mathbb Z_y\). Its remaining actual torus has section loop \(y\) and fibre trivial. Glue the actual unchanged other piece \(E\) on \(T\), using its real peripheral images \(y_E,h_E\) (the subscripts mean images of those section coordinates, not independent preferred marks in \(E\)). Van Kampen gives the group pushout, even though the new boundary map is no longer injective:
\[
 \begin{split}
 \pi_1 X(h)
 &=\bigl((C_w*\langle y\rangle)*\pi_1 E\bigr)/
                \langle\!\langle y=y_E,\ h_E=1\rangle\!\rangle\\
 &\cong C_w * \bigl(\pi_1 E/\langle\!\langle h_E\rangle\!\rangle\bigr).
 \end{split}
\]
The second line just eliminates the genuine free section generator \(y\). In particular \(H_1(X(h);\mathbb Z)\) has the nontrivial finite direct summand \(C_w\), as predicted also by the ordinary cable-fibre surgery calculation. But for \(h=\pm\mu\) the actual cap has \(H_1=0\), and for \(h=\pm\lambda\) it has \(H_1=\mathbb Z\), by the supplied homology marking and genuine solid-torus attachment. Neither allows this torsion summand. This proves the two-slope contradiction for every actual toroidal \(X\) in the stated class. It rules out finite groups of any type, not just cyclic ones, and does not use equivariant JSJ tori or any identification of a hypothetical simply connected closed source. \(\square\)
