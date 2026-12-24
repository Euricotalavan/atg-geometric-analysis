# The actual order-twenty-seven exception is one marked parent with exactly four finite slopes

In the [sharp toroidal cyclic-alternate theorem](poincare-r03-a-toroidal-finite-homology-sphere-filling-has-one-sharp-distant-cyclic-alternate.md), any genuine distant pair is equivalent, up to unoriented homeomorphism preserving the two indicated slope labels, to its explicit order-two cable glued to the disk-base \((2,5)\) terminal piece. In canonical outer coordinates \((f_{\rm out},s_{\rm out})\), its actual \(\alpha,\gamma\) are \(-2f_{\rm out}+s_{\rm out}\) and \(s_{\rm out}\). The complete list of outer slopes with finite fundamental group is
\[
\begin{array}{c|c|c}
\text{slope }j f_{\rm out}+s_{\rm out}&|H_1|&\pi_1\\ \hline
j=-2&1&2I\\
j=-1&13&C_{13}\\
j=0&27&C_{27}\\
j=1&41&2I\times C_{41}.
\end{array}
\]
The cyclic entries are actual lenses \(L(13,9)\) and \(L(27,11)\) up to orientation and the usual inverse choice. The unique finite integral homology-sphere fill is nontrivial; the other entries are not sphere-homology fillings.

## 1. Normalize the sections on the very same pieces

Use the actual pieces and signed computation of the [sharp theorem](poincare-r03-a-toroidal-finite-homology-sphere-filling-has-one-sharp-distant-cyclic-alternate.md#2-lens-marking-and-an-actual-sharp-example). The terminal \(Q\) has real fibre \(f\) and section \(s\), with \(\Phi(f)=10,\Phi(s)=7\) in \(H_1(Q)=\mathbb Z\). Its genuine two cone meridians are \(2q_2+f,5q_5+f\) for base sections \(q_2+q_5+s=0\). This determines the actual section-and-solid-torus model with its marked outer torus: an oriented circle bundle over the punctured disk is trivial, and the two actual meridian classes determine the two fillings up to equivalences extending over their solid tori.

The actual transferred lower slopes are \(\alpha'=2f-3s,\gamma'=2f+s\), oriented together by the original cable section. Their difference is \(-4s\). The order-two cable transfer says that difference is \(\pm4 f_{\rm in}\); orient the cable fibre as \(f_{\rm in}=s\). In its original genuine section coordinates let \(\gamma=j_\gamma f_{\rm out}+s_{\rm out}\) and denote the coprime odd cone parameter by \(b\). Then \(\gamma'=(2j_\gamma+b)f_{\rm in}-2s_{\rm in}\) and comparison on the actual torus gives
\[
          s_{\rm in}=-f+k s,\qquad 2k=2j_\gamma+b-1 .
\]
In the actual pants section for the cable, change its two boundary sections and cone-boundary section by
\[
 \widetilde s_{\rm out}=s_{\rm out}+j_\gamma f_{\rm out},\qquad
 \widetilde s_{\rm in}=s_{\rm in}-k f_{\rm in},\qquad
 \widetilde q=q+(k-j_\gamma)f .
\]
The \(f\) in the last formula is the same regular cable fibre continued to that cone boundary. These three changes sum to zero, hence are simultaneous sections in the product over the actual pair of pants: the circle-valued change of section is a map with those boundary degrees, which exists by the single boundary-sum relation. The actual cone meridian \(2q+b f\) becomes \(2\widetilde q+(b-2k+2j_\gamma)f=2\widetilde q+f\). Thus the cable is the canonical actual order-two \(b=1\) model, with actual inner gluing \(f_{\rm in}=s,\widetilde s_{\rm in}=-f\). Now \(\gamma=\widetilde s_{\rm out}\), and the signed difference of the lower meridians gives \(\alpha=-2 f_{\rm out}+\widetilde s_{\rm out}\). This determines the oriented bases up to the compatible sign choices; only unoriented equivalence is asserted. A torus homeomorphism with the same real integral matrix is isotopic to the original attaching map, and this isotopy extends across its collar. Thus these section normalizations give an actual marked equivalence, not merely a comparison of first homology or groups.

## 2. Test every true finite slope of the canonical parent

Write \(s_{\rm out}\) for the normalized outer section. Every slope at distance at least two from the cable fibre retains the actual injecting torus, as in the sharp theorem, so cannot have finite group. The fibre filling itself gives infinite group. Indeed in the actual cable group the regular fibre is central. Killing it leaves the cyclic order-two cone generator and the infinite inner section generator with no further relation, by the punctured-annulus section presentation. The surviving inner fibre is killed, and its inner section runs in the free infinite cyclic factor. Van Kampen on the actual gluing to \(Q\) gives the free product
\[
              C_2 * \pi_1(Q(s))=C_2*C_7 .
\]
Here the genuine attaching slope is \(f_{\rm in}=s\); distance one from \(f\) gives a closed genus-one Seifert filling of order \(|\Phi(s)|=7\). Thus even this separate fibre slope is not finite.

All other slopes have unique signed representatives \(j f_{\rm out}+s_{\rm out}\), \(j\in\mathbb Z\). The actual filled cable is a solid torus with lower meridian \(2f+(2j+1)s\). The actual terminal filling is Seifert with old cone orders \(2,5\) and a new cone of order \(|2j+1|\), omitted when it is one. Its integral first homology order is \(|20+7(2j+1)|=|27+14j|\). If \(|2j+1|\ge5\), its orbifold quotient is infinite, since \(1/2+1/5+1/|2j+1|<1\), so the filled group is infinite. If \(|2j+1|=1\), the genuine closed Seifert filling is genus one and gives a lens. For \(j=0\) the actual lens parameter \(11\) was computed in the sharp theorem. For \(j=-1\) the new meridian is \(2f-s\), so \(q_5=-2f-q_2\) on the two-solid-torus decomposition. The two old meridians become \(f+2q_2\) and \(-9f-5q_2=-9(f+2q_2)+13q_2\), giving the stated unoriented lens parameter.

If \(|2j+1|=3\), the actual orbifold quotient is \(A_5\) and the kernel is cyclic generated by the central fibre. The homology order is nonzero; an infinite central kernel would contribute its invariant rational first homology through the finite quotient, contradiction. Thus both such filled groups are finite and nonsolvable. In the [classical finite 3-manifold group list reproduced by Boyer–Zhang, printed p. 1007](https://www.nsm.buffalo.edu/~xinzhang/finite-JAMS.pdf#page=3), the only nonsolvable type is \(2I\times C_m\); the others are solvable (the \(Q\) groups are cyclic extensions of generalized quaternion groups). Since \(2I\) is perfect, \(m\) is the actual abelianization order. This gives \(2I\) at \(j=-2\) and \(2I\times C_{41}\) at \(j=1\). The argument uses the group list, not spherical recognition of an unknown manifold. The actual filled slopes are exhaustive because the fibre and every greater-distance slope were handled separately.


## 3. Actual preferred framings and comparison with the known Poincaré-sphere knot

The \(\alpha'\)-cap on \(Q\) has meridian \(3s-2f\) up to sign. Its normalized three cone fractions are \(1/2,1/5,1/3\), with integer part \(-1\), by replacing \(-2/3\) with \(1/3-1\) in the genuine section model. Thus it is the usual Seifert model of the Poincaré sphere up to orientation, and its actual cap core is the order-three exceptional fibre \(E\). Its true meridian and preferred longitude can be taken as \(\alpha'=2f-3s\) and \(7f-10s\): the latter generates the actual integral kernel of \(\Phi\), and their determinant is one. In this genuine meridian-longitude framing the cable fibre glued into \(Q\) is \(s=-7\alpha'+2(7f-10s)\). Thus the actual sharp exterior is the exterior of the \((7,2)\)-cable of this exceptional fibre up to mirror conventions.

For the outer framing, in \(H_1(M)=\mathbb Z\) choose the generator so that \(\alpha\) has coefficient \(-1\). The absolute order of the \(j\) fill is \(|27+14j|\) for all integers \(j\), from the actual transfer. The signed homology coefficient is affine in \(j\); two affine functions with equal absolute value on all integers agree up to a common sign, fixed here by \(j=-2\). Hence \(f_{\rm out},s_{\rm out}\) have coefficients \(14,27\), and the actual preferred longitude of the \(\alpha\)-core is \(\lambda_M=27f_{\rm out}-14s_{\rm out}\), complementary to its meridian \(\alpha=-2f_{\rm out}+s_{\rm out}\). In this framing, \(j f_{\rm out}+s_{\rm out}\) is represented up to total sign by
\[
                     (27+14j)\alpha+(j+2)\lambda_M .
\]
Thus the four actual finite slopes in conventional rational coordinates are \(\infty,13,27/2,41/3\); the fibre (which is not a finite slope) has coordinate \(14\). This identifies the toroidal half-integer lens-space case with the \(C\) example in [Caudell, Theorem 1.1 and Corollary 1.5, author PDF pp. 2–4](https://arxiv.org/pdf/2308.15569#page=2), since \(L(27,11)\) and \(L(27,16)\) are orientation reverses. Caudell's broader theorem classifies both knots in the Poincaré sphere with half-integer lens-space surgery. Here the geometric cable argument treats the toroidal exterior case, retains the actual slope markings, and reads all finite fillings of that case independently of his classification.
