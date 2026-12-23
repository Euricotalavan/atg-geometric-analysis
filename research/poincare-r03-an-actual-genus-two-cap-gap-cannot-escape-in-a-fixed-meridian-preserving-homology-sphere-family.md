# An actual genus-two cap gap cannot escape in a fixed meridian-preserving homology-sphere family

Fix an actual genus-two handlebody \(A\), a genuine nonseparating meridian rim \(a\), and a second true marked bank \(B\) giving an integral homology sphere. Let \(K_a\) be the actual twice-spotted cut level, \(\bar K_a\) its true torus cap, and \(\delta\) the meridian of the actual solid torus cut from \(A\). Fix either one actual meridional pants vertex \(Q\) for \(B\) or one actual \(B\)-meridian \(b\) whose actual cut pieces supply an essential cap-probe slope \(\lambda\). The pants case always supplies probes by [the actual sharp cap-probe theorem](poincare-r03-the-actual-genus-two-cap-probe-gives-the-sharp-joint-missed-domain-scale.md); an opposite filling pair \(a,b\) supplies them by [the genuine original-rim probe theorem](poincare-r03-the-genuine-first-step-of-a-genus-two-closest-disk-geodesic-controls-its-cap-probe.md).

Vary the opposite marking by arbitrary level homeomorphisms \(f\) preserving the class of the same \(a\), and require only that the actual \(A\cup_\Sigma B_f\) be an integral homology sphere, where the new bank \(B_f\) has marking transported by \(f\). Let \(\lambda_f\) be the probe transported from the specified original physical pieces by \(f\). There is a genuine marked slope \(\xi\) in \(\bar K_a\), depending on this initial \(A,a,B\) but not on \(f\), with
\[
             \left| d_{\mathcal C(\bar K_a)}(\delta,\lambda_f)
                        -d_{\mathcal C(\bar K_a)}(\xi,\lambda)\right|\le1.
\]
In particular the cap gap cannot diverge on this fixed family. It is the initial marked mismatch on the right that can vary with the starting splitting or probe. No universal genus bound, group recognition, or claim about arbitrary changing charts is asserted.

## 1. The opposite primitive line caps to a true Farey neighbor in every integral homology sphere marking

Use the actual integral meridian Lagrangians \(L_A,L_B\subset H_1(\Sigma;\mathbb Z)\) and the oriented intersection pairing. Choose the real \(A\)-basis \([a],[s]\) from a genuine complete disk system containing \(a\); the cap of \(s\) is \(\delta\). The actual integral homology sphere Mayer–Vietoris sequence gives \(L_A\oplus L_B=H_1(\Sigma;\mathbb Z)\), so their cross pairing is unimodular. In particular the row \(v\mapsto [a]\cdot v\) on \(L_B\) is primitive. Complete one element \(u\) with \([a]\cdot u=1\) by a generator \(v\) of the primitive kernel of this row. The cross matrix in bases \(([a],[s])\) and \((u,v)\) has the form
\[
                            \begin{pmatrix}1&0\\ *&[s]\cdot v\end{pmatrix};
              \qquad [s]\cdot v=\pm1.
\]

The real cut-and-cap map is
\[
                         a^\perp/\mathbb Z[a]\ \cong\ H_1(\bar K_a;\mathbb Z).
\]
Indeed including the surface cut on the true \(a\)-annulus gives image \(a^\perp\) in \(H_1(\Sigma)\): in the basis given by the actual cut-level cycles and one transverse old handle arc closed through the annulus, only that transverse class has nonzero pairing with \([a]\). The two spot circles are the two signs of \([a]\) and are killed by the actual disk caps. Intersection on this quotient is the genuine oriented torus pairing, by using representatives off the old annulus before capping. Therefore \(v\) caps to an integral class pairing by \(\pm1\) with the genuine \(\delta\); it is nonzero and primitive, hence is a true slope \(\xi\) incident to \(\delta\) by one actual Farey edge. The sign choice of \(v\) does not affect the slope.

## 2. Transport the actual probe, not a separately marked cap graph

Represent \(f\) by a level map preserving a collar of the given \(a\) up to possibly exchanging its sides. Cutting gives the same two actual spot rims (permuted if appropriate). Extending over these two real cap disks induces a homeomorphism \(\bar f\) of the true capped torus, with homology action on exactly the quotient above. No assertion is needed that \(f\) extends across the original \(A\), and orientation reversal still induces a Farey graph isometry on slopes. Since \(f_*\) carries \(L_B\) to the actual \(L_{B_f}\) and preserves \(a^\perp\), it takes the primitive kernel line to the primitive kernel line in the new marking. Thus its capped slope is \(\xi_f=\bar f(\xi)\), and the same actual Mayer–Vietoris calculation, using that this output is an integral homology sphere, gives \(d_{\mathcal C(\bar K_a)}(\delta,\xi_f)=1\).

Apply the level map to the original physical minimal cut pieces. It preserves minimality relative to \(a\) and gives genuine transported whole cuffs, same-spot returns, or bridge differences, with their end disks carried as stated. Actual closing chords may be transported in those disks. Hence the transported essential probe is precisely \(\lambda_f=\bar f(\lambda)\), including for a two-bridge difference. It follows that \(d(\xi_f,\lambda_f)=d(\xi,\lambda)\) in this real Farey graph, and the comparison with \(\delta\) is the triangle inequality. A different actual probe of the very same \(f(Q)\) may change the cap gap by at most two, by the original chord comparison; likewise, if \(a,b\) fill, any different true opposite completion containing \(f(b)\) has the same transported probe available and can change the gap by at most two. This statement does not apply to a motion changing the target pants without preserving \(a\) as a level-map input, such as the [fixed standard-sphere countercontrol](poincare-r03-one-fixed-standard-sphere-has-actual-opposite-targets-of-unbounded-genus-two-cap-gap.md), and does not claim an optimized joint bound when the initial marked mismatch is allowed to vary.
