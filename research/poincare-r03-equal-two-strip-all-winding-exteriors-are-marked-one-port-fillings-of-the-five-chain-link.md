# Every equal-two-strip retained exterior is a marked one-port filling of the five-chain link

Use the actual phase-zero equal-two-strip genus-two chart with strip multiplicities \(2,2m\) and integer \(m\ge1\) in the [all-winding equal-two-strip theorem](poincare-r03-equal-two-strip-genus-two-charts-have-marked-all-winding-coordinate-recognition.md). The actual marked four-cusp exterior is homeomorphic to \(M_5(-1/m)\) in the surgery conventions of [Martelli–Petronio–Roukema](https://arxiv.org/pdf/1109.0903#page=10). Here \(M_5\) is the actual minimally twisted five-chain link exterior, with cyclic component order \(a,b,d,e,c\) in the diagram below, and the fixed filling in the five-cusp parent is on \(e\). All four genuinely prescribed original meridians are carried simultaneously by the table in §2. This is an identification of the marked compact exteriors and their filled tubes, not yet an identification of an arbitrary original closed restoration.

## 1. True Wirtinger diagram and four original cusps

The [actual \(L10n113\) planar diagram at Knot Atlas](https://katlas.org/wiki/L10n113#Link_Presentations), also identified as the five-chain link in [MPR, Figure 2](https://arxiv.org/pdf/1109.0903#page=5), has
\[
 (6,1,7,2),(2,5,3,6),(11,19,12,18),(3,11,4,10),(9,1,10,4),
 (7,15,8,14),(13,5,14,8),(20,15,17,16),(16,19,13,20),(17,9,18,12).
\]
Use the [planar diagram convention](https://katlas.org/wiki/Planar_Diagrams) with entering under-edge first, and exactly the common meridian sign used in the earlier [actual four-chain computation](poincare-r03-the-actual-genus-two-eight-hit-exterior-is-the-marked-four-chain-link-exterior.md), with overall reflection of conventions allowed until the slope-sign calibration below. The component edge cycles are the increasing blocks of four (cyclically), with unprimed meridians \(a,b,c,d,e\) on the respective least edges \(1,5,9,13,17\). The actual composite meridian segments are
\[
\begin{array}{c|cccccccccc}
 &a&a'&b&b'&c&c'&d&d'&e&e'\\\hline
\text{edges}&1,2,4&3&5,6,8&7&9,12&10,11&13,16&14,15&17&18,19,20.
\end{array}
\]
In row order at an under crossing the incoming meridian \(g\) becomes \(w^{-1}gw\), where \(w\) is respectively
\[
 a,\ b,\ (e')^{-1},\ (c')^{-1},\ a^{-1},\ (d')^{-1},\ b^{-1},\ d',\ e',\ c^{-1}.
\]
Indeed cross signs on each tuple use whether the over path goes from second to fourth edge in the oriented cyclic component order. Use under-crossing row orders \((2,4),(1,6),(5,3),(7,9),(10,8)\) following the five real meridian stems. This gives
\[
 a'=b^{-1}ab,\quad b'=a^{-1}ba,\quad c'=a c a^{-1},\quad
 d'=b d b^{-1},\quad e'=c e c^{-1}.
\]
No component has a self-crossing. Thus the product of its two multipliers is the true zero-self-linking longitude in the same based peripheral group, with the common sign choice, and elimination of the five primed labels gives exactly five meridian–longitude commutations. The true longitudes are
\[
 \ell_a=b a c^{-1}a^{-1},\quad \ell_b=a b d^{-1}b^{-1},\quad
 \ell_c=a^{-1}(e')^{-1},\quad \ell_d=b^{-1}e',\quad
 \ell_e=c^{-1}b d b^{-1}.
\]
This identifies the genuine one-port filling slope \(e\ell_e^{-m}\) at \(e\).

## 2. Two-way marked calculation and the actual exterior equivalence

Fill that real port by \(e=\ell_e^m\). Set
\[
 x=a,\quad y=b a c^{-1},\quad u=b^{-1},\quad v=d b^{-1}a^{-1},\qquad k=(vy)^m.
\]
Then \(\ell_a=yx^{-1},\ \ell_b=v^{-1}u\) exactly, so their commutators are \([x,y]=[u,v]=1\). The relation \(e=\ell_e^m\) gives
\[
 e'=c(c^{-1}bdb^{-1})^m c^{-1}=(bdb^{-1}c^{-1})^m=k;
\]
the \(e\)-longitude commuting relation is now redundant. Consequently \(d=v x u^{-1}\), \(\ell_d=uk\), and its meridian commutation is \(v x k=u k v x u^{-1}\), precisely \(x k u=u(yv)^m x\). This is the whole actual equal-strip relation of the all-winding chart. In that true chart
\[
 q=u(yv)^m,\quad p=xvu^{-1},\quad r=u x^{-1}y,\quad s=xk.
\]
The residual \(c\)-meridian commutator becomes redundant: \(c=x^{-1}r^{-1}x,\ \ell_c=x^{-1}s^{-1}x\), and \(rs=u yk=sr\) follows from the actual relation and \([x,y]=1\). Conversely reconstruct \(a=x,\ b=u^{-1},\ c=x^{-1}r^{-1}x,\ d=v p v^{-1},\ e=(c^{-1}bdb^{-1})^m\), recovering the actual presentation and all its relations. The true remaining meridian–longitude pairs are therefore
\[
\begin{array}{c|c|c|c}
\text{picture at } M_5&\text{true retained port}&\text{meridian}&\text{longitude}\\\hline
a&U&x&yx^{-1}\\
b&V&u^{-1}&uv^{-1}\\
d&W&p&q\\
c&W'&r^{-1}&s^{-1}
\end{array}
\]
using common conjugation by \(v\) from the \(W\) row to \((d,\ell_d)\), and by \(x^{-1}\) from the \(W'\) row to \((c,\ell_c)\). In the former case \(v q v^{-1}=u(vy)^m=\ell_d\). No individual generator of a cusp is conjugated independently. The four true prescribed slopes \(x^\alpha y^\beta, u^\kappa v^\lambda,q^\gamma p^\delta,r^\mu s^\nu\) thus become the signed coefficient pairs
\[
 (\alpha+\beta,\beta),\qquad (-\kappa-\lambda,-\lambda),\qquad(\delta,\gamma),\qquad(-\mu,-\nu).
\]

To verify topology including the numerical sign on the \(e\)-port, first allow the two possible common diagram orientation conventions, so \(e\ell_e^{-m}\) is a numeric slope of magnitude \(1/m\). The [isolated filling classification of MPR, Theorem 1.2 and Tables 8–10](https://arxiv.org/pdf/1109.0903#page=17) has one-port exceptional directions exactly \(\infty,0,1\): the orbit of the sole one-entry form \(\infty\) under (1)–(3) is that set, (4) fixes its required first \(-1\) and (5) requires four filled ports. Their [explicit marked blowdown from \(-1\), Figures 5–7, printed pp. 13–15](https://arxiv.org/pdf/1109.0903#page=13) is a genuine \(M_4\). The sign \(+1\) is impossible for our actual \(m=1\) word: \(M_5(+1)\) is the true two-pants-product gluing \(M_5(\infty)\) by (1)–(3) and their [explicit description of that port](https://arxiv.org/pdf/1109.0903#page=12). It is irreducible with all boundary tori injective by the true product gluing, and sufficiently large since its actual internal torus is incompressible and nonparallel to the boundary. The displayed peripheral-preserving isomorphism would give a homeomorphism of this compact core to the genuine hyperbolic eight-hit exterior by [Waldhausen, Corollary 6.5](https://homepages.math.uic.edu/~kauffman/Waldhausen.pdf#page=26), contradicting that actual nonparallel incompressible torus. Thus the chosen simultaneous sign convention is \(-1/m\) in the numeric MPR chart. As a direct cross-check at \(m=1\), the previous actual four-chain longitudes at \(W,W'\) are \(q p^{-1}\) and \(r s^{-1}\), each the present longitude times inverse meridian while the two disjoint ports are unchanged. The signs of the two true shifts from the five-chain chart to the four-chain chart are therefore both \(+1\) in numeric slopes, exactly the primary blowdown shifts.

Now both compact cores are irreducible and boundary-irreducible, by their genuine complete finite-volume hyperbolic interiors: the retained equal-two-strip chart has the supplied filling pair of true sole opposite disks, and \(M_5(-1/m)\) is hyperbolic by the above one-port classification for every \(m\ge1\). Each is sufficiently large: its first homology admits a class nonzero on a boundary torus (already \(x,y\) are independent in the marked presentation's abelianization); a representing proper orientable dual surface can be compressed in the same nonzero relative class, discarding spheres, to obtain an essential surface as in the actual four-chain proof. The peripheral isomorphism throughout the table then realizes a genuine matched homeomorphism by [Waldhausen, Corollary 6.5](https://homepages.math.uic.edu/~kauffman/Waldhausen.pdf#page=26). Extending across each truly prescribed remaining tube gives the original closed restoration with its indicated four actual slopes. No claim is made here about forcing the equal-strip family or any small original slope.