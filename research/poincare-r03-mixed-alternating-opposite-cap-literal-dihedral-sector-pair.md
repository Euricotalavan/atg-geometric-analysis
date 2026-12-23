# The literal opposite cap sector pair in the mixed alternating chart

Use the genuine noncyclic \(B\)-cap of the [marked mixed-alternating recut](poincare-r03-mixed-alternating-opposite-two-two-marked-genus-three-recut.md), §§1–3. Its real \(E\)-cut solid torus \(U\), old two physical spots, reference \(p_0\) (the path called \(p\) there), and real torus basis \(x=q_0p_0^{-1},y=r_+\) are fixed to that chart. Write \(P,Q_0\) for their two actual \(U\)-windings and let \(p=|P|,\ q=|Q_0|\). The actual cap sector generators are \(\gamma\) for the coherent bank and \(\eta\) for the opposite-signed bank, as registered in the [forced mixed chart](poincare-r03-noncyclic-planar-opposite-two-two-forced-mixed-alternating.md), §1. Then \(p\ge3\) is odd, \(q\ge1\), and their literal generating pair has presentation
\[
 \pi_1(N_B)=
 \langle \gamma,\eta\mid \gamma^{2p}=1,\ \eta^{2q}=\gamma^p,\
                      \eta\gamma\eta^{-1}=\gamma^{-1}\rangle .
\]
In particular their orders are exactly \(2p,4q\), and the group has order \(4pq\). Reversing an individual orientation of these generators, or the common basing, does not change the presentation. No original filling identification is made.

## 1. A real sector comparison on the cut torus

The actual true cap contains the genuine first cut-\(Q\) disk whose boundary word is \(p_0r_-p_0^{-1}r_+\) in the recut. In particular the two long sides of the same \(p_0\) strip are incident to this **same** real disk. Take one transverse proper arc across that strip away from the two actual spot disks. Its two endpoints extend to the two actual original \(Q\) cuff intervals on the opposite banks of this strip. Close them by a simple comparison arc in the interior of that same genuinely cut \(Q\)-disk. The resulting simple loop on \(\partial U\) lies off both old spots, crosses the \(p_0\) strip core once, and misses the other three strip cores. Hence it has algebraic intersection \(\pm1\) with \(x=q_0p_0^{-1}\) and zero with \(y=r_+\). Since \(x,y\) form the marked integral torus basis, the true class is \(\pm[y]\).

This loop represents the actual coherent-bank sector generator in the \(B\) cap, up to orientation and conjugacy: the transverse strip arc is the spanning arc across the **same true coherent bank annulus**. In its actual meridian sector \(D^2\times I\) it is homotopic to the real interval core after adding radial paths in the two true end disks. The closing comparison arc just chosen is in the original \(Q\) (away from the cut and its collars). In the capped \(Q\)-sphere it is a path between the same two true sector ends, with the short radial comparisons; it is homotopic rel endpoints to the designated closing-ball path because that actual sphere is simply connected. Thus the original marked class \(\gamma\) is conjugate to \(v^{\pm Q_0}\), where \(v\) is the actual core of \(U\). There is no arbitrary interchange of bank names or generator re-marking.

## 2. The finite group with its marked generators

The exact actual attaching words from the recut give
\[
  G=\langle v,t\mid t^2=v^{-P},\quad t^{-1}v^{Q_0}t=v^{-Q_0}\rangle .
\]
The winding pair \((P,Q_0)\) is primitive. Also \(q\ne0\), since actual cap homology has order \(4q\). Cyclicity of that even-order homology forces \(P\) odd: its two actual relation rows in the \(v,t\) generators are \((P,2),(2Q_0,0)\), and if \(P\) were even neither row survives modulo two. In particular \(P\ne0\).

Conjugation by \(t\) fixes \(v^{P}=t^{-2}\) and inverts \(v^{Q_0}\). Applying both to \(v^{P Q_0}\) gives \(v^{2P Q_0}=1\). Bézout for \((P,Q_0)\) also shows that \(t\) normalizes \(\langle v\rangle\) (the same argument applies to \(t^{-1}\)). Thus with \(n=2pq\), the normal form \(v^it^e\), \(0\le i<n,\ e=0,1\), bounds the order by \(2n\).

That bound is exact. Choose the unit \(A\) modulo \(n\) with \(A=1\bmod 2q\) and \(A=-1\bmod 2p\), by the compatible Chinese remainder congruences. It has \(A^2=1\bmod n\) and \(AP=P\bmod n\). On the set \((\mathbb Z/n)\times\{0,1\}\) define
\[
 (i,e)(j,f)=\big(i+A^e j-P\lfloor(e+f)/2\rfloor,\ e+f\bmod2\big).
\]
This is a group: the carry is associative, \(A^2=1\) handles the mod-two exponent, and the carry coefficient \(-P\) is fixed by \(A\); the evident identity is \((0,0)\) and the formula gives inverses. The elements \((1,0),(0,1)\) satisfy both displayed actual relations and generate this group of order \(2n\), so it realizes the bound. In particular \(v\) has exact order \(2pq\) and \(\gamma\) has exact order \(2p\) by §1. If \(p=1\), the inversion of \(v^{Q_0}\) is trivial, so the two Bézout generators show that \(t\) centralizes \(v\). Cyclicity of the abelianization would make \(G\) cyclic, contrary to the hypothesis. Thus \(p\ge3\).

The actual mod-two calculation for the sector cuts makes \(\eta\) the outside element of the unique index-two subgroup \(\langle v\rangle\). In the integral sector relation rows \((\pm2,0),(p',q')\), the oddness of \(p'\) shows that the class of \(\eta\) alone generates the genuine cyclic homology \(C_{4q}\). In the actual cap group any outside element \(v^\ell t\) squares to \(v^{(1+A)\ell-P}\in\langle v^P\rangle\), since \(1+A\) is a multiple of \(2p\). The latter subgroup has order \(2q\). Thus the order of \(\eta\) divides \(4q\), and its integral homology image proves equality. It inverts \(\gamma\), since all outside elements invert \(v^{Q_0}\), whereas the cyclic index-two subgroup centralizes it. Its half-power \(\eta^{2q}\) is the unique involution of the true \(\langle v\rangle\) and equals \(\gamma^p\). These literal generators already generate \(G\) via their genuine sector cap. Conversely the stated presentation has at most \(4pq\) elements by pushing \(\eta\)'s to the right and using \(\eta^{2q}=\gamma^p\). This proves precisely the announced marked presentation. In particular killing the actual \(\eta^2\) gives the actual odd dihedral quotient of order \(2p\), with the coherent sector a generator of its rotations and the opposite sector a reflection. This last quotient alone supplies no general filling obstruction.
