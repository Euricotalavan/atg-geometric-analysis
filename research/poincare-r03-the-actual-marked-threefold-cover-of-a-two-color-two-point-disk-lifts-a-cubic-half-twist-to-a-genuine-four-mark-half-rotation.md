# The actual marked threefold cover of a two-color two-point disk lifts a cubic half-twist to a genuine four-mark half-rotation

**R648 — explicit boundary lifting, not fixed-link preservation.** Supply a genuine embedded disk \(D\) in the four-marked principal lower sphere of an actual simple threefold cover; \(D\) contains exactly two branch marks, and the actual two meridional transpositions based by paths in \(D\) are distinct. Its full actual inverse is then one disk, with precisely two actual ramified marked points and two actual singleton marked points. There is a genuine lower cubic half-twist of these two marks supported in \(D\), identity on its boundary, which has an actual lift fixing the entire boundary of the inverse disk. Relative to the four real upper marked points, this lift is conjugate by an actual disk parametrization to the half-rotation of an inner disk containing four collinear marks, turned off through its outer annulus. Both the real ramified pair and the singleton pair are exchanged. In particular, **after forgetting the singleton marks**, its true mapping class is the ordinary single half-twist of the two ramified marks. It is not an asserted half-twist supported only on ramified marks while fixing the singleton marks.

If \(D\) is the indicated real subdisk of the principal lower sphere, the lift extends as identity on the remaining actual upper sphere, so this is a genuine lifted boundary homeomorphism of the whole marked ordinary/branched sphere. No extension preserving either pair of proper interior tangle arcs, old spanning disk, or singleton width is asserted.

## 1. The explicit genuine disk model

The actual ordinary threefold disk complement with two differently colored marks is transitive; the occurrence of two distinct transpositions implies their product is a three-cycle around the boundary. Its genuine branched completion is therefore connected, has one boundary component, and Euler characteristic \(3-2=1\), hence is a disk by ordinary compact orientable surface classification. Its actual covering is characterized over the punctured disk by its ordered pair of distinct transpositions, up to a simultaneous relabeling of the sheets. All ordered pairs of distinct transpositions in \(S_3\) are simultaneously conjugate. Thus choose the lower actual disk parametrization sending its two genuine marks to \(-2,2\) in a large round disk, choose its genuine label access paths, and compare by ordinary covering classification to the explicit oriented complex branched model
\[
                            f(z)=z^3-3z .
\]
Indeed its only finite simple critical points are \(z=\pm1\), with critical values \(\mp2\), respectively. The singleton preimage of each such value is the other indicated simple point \(\mp2\) with the appropriate sign: \(f^{-1}(2)=\{-1,2\}\), \(f^{-1}(-2)=\{1,-2\}\), with the former \(-1\) and latter \(1\) double. For a sufficiently large round lower disk the actual boundary monodromy is a three-cycle, as \(f\) has degree three at infinity (or use the angular chart below); its two simple local transpositions are distinct. The actual ordinary covering equivalence therefore extends over the prescribed genuine branch centers by their respective degree-two and degree-one normal charts. This is an equivalence of the actual marked source disk and this genuine model, not an assumed equivalence of entire three-dimensional source balls.

For any real \(L>14\) the actual domain \(\widetilde D_L=f^{-1}(\{|w|\le L\})\) is a star-shaped disk about zero with one radial boundary value at each angle. Indeed \(|f(z)|\le14\) for \(|z|\le2\), and writing \(z=re^{i\vartheta}\) gives
\[
 |f(z)|^2=r^6+9r^2-6r^4\cos(2\vartheta),\qquad
 \frac{\partial |f|^2}{\partial r}
       =6r\bigl(r^4-4r^2\cos(2\vartheta)+3\bigr)>0
                             \quad (r>2).
\]
The last inequality follows from \(r^4-4r^2+3=(r^2-1)(r^2-3)>0\). The radial value varies smoothly by this strict derivative, and tends to infinity with \(r\). The domain is centrally symmetric, since \(f\) is odd. It contains the four actual model marked points \(-2,-1,1,2\), of which the middle two are ramified.

## 2. Exact half-cube and its actual lift

Choose \(14<L_0<L_1\). On the actual round lower disk of radius \(L_1\) take
\[
          H(w)=e^{i\theta(|w|)}w
\]
where the genuine continuous (or smooth) real angle function \(\theta\) equals \(3\pi\) on the inner disk \(|w|\le L_0\), and zero near its outer boundary, interpolating monotonically in the indicated annulus. This is the positive third power of the standard two-mark half-twist (the opposite choice of signs gives its inverse). In particular it exchanges the two true lower marks, and fixes the outer boundary pointwise. On the actual unramified annular region \(L_0\le |f(z)|\le L_1\), use true coordinates
\[
     u=|f(z)|,\qquad
     \phi=\vartheta+\tfrac13\arg(1-3/z^2)\pmod{2\pi}.
\]
The indicated argument is single-valued continuously, since \(|z|>2\) there and \(|3/z^2|<1\), with values in the positive-real-half-plane argument chart. In these coordinates \(f\) is exactly \((u,\phi)\mapsto u e^{3i\phi}\). The coordinates are a genuine homeomorphism of this actual annulus with \([L_0,L_1]\times S^1\): on each real level the ordinary boundary cover has degree three, and \(\phi\) is its local degree-one oriented angular coordinate with global degree one (its difference from the ordinary angle is the continuous periodic correction indicated above). The actual level loops and normal radial parameter are given by the proved radial monotonicity. In particular
\[
            u(-z)=u(z),\qquad \phi(-z)=\phi(z)+\pi .
\]

The exact lifted annular homeomorphism is
\[
            \widetilde H(u,\phi)=(u,\phi+\theta(u)/3).
\]
Indeed its composition with the genuine \(f\) gives \(H\circ f\), it fixes the actual outer boundary, and at \(u=L_0\) it is precisely the real involution \(z\mapsto-z\). On the true inner disk extend as this involution; the identity \(f(-z)=-f(z)\) gives the required lifting there because \(H\) is rotation \(3\pi\), equal to negation, on that whole lower inner disk. The genuine model marks are consequently exchanged in the two indicated separate roles. The annular lift and the inner homeomorphism agree on the whole shared circle, so they make one genuine homeomorphism of the compact inverse disk giving precisely the prescribed lower lift.

For the exact relative mapping class, parametrize this inner star-shaped disk by radial fraction and the angular function inherited from its own boundary \(u=L_0\). That boundary function is an orientation-preserving circle homeomorphism in the actual polar parameter (as just checked), and its value at angle plus \(\pi\) differs by \(\pi\). Thus extending radially gives an actual centrally symmetric disk parametrization, in which the four original real-axis marked points lie collinearly in the order singleton, ramified, ramified, singleton, and \(z\mapsto-z\) is exactly half-rotation. The exterior annulus has the genuine product coordinate just used, matching this inner boundary angular parametrization. In their glued disk coordinates the lifted map is exactly half-rotation on the inner four-marked disk and tapers the same positive angle \(\pi\) to zero in the actual outer annulus. This identifies its relative four-marked mapping class, tracking the singleton exchange as well. Forgetting the two singleton marks leaves the classical single half twist of the two remaining ramified marks; no cancellation of their motion in the four-marked disk has been claimed.

Transport these genuine constructions back by the actual marked covering equivalence of §1. Since the lifted homeomorphism is literally identity on the actual boundary, extending it by identity off the inverse disk gives the genuine actual lift of the correspondingly supported lower disk map on the whole sphere. In particular it does not merely preserve the conjugacy classes of endpoint meridians. The adjacent proper-tangle extension and a disk-width comparison require further actual shadow hypotheses not supplied by this lemma. \(\square\)
